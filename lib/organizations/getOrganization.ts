import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { OrganizationData, OrganizationAccount } from "@/types/organization";

const timeZones: Record<string, string> = { CR: "America/Costa_Rica", MX: "America/Mexico_City", CO: "America/Bogota", GT: "America/Guatemala" };

function demoOrganization(): OrganizationData {
  return {
    id: "demo", name: "Movimiento Studio", type: "academy", country: "CR", logo: null,
    description: "Somos un espacio para explorar tu movimiento, encontrar tu estilo y compartir la pista. Desde tu primera clase hasta tu próximo escenario: aquí hay un lugar para ti.",
    isDemo: true, timeZone: "America/Costa_Rica", account: null,
    sessions: Array.from({ length: 28 }, (_, index) => {
      const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Costa_Rica", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
      const day = new Date(`${today}T12:00:00Z`);
      day.setUTCDate(day.getUTCDate() + index + 1);
      const date = day.toISOString().slice(0, 10);
      return { id: `demo-session-${index}`, title: ["Hip hop · Fundamentos", "Heels · Intermedio", "Dancehall · Open level", "Contemporáneo · Exploración"][index % 4], startsAt: `${date}T${index % 2 ? "19" : "17"}:00:00-06:00`, endsAt: `${date}T${index % 2 ? "20" : "18"}:00:00-06:00`, location: "Sede Escalante · Salón 01", capacity: 20, price: 5000, currency: "CRC" };
    }),
    plans: [
      { id: "demo-4", name: "Encuentra tu ritmo", description: "Tu espacio semanal para desconectar y moverte.", credits: 4, access: "credits", days: 30, price: 18000, currency: "CRC" },
      { id: "demo-8", name: "Sigue el movimiento", description: "Más pista, más práctica, más de lo que te gusta.", credits: 8, access: "credits", days: 30, price: 32000, currency: "CRC" },
      { id: "demo-unlimited", name: "Sin pausa", description: "Explora todos los estilos a tu propio ritmo.", credits: null, access: "unlimited", days: 30, price: 45000, currency: "CRC" },
    ],
  };
}

export async function getOrganization(id: string): Promise<OrganizationData | null> {
  if (id === "demo") return demoOrganization();
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return null;
  const client = await createClient();
  const { data: organization, error } = await client.from("organizations").select("id,name,description,type,country_code,logo_url").eq("id", id).maybeSingle();
  if (error) throw new Error("No se pudo consultar la organización.");
  if (!organization) return null;
  const [events, plans, auth] = await Promise.all([
    client.from("events").select("id,title").eq("organization_id", id).eq("status", "published"),
    client.from("membership_plans").select("id,name,description,credits_included,access_type,duration_days,price,currency,is_active").eq("organization_id", id),
    client.auth.getUser(),
  ]);
  if (events.error || plans.error) throw new Error("No se pudieron consultar las clases o membresías.");
  const eventIds = events.data.map((event) => event.id);
  const sessions = eventIds.length ? await client.from("event_sessions").select("id,event_id,starts_at,ends_at,location_id,location_name,capacity,price,currency").in("event_id", eventIds).eq("type", "class").eq("status", "scheduled").gte("starts_at", new Date().toISOString()).order("starts_at").limit(500) : { data: [], error: null };
  if (sessions.error) throw new Error("No se pudo consultar el horario.");
  const locationIds = [...new Set((sessions.data ?? []).flatMap((session) => session.location_id ? [session.location_id] : []))];
  const locations = locationIds.length ? await client.from("locations").select("id,name").in("id", locationIds) : { data: [], error: null };
  if (locations.error) throw new Error("No se pudieron consultar las sedes.");
  let account: OrganizationAccount | null = null;
  if (auth.data.user) {
    const member = await client.from("organization_members").select("id").eq("organization_id", id).eq("user_id", auth.data.user.id).maybeSingle();
    if (member.error) throw new Error("No se pudo verificar la pertenencia a la organización.");
    if (member.data) {
      account = { memberships: [], attended: [] };
      // Consultas acotadas al usuario autenticado y a los planes/eventos de esta organización.
      const planIds = plans.data.map((plan) => plan.id);
      const [memberships, attended] = await Promise.all([
        planIds.length ? client.from("user_memberships").select("id,membership_plan_id,status,credits_remaining,expires_at").eq("user_id", auth.data.user.id).in("membership_plan_id", planIds).eq("status", "active").gt("expires_at", new Date().toISOString()) : Promise.resolve({ data: [], error: null }),
        eventIds.length ? client.from("reservations").select("id,event_sessions!inner(event_id,starts_at)").eq("user_id", auth.data.user.id).eq("status", "confirmed").not("checked_in_at", "is", null).in("event_sessions.event_id", eventIds).lt("event_sessions.starts_at", new Date().toISOString()).limit(100) : Promise.resolve({ data: [], error: null }),
      ]);
      if (memberships.error || attended.error) account.error = "No pudimos cargar tu información. Intenta nuevamente más tarde.";
      else {
        account.memberships = memberships.data.map((item) => ({ id: item.id, name: plans.data.find((plan) => plan.id === item.membership_plan_id)?.name ?? "Membresía", status: item.status, credits: item.credits_remaining, expiresAt: item.expires_at }));
        account.attended = attended.data.flatMap((item) => {
          const session = Array.isArray(item.event_sessions) ? item.event_sessions[0] : item.event_sessions;
          return session ? [{ id: item.id, title: events.data.find((event) => event.id === session.event_id)?.title ?? "Clase", startsAt: session.starts_at }] : [];
        }).sort((a, b) => b.startsAt.localeCompare(a.startsAt));
      }
    }
  }
  return { id, name: organization.name, description: organization.description, type: organization.type, country: organization.country_code, logo: organization.logo_url, isDemo: false, timeZone: timeZones[organization.country_code] ?? "UTC", account,
    sessions: (sessions.data ?? []).map((item) => ({ id: item.id, title: events.data.find((event) => event.id === item.event_id)?.title ?? "Clase", startsAt: item.starts_at, endsAt: item.ends_at, location: locations.data?.find((location) => location.id === item.location_id)?.name ?? item.location_name ?? "Sede por confirmar", capacity: item.capacity, price: item.price, currency: item.currency })),
    plans: plans.data.filter((plan) => plan.is_active).map((plan) => ({ id: plan.id, name: plan.name, description: plan.description, credits: plan.credits_included, access: plan.access_type, days: plan.duration_days, price: plan.price, currency: plan.currency })),
  };
}
