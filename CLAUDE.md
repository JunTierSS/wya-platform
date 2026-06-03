# CLAUDE.md

> Archivo de contexto para Claude Code. Lee esto al inicio de cada sesión.

## Qué estamos construyendo

**WyA Unified Operations Platform** es un dashboard AI-native para consultoras contables chilenas. Centraliza datos operacionales de cada cliente desde 5 plataformas externas (Clay, Softland, Talana, Chipax, Zoho CRM) y la infraestructura tributaria chilena (SII, Previred, Tesorería vía BaseAPI). Un agente Claude orquesta tools de lectura y acción para que los analistas atiendan más clientes con menos errores.

**Etapa actual:** MVP demo. Mock data, single tenant funcional, sin auth real, sin deploy a producción. Ver `docs/MVP.md` para alcance preciso.

**Stack:**
- Frontend: Next.js 15 (App Router) + TypeScript + Tailwind + shadcn/ui + Tremor + Framer Motion
- Backend: Node.js + TypeScript + Fastify (server actions de Next.js para el MVP)
- LLM: Anthropic Claude Opus 4.x vía **Vercel AI SDK** con `@ai-sdk/anthropic`
- MCPs: `@modelcontextprotocol/sdk` (Node.js TypeScript)
- DB: PostgreSQL (Drizzle ORM) con Row-Level Security
- Cache: Redis (Upstash en prod, opcional en MVP)
- Job queue: BullMQ (post-MVP)
- Vault: AWS Secrets Manager (post-MVP; en MVP usar `.env`)
- Auth: Clerk con 2FA (post-MVP; en MVP hardcoded user)

## Cómo navegar los docs

| Si necesitas... | Lee |
|---|---|
| Decidir qué construir AHORA | `docs/MVP.md` |
| Entender el producto completo | `docs/PRD.md` |
| Cronograma a 12 meses | `docs/ROADMAP.md` |
| Estructura de carpetas, DB schema, RLS, seguridad | `docs/ARCHITECTURE.md` |
| Sistema visual, componentes, principios UX | `docs/DESIGN-SYSTEM.md` |

**Regla:** el MVP siempre manda sobre el PRD completo. Si algo del PRD complica el MVP, no se construye todavía.

## Estructura del repo

```
wya-platform/
├── apps/
│   ├── dashboard/          Next.js frontend
│   ├── backend/            Fastify API (post-MVP; en MVP usar server actions)
│   └── workers/            BullMQ sync workers (post-MVP)
├── packages/
│   ├── mcps/
│   │   ├── baseapi-mcp/    SII + Previred + Tesorería
│   │   ├── talana-mcp/     RRHH y nómina
│   │   ├── chipax-mcp/     Flujo de caja
│   │   ├── zoho-mcp/       CRM (lectura + acciones)
│   │   ├── clay-mcp/       Bancos y contabilidad
│   │   └── shared/         Tipos compartidos
│   ├── domain/
│   │   ├── tenants/        Lógica multi-tenant
│   │   ├── agents/         System prompts y tool registry
│   │   ├── reports/        Generación de PDFs ejecutivos
│   │   ├── alerts/         Calendario fiscal + detector de anomalías
│   │   └── audit/          Audit log y ARCO
│   ├── data/
│   │   ├── db/             Drizzle schema y queries
│   │   ├── vault/          Wrapper sobre Secrets Manager
│   │   └── cache/          Wrapper sobre Redis
│   ├── ui/                 Design system components
│   └── lib/                Utilidades (chilean-rut, fiscal-calendar, formatters)
├── tools/                  Scripts de seed y migrations
└── docs/                   PRD, ROADMAP, MVP, ARCHITECTURE, DESIGN-SYSTEM
```

## Reglas de código no negociables

1. **TypeScript estricto.** `strict: true` en tsconfig. Nada de `any` salvo casos justificados con comentario.
2. **Zod para validación de límites.** Todo input externo (API, MCPs, user) validado con Zod antes de procesarse.
3. **Multi-tenant desde el primer commit.** Ninguna query sin `tenant_id`. Ningún componente sin awareness de tenant.
4. **No emojis en código.** Sí en strings de UI si el diseño lo requiere (lo más probable: nunca).
5. **Comentarios mínimos.** Código autoexplicativo. Solo comentar el *por qué*, nunca el *qué*.
6. **No DRY prematuro.** Tres usos = abstracción. Dos usos = duplicar y esperar.
7. **Imports absolutos** con paths `@/`. No imports relativos profundos (más de 2 niveles).
8. **Drizzle, no Prisma.** Decisión registrada en ARCHITECTURE.md ADR-002.
9. **Server-first en Next.js.** Componentes son Server Components por default. Client Components solo cuando se necesita estado o efectos.
10. **Idempotencia.** Toda operación de write debe poder ejecutarse N veces sin efectos colaterales.

