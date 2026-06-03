# WyA Unified Operations Platform

Dashboard AI-native para consultoras contables chilenas. Centraliza la operación de
cada cliente desde plataformas externas (Clay, Softland, Talana, Chipax, Zoho) y la
infraestructura tributaria chilena (SII, Previred, Tesorería vía BaseAPI), operado por
un agente Claude con tools de lectura y acción.

> **Etapa:** MVP demo. Mock data, single tenant, sin auth real, sin deploy.
> Ver [`docs/MVP.md`](docs/MVP.md) para el alcance y [`docs/GAPS.md`](docs/GAPS.md)
> para el registro de decisiones y huecos.

## Estado: Sprint 1 (foundation + primer MCP)

Lo construido y **verificado** en este sprint:

- Monorepo pnpm + Turborepo + TypeScript estricto.
- `@wya/lib` — utilidades RUT chileno (validación + dígito verificador).
- `@wya/data-db` — schema Drizzle (`tenants`, `empleados`, `liquidaciones`, `dtes`),
  seed del Tenant A con data coherente de mayo 2026.
- `@wya/baseapi-mcp` — 2 tools (`consultar_contribuyente`, `obtener_rcv_compras`) con
  Zod, leyendo de la DB, + entrypoint stdio para Claude Desktop.
- `@wya/dashboard` — scaffold Next 15 con los tokens del design system y dark mode.
- **Tests: 14/14 verde** (Vitest contra PGlite, sin docker).

## Stack

Next 15 · React 19 · TypeScript · Tailwind · Drizzle ORM · PostgreSQL · Zod ·
`@modelcontextprotocol/sdk` · Vitest. Gestor de paquetes: **pnpm**.

## Estructura

```
apps/dashboard/              Next 15 (scaffold)
packages/
  lib/                       chilean-rut, formatters
  data/db/                   Drizzle schema + seed + client (pg) + PGlite (tests)
  mcps/
    shared/                  tipos + audit
    baseapi-mcp/             2 tools + stdio entrypoint
docs/                        MVP, PRD, ARCHITECTURE, DESIGN-SYSTEM, ROADMAP, GAPS, specs
docker-compose.yml           Postgres 16 para dev
```

## Cómo correrlo

Requisitos: Node ≥ 20, pnpm, Docker (para Postgres).

```bash
# 1. Instalar pnpm si no lo tienes
npm install -g pnpm

# 2. Dependencias
pnpm install

# 3. Levantar Postgres
docker compose up -d

# 4. Migrations + seed del Tenant A
cp .env.example .env
pnpm db:generate      # genera las migrations desde el schema
pnpm db:migrate       # las aplica a Postgres
pnpm seed             # carga el Tenant A (Restaurante Sabor SpA)

# 5. Tests
pnpm test             # o, sin pnpm: npx vitest run (usa PGlite, no necesita docker)

# 6. Dashboard
pnpm dev              # http://localhost:3000
```

### Sin Docker

Los **tests no necesitan docker** (corren contra PGlite in-process). Solo la app
(`pnpm dev` + `pnpm seed`) necesita el Postgres de `docker compose`.

## Validar el MCP en Claude Desktop

Con Postgres levantado y seedeado, agrega a tu `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "baseapi": {
      "command": "npx",
      "args": ["tsx", "/RUTA/ABSOLUTA/A/wya/packages/mcps/baseapi-mcp/src/index.ts"],
      "env": { "DATABASE_URL": "postgres://wya:wya@localhost:5432/wya" }
    }
  }
}
```

Reinicia Claude Desktop y pregunta, por ejemplo:

> *Consulta el contribuyente del tenant `11111111-1111-4111-8111-111111111111`.*
> *Obtén el RCV de compras del periodo `2026-05` para ese tenant.*

(El UUID es el del Tenant A, fijo y determinista — ver `packages/data/db/src/constants.ts`.)

## Agente del chat (en vivo)

El chat sidebar usa un agente Claude real cuando defines `ANTHROPIC_API_KEY`:

- **Sin key:** el chat funciona en modo demo (respuestas scripted) — nada se rompe.
- **Con key:** `export ANTHROPIC_API_KEY=...` y `pnpm dev`. El agente (Vercel AI SDK +
  `@ai-sdk/anthropic`) orquesta 4 tools —`consultar_contribuyente`, `obtener_rcv_compras`,
  `obtener_liquidaciones`, `consultar_previred`— sobre la misma mock data que la UI.
  Endpoint: `apps/dashboard/app/api/chat/route.ts`. Modelo configurable con `AGENT_MODEL`
  (default `claude-sonnet-4-6`).

> Conectar el agente al data layer real (`baseapi-mcp` → Postgres, ya testeado) en vez de
> al mock-data es el siguiente paso natural.

## Nota de entorno

Este repo se construyó en una máquina sin docker; por eso los tests usan **PGlite**
(Postgres in-process) y la app mantiene **Postgres en Docker**. Ambos usan el mismo
schema Drizzle. Ver `docs/GAPS.md` G24.

## Documentación

| Necesitas | Lee |
|---|---|
| Alcance del MVP | [`docs/MVP.md`](docs/MVP.md) |
| Producto completo | [`docs/PRD.md`](docs/PRD.md) |
| Arquitectura, DB, RLS | [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) |
| Design system | [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md) |
| Decisiones y huecos | [`docs/GAPS.md`](docs/GAPS.md) |
| Diseño del Sprint 1 | [`docs/superpowers/specs/2026-06-02-wya-sprint1-design.md`](docs/superpowers/specs/2026-06-02-wya-sprint1-design.md) |
