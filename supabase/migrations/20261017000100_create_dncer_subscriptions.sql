-- Ejecutar una sola vez en Supabase SQL Editor.
-- Requiere public.users(id uuid) y public.organizations(id uuid).
-- No modifica las tablas existentes ni configura planes/precios.
begin;

create type public.subscription_status as enum (
  'active', 'past_due', 'cancelled', 'expired'
);

create table public.subscription_plans (
  id uuid primary key default gen_random_uuid(),
  code varchar not null unique,
  name varchar not null,
  description text,
  monthly_session_limit integer,
  is_active boolean not null default true,
  created_at timestamp not null default now(),
  constraint subscription_plans_session_limit_check
    check (monthly_session_limit >= 0)
);

comment on column public.subscription_plans.monthly_session_limit is
  'Sesiones publicables por período mensual: null = ilimitadas, 0 = ninguna. No implementa el control de consumo.';

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  subscription_plan_id uuid not null
    references public.subscription_plans(id),
  user_id uuid references public.users(id) on delete cascade,
  organization_id uuid references public.organizations(id) on delete cascade,
  status public.subscription_status not null default 'active',
  starts_at timestamp not null default now(),
  ends_at timestamp,
  current_period_starts_at timestamp not null,
  current_period_ends_at timestamp not null,
  cancel_at_period_end boolean not null default false,
  cancelled_at timestamp,
  created_at timestamp not null default now(),
  constraint subscriptions_exactly_one_owner_check
    check ((user_id is not null) <> (organization_id is not null)),
  constraint subscriptions_dates_check
    check (ends_at is null or ends_at > starts_at),
  constraint subscriptions_period_check
    check (current_period_ends_at > current_period_starts_at),
  constraint subscriptions_period_start_check
    check (current_period_starts_at >= starts_at),
  constraint subscriptions_period_end_check
    check (ends_at is null or current_period_ends_at <= ends_at),
  constraint subscriptions_cancelled_at_check
    check (cancelled_at is null or cancelled_at >= starts_at)
);

create index subscriptions_plan_idx
  on public.subscriptions(subscription_plan_id);
create index subscriptions_user_status_idx
  on public.subscriptions(user_id, status);
create index subscriptions_organization_status_idx
  on public.subscriptions(organization_id, status);

-- past_due conserva el lugar de la suscripción pendiente de regularizar.
-- Para reemplazarla, finalizar primero su estado en la misma transacción.
-- El paso del tiempo no cambia status automáticamente.
create unique index subscriptions_one_current_per_user_idx
  on public.subscriptions(user_id)
  where user_id is not null and status in ('active', 'past_due');
create unique index subscriptions_one_current_per_organization_idx
  on public.subscriptions(organization_id)
  where organization_id is not null and status in ('active', 'past_due');

-- Mismo tipo timestamp del modelo compartido. Guardar fechas en UTC.
-- Los períodos deben renovarse explícitamente desde el servidor.
alter table public.subscription_plans enable row level security;
alter table public.subscriptions enable row level security;

revoke all on table public.subscription_plans from public, anon, authenticated;
revoke all on table public.subscriptions from public, anon, authenticated;

grant select on table public.subscription_plans to anon, authenticated;
create policy subscription_plans_read_active
  on public.subscription_plans for select
  to anon, authenticated
  using (is_active = true);

-- Solo servidor de confianza: ningún usuario puede asignarse un plan.
-- No se asume que users.id coincida con auth.uid().
grant select, insert, update, delete
  on table public.subscription_plans, public.subscriptions to service_role;

commit;