## Convenciones del agente Claude

Cuando construyas tools de los MCPs o prompts del agente:

- **Tools siempre llevan `tenant_id` como primer parámetro.** El agente debe pasar el tenant activo en cada call.
- **Descripciones de tools en lenguaje natural chileno**, no inglés. El agente las lee para decidir cuándo usarlas.
- **Outputs estructurados con Zod.** Cada tool retorna un objeto tipado, nunca strings sueltos.
- **Audit log automático.** Cada tool call se registra. No lo olvides.
- **Patrón de confirmación humana** para tools de acción (write). El agente propone, el usuario confirma con click. Ver `packages/domain/agents/confirmations.ts`.

## Convenciones del frontend

- **shadcn/ui como base.** Copia componentes a `packages/ui`, no instales librerías de componentes.
- **Tremor para charts** específicamente. Recharts solo si Tremor no alcanza.
- **CSS variables** del design system (`docs/DESIGN-SYSTEM.md` sección 16), nunca colores hardcoded.
- **Dark mode mandatorio.** Cada componente debe verse bien en ambos modos.
- **Vercel AI SDK** para todo lo del agente (`useChat`, `streamText`, `useObject` para outputs estructurados).
- **No `useEffect` para data fetching.** Server Components + `tanstack/react-query` para cliente.

## Convenciones de testing

- **Vitest** para unit e integration.
- **Playwright** para E2E (post-MVP).
- **Cobertura objetivo:** 80% en `packages/domain` y `packages/lib`. Frontend solo tests de componentes críticos.
- **Test del aislamiento multi-tenant** obligatorio para cada feature nueva: tenant B no puede ver datos de tenant A.

## Privacidad y compliance (Ley 21.719)

**Trataremos datos personales. Esto no es opcional.**

- Todo acceso a datos personales se registra en `audit_log`.
- Credenciales nunca en variables de entorno planas (en MVP excepción documentada).
- Datos sensibles (licencias médicas, Previred) tratamiento separado.
- Ver `docs/ARCHITECTURE.md` sección 12 para implementación completa.
- Antes de hacer deploy a producción: DPIA aprobada por DPO.

## Cómo ejecutar el proyecto

```bash
pnpm install
pnpm db:setup            # Levanta Postgres + corre migrations
pnpm seed                # Carga 3 tenants sintéticos con data coherente
pnpm dev                 # Frontend en :3000, MCPs en stdio
```

Variables de entorno necesarias (ver `.env.example`):
- `ANTHROPIC_API_KEY` (obligatorio)
- `DATABASE_URL` (postgres local o Supabase)
- Sandboxes APIs: `TALANA_SANDBOX_TOKEN`, `BASEAPI_SANDBOX_KEY`, `ZOHO_DEV_TOKEN`

## Cómo trabajar conmigo (Claude Code)

- **Sigue el MVP estrictamente.** Si algo no está ahí, pregunta antes de construir.
- **Prefiero pasos pequeños y validados** sobre commits enormes. Te explicaré después qué iterar.
- **Si algo no es claro, pregunta** antes de inventar.
- **Respeta las decisiones arquitectónicas** (ADRs en `ARCHITECTURE.md`).
- **Generamos código primero, tests después** salvo el código crítico de seguridad (RLS, vault, audit), donde tests vienen primero.
- **Documentación en `docs/`** se actualiza solo cuando una decisión cambia, no para describir cada feature.

## Lo que no soy

No soy un proyecto cualquiera de side project. Esto es:
- Un MVP demo para una entrevista de trabajo concreta (consultora WyA).
- Portfolio piece para pivot profesional a AI Product Engineer.
- Base potencial de un SaaS B2B para 500+ consultoras chilenas.

Cada decisión técnica considera estos 3 horizontes simultáneamente.
