# Suscripciones de DNCER

El esquema DBML se actualizó con el archivo compartido el 17 de octubre de 2026. Las tablas nuevas son `subscription_plans` y `subscriptions`, junto con el enum `subscription_status`. Son distintas de las membresías vendidas a alumnos.

## Aplicar en Supabase

1. Abrir el SQL Editor del proyecto correcto.
2. Copiar y ejecutar el contenido completo de `supabase/migrations/20261017000100_create_dncer_subscriptions.sql` una sola vez.
3. Confirmar que aparecen las dos tablas nuevas.

Se presupone que `public.users` y `public.organizations` ya existen con claves `id` UUID. La migración no se ha ejecutado contra Supabase. Si los objetos nuevos ya existen, la operación falla en vez de ignorar diferencias; la transacción revierte todos sus cambios ante un error.

## Reglas incluidas

- Cada suscripción pertenece exactamente a un usuario o a una organización.
- Un titular puede tener historial, pero solo una suscripción en estado `active` o `past_due`.
- El límite mensual acepta cero o números positivos; `null` significa ilimitado.
- Los intervalos deben ser válidos y el período actual debe quedar dentro de la duración de la suscripción.
- Las fechas usan `timestamp`, conforme al esquema adjunto; el servidor debe escribir UTC de forma consistente.
- Los visitantes y usuarios autenticados solo pueden leer planes activos. Las suscripciones quedan reservadas al servidor de confianza y al SQL Editor. No se presupone el vínculo entre `users` y Supabase Auth.

## Pendiente de implementación

Este cambio crea la estructura, no implementa cobros, renovación automática de períodos, actualización de estados por vencimiento ni control de publicaciones. El servidor debe comprobar estado, vigencia y período, además de los permisos normales del usuario. No basta con consultar `status`.

Tampoco se crean planes ni se fijan precios o cupos: todavía están por definir. El ejemplo de 5 sesiones del plan gratuito no se aplica automáticamente. El archivo adjunto no incluye tipos de titular permitidos por plan ni activación de academias; por tanto, esta migración tampoco exige una suscripción para crear o usar una academia. Esas reglas requieren un cambio posterior en las operaciones y permisos existentes.

Referencia de seguridad: https://supabase.com/docs/guides/database/postgres/row-level-security
