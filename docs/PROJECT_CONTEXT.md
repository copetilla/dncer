# DNCER: contexto del producto

Actualizado con la estructura compartida por el usuario el 17 de octubre de 2026.

## Visión vigente

DNCER es una aplicación integral para la comunidad de baile, sus organizaciones y eventos. El alcance supera el prototipo de publicación y reserva de eventos que existe en el frontend.

El usuario indica que la base de datos ya está creada en Supabase. `database-schema.dbml` conserva exactamente el modelo que compartió; es una referencia aportada por el usuario, no una exportación verificada de la base de datos en vivo.

## Áreas del producto

- Personas: perfiles, identidad verificada, capacidad de organizador y perfil opcional de instructor.
- Organizaciones: academias, marcas de eventos y crews; miembros con roles de owner, admin, instructor o student.
- Infraestructura: sedes de academias, salones, horarios, cierres excepcionales y solicitudes para usar sedes ajenas.
- Programación: clases abiertas, talleres, festivales, batallas, competencias, cyphers, fiestas, audiciones y shows; eventos únicos o recurrentes.
- Instructores: asignaciones a eventos e invitaciones aceptables para eventos completos o sesiones concretas.
- Acceso: reservas por sesión, membresías por créditos, ilimitadas, por estilo o por eventos específicos; entradas y control de asistencia.
- Comercio: órdenes, descuentos, pagos directos o mediante plataforma, cuentas de proveedores y facturas. El modelo contempla ONVO, Stripe y métodos manuales; eso no demuestra que las integraciones estén implementadas.
- Alcance internacional: países y monedas explícitos, aunque el frontend anterior usa colones y formatos de Costa Rica.

## Distinciones y reglas centrales

- El esquema compartido incorpora `subscription_plans`, `subscriptions` y `subscription_status` para suscripciones de uso de DNCER, separadas de las membresías de alumnos. Cada suscripción corresponde a un usuario independiente o a una organización. Los precios, planes comerciales y cupos definitivos siguen pendientes.
- La migración `supabase/migrations/20261017000100_create_dncer_subscriptions.sql` prepara estas dos tablas, sus restricciones y seguridad inicial; no se ha aplicado ni verificado en Supabase. No implementa control de consumo, cobros, renovaciones ni obligatoriedad de suscripción para academias. Ver `docs/subscriptions-supabase.md`.

- `events` contiene la identidad estable del evento. `event_sessions` contiene cada ocurrencia concreta: fechas, ubicación, cupo, precio, moneda y modalidad de acceso/pago. Incluso un evento de una sola fecha tiene una sesión.
- Un evento puede pertenecer a una organización o publicarse a título personal (`organization_id = null`). `created_by` identifica a quien ejecutó la acción.
- La identidad verificada, la capacidad de organizador, el perfil de instructor y los roles dentro de organizaciones son conceptos separados.
- Según el modelo, crear una organización requiere `organizer_status = verified`. Otros miembros no necesitan esa verificación para pertenecer a ella.
- Tener perfil de instructor no autoriza a terceros a añadirlo arbitrariamente a un evento: se necesita aceptación o un flujo autorizado.
- Las sesiones pueden usar sedes registradas o guardar los datos de una ubicación externa.
- Reservas, entradas, participantes, órdenes y pagos representan conceptos distintos; no deben confundirse.
- El modelo contempla compra de entradas sin cuenta y datos de asistentes invitados.
- Los comentarios del esquema describen reglas de exclusividad y otras reglas de negocio. Su aplicación mediante restricciones, permisos o lógica debe verificarse en Supabase antes de depender de ella.

## Relación con el código existente

El frontend actual usa Next.js, React, Tailwind y clientes de Supabase. También contiene llamadas a una API externa y comentarios sobre Spring Boot/Oracle, correspondientes a la versión anterior. No usar esa arquitectura anterior como definición del nuevo producto.

El usuario confirmó que la arquitectura será exclusivamente Next.js + Supabase. Spring Boot sale del proyecto y Oracle deja de formar parte de la arquitectura vigente. Next.js cubrirá la aplicación y la lógica de servidor necesaria; Supabase cubrirá la base de datos, autenticación y almacenamiento. Las llamadas existentes a la API anterior están pendientes de migración; esta decisión documentada no significa que el código ya esté migrado.

Todavía no se han inspeccionado el esquema desplegado, las políticas RLS, las funciones, los triggers ni la relación entre `users` y Supabase Auth.

## Convenciones de estilos

- La aplicación está prevista como PWA. El perfil público de organizaciones vive en `/organization/[id]`, con un layout independiente de las páginas generales. La administración se reservará para el dashboard.
- La vista inicial de organizaciones incluye presentación, clases para academias, horario semanal generado como SVG descargable, calendario y catálogo de membresías. `/organization/demo` contiene datos explícitamente demostrativos y permite previsualizar la cuenta de un miembro.
- Las consultas de organizaciones usan Supabase según el modelo compartido; su compatibilidad y RLS desplegadas siguen pendientes de verificación. Mi cuenta se consulta para el usuario autenticado tras comprobar su pertenencia a `organization_members`, con membresías activas y asistencia registrada en reservas. Las reservas, compras y cancelaciones en línea todavía no están implementadas; la interfaz lo indica sin simular operaciones exitosas.

Preferencia de implementación confirmada: usar clases de Tailwind CSS para los estilos siempre que sea posible, incluyendo diseño responsive y estados de interacción. Reservar CSS adicional o estilos en línea para lo que lo requiera, como valores dinámicos provenientes de los datos.

Usar los colores semánticos `dncer-*` definidos en `app/globals.css` para fondos, superficies, textos, bordes y acciones. Estas variables incluyen valores para modo claro y oscuro; evitar duplicar colores fijos en los componentes.

Dirección visual confirmada: diseño minimalista con blanco, negro y verde lima (`#b8f34a`) como color principal. Usar texto negro sobre acciones verdes, superficies neutras, pocos adornos y titulares fuertes. Enlaces e iconos deben conservar contraste legible en ambos temas. La paleta aplica a la interfaz: las fotos y portadas conservan sus colores originales, elegidos por el organizador; no aplicar filtros de blanco y negro para adaptarlas a la marca.

## Aspectos pendientes de aclarar al implementar

- Prioridades y alcance de la primera entrega de la nueva aplicación.
- Detalles de acceso a datos dentro de Next.js + Supabase y reglas reales de autorización.
- El comentario de `session_participants` incluye alumnos, pero el enum de roles no incluye alumno/asistente. También menciona `reservation_id` y `ticket_id`, que no aparecen como columnas de esa tabla en el modelo compartido. Confirmar el diseño vigente antes de implementar esos vínculos.

Este documento aporta contexto; no implica que todos los módulos estén implementados ni autoriza cambios en la base de datos.
