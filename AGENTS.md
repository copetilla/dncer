<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Contexto vigente de DNCER

Antes de planificar o modificar funcionalidades, leer `docs/PROJECT_CONTEXT.md` y consultar `docs/database-schema.dbml` para las entidades afectadas. El usuario indica que la nueva base de datos ya está en Supabase. El código que menciona Spring Boot/Oracle corresponde a la versión anterior y no define el alcance actual. Distinguir el modelo compartido de la configuración verificada en Supabase y no asumir que las funciones descritas ya están implementadas.

Arquitectura confirmada por el usuario: exclusivamente Next.js + Supabase. Spring Boot y Oracle quedan fuera de la arquitectura vigente. Las nuevas funcionalidades deben seguir esta decisión; las integraciones antiguas del código siguen pendientes de migración.
