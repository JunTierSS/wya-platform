# Sprint 1 — Foundation + primer MCP · Design / Spec

**Fecha:** 2026-06-02
**Autor:** Jun (con Claude Code)
**Estado:** Aprobado, en implementación
**Acompaña a:** `docs/MVP.md` (Sprint 1), `docs/ARCHITECTURE.md` §2/§4/§9, `docs/GAPS.md`

---

## 1. Objetivo y Definition of Done

Construir la base del monorepo y el primer MCP funcional. **Done cuando:**

1. `baseapi-mcp` expone 2 tools (`consultar_contribuyente`, `obtener_rcv_compras`) que leen del Postgres seedeado.
2. El MCP se valida en Claude Desktop por stdio respondiendo sobre el Tenant A. *(paso manual, requiere la máquina del autor con Claude Desktop)*
3. Tests verdes: `chilean-rut` (validación/DV) y los 2 tools (contra PGlite in-process).
4. `apps/dashboard` (Next 15) levanta mostrando los tokens del design system en light/dark.
5. `pnpm seed` carga el Tenant A con data coherente de mayo 2026.

## 2. Decisiones que arrastra

**Tier 1 (ver `docs/GAPS.md`):**
- **G1** DB: Postgres (Docker para la app/dev) + Drizzle.
- **G2** Puente MCP: handlers TS exportados; entrypoint stdio aparte para Claude Desktop.
- **G3** Datos: todo mock = data sintética seedeada (sin APIs reales).
- **G4** Tiempo: demo anclado a mayo 2026 (cierre = mayo, comparación vs abril).

**De brainstorming (este sprint):**
- **Q1 = A** Los tools leen de la DB seedeada → se agrega tabla `dtes` al schema del Sprint 1.
- Firmas de tools con `tenant_id` como primer parámetro (CLAUDE.md), reconciliando con el catálogo por-RUT del PRD.
- RUTs con DV correcto (G16): Tenant A `77.111.111-4`, Juan Pérez `12.345.678-5`.
- Skeleton parcial del monorepo (solo paquetes que el Sprint 1 usa).

**Adaptación al entorno (documentada, ver §9):**
- El entorno de desarrollo actual no tiene docker. La **DB de la app sigue siendo Postgres en Docker** (decisión del autor intacta), pero se agrega **PGlite (Postgres in-process, WASM) como DB de tests** → la suite corre sin docker, aquí y en CI. Mismo schema Drizzle para ambos.

## 3. Estructura del monorepo (subset Sprint 1)

```
wya/
├── apps/
│   └── dashboard/                # Next 15 (scaffold: tokens + dark mode)
├── packages/
│   ├── mcps/
│   │   ├── baseapi-mcp/          # 2 tools + stdio entrypoint
│   │   └── shared/               # tipos compartidos entre MCPs
│   ├── data/
│   │   └── db/                   # Drizzle schema + client + seed
│   └── lib/                      # chilean-rut, formatters
├── docs/                         # specs (ya existe)
├── docker-compose.yml            # Postgres 16 para dev/app
├── pnpm-workspace.yaml
├── turbo.json
├── tsconfig.base.json
├── package.json
└── .env.example
```

El resto del árbol de `ARCHITECTURE.md` §2 (otros mcps, domain/*, ui, workers, backend) se crea cuando llegue su sprint. **Desviación de MVP deliverable 2** ("estructura completa"): se evita crear ~12 paquetes vacíos sin uso. Registrado como G22.

Reglas de dependencia (subset): `apps → data, mcps, lib` · `mcps → data, lib` · `data → lib` · nunca al revés.

## 4. Data layer — `packages/data/db`

- **Drivers:** `drizzle-orm` con `node-postgres` (dev/app, contra docker) y `@electric-sql/pglite` + `drizzle-orm/pglite` (tests).
- **Schema (subset Sprint 1)**, fiel a `ARCHITECTURE.md` §4, **sin RLS** (G10; `tenant_id` a nivel app):
  - `tenants` — raíz multi-tenant.
  - `empleados` — de Talana (para Sprint 2; se seedea el básico).
  - `liquidaciones` — de Talana (idem).
  - `dtes` — **nuevo en Sprint 1** (G23): facturas/DTEs; `obtener_rcv_compras` lee de aquí.
- **Tenant A con UUID fijo determinista** (`TENANT_A_ID`) para que tests y Claude Desktop lo referencien sin adivinar.
- **Migrations** generadas con `drizzle-kit`.
- **Seed** (`pnpm seed`): idempotente (upsert por claves naturales). Carga:
  - Tenant A: Restaurante Sabor SpA, RUT `77.111.111-4`, rubro gastronomía.
  - Empleados: incluye Juan Pérez `12.345.678-5` (para la inconsistencia Talana/Previred del Sprint 2).
  - Liquidaciones de mayo 2026 (básicas).
  - DTEs de compra de mayo 2026 (varios proveedores) para que `obtener_rcv_compras` devuelva data real.

## 5. `packages/lib` — chilean-rut

API mínima, sin dependencias:
- `limpiarRut(rut: string): string`
- `calcularDV(cuerpo: string): string`  (módulo 11)
- `validarRut(rut: string): boolean`
- `formatRut(rut: string): string`  (con puntos y guion)

Verificación esperada (parte de los tests): `calcularDV("77111111") === "4"` y `calcularDV("12345678") === "5"`.

## 6. `packages/mcps/baseapi-mcp`

**Patrón (G2 en acción):**
- Cada tool es una función TS (handler) en `src/tools/*.ts`, con **Zod** para input y output.
- Los handlers leen de `@wya/data-db`.
- `src/handlers.ts` re-exporta los handlers (los importará el web app en Sprint 2).
- `src/index.ts` = entrypoint **stdio** (`@modelcontextprotocol/sdk`) que registra los handlers como tools MCP para Claude Desktop.
- `audit.log()` → `console.log` (MVP).

**Tools:**

`consultar_contribuyente`
- Input: `{ tenant_id: uuid, rut?: string }` (rut opcional, default = RUT del tenant).
- Output: `{ rut, razon_social, giro, rubro, fecha_inicio_actividades, estado }`.
- Descripción (natural, chileno): "Consulta los datos del contribuyente en el SII: razón social, giro, rubro y estado."

`obtener_rcv_compras`
- Input: `{ tenant_id: uuid, periodo: string /* YYYY-MM */ }`.
- Output: `{ periodo, compras: Array<{ folio, fecha_emision, rut_proveedor, razon_social_proveedor, monto_neto, monto_iva, monto_total }>, totales: { neto, iva, total, cantidad } }`.
- Descripción: "Obtiene el registro de compras (RCV) del SII para un periodo: facturas recibidas de proveedores."

Ambos: `tenant_id` primero (CLAUDE.md), validación Zod del input antes de tocar la DB, output tipado.

## 7. `apps/dashboard` — scaffold

Next 15 (App Router) + Tailwind + tokens CSS de `DESIGN-SYSTEM.md` §16 + toggle dark mode + 2-3 componentes shadcn. **Una página placeholder** que prueba que el design system renderiza en light/dark. Sin pantallas funcionales (Sprint 3). Versiones pineadas: Next 15.x (no 16), React 19.x.

## 8. Testing (Vitest + PGlite)

- `chilean-rut`: validación, DV, formato. *(También verificable con `node --test`, sin instalar nada.)*
- `consultar_contribuyente`: con una PGlite seedeada, devuelve el Tenant A; valida input; falla con tenant inexistente.
- `obtener_rcv_compras`: devuelve los DTEs de compra de mayo seedeados; valida `periodo`; filtra por `tenant_id`; calcula `totales`.
- Helper de test: crea PGlite, aplica el schema, seedea un fixture mínimo, retorna el `db` Drizzle.

## 9. Verificación: qué se prueba aquí vs en tu máquina

| Pieza | Dónde se verifica |
|---|---|
| Algoritmo RUT/DV | **Aquí** (`node --test`, sin instalar) |
| Schema + 2 tools + seed lógico | **Aquí** (Vitest contra PGlite) |
| App Next levantando con tokens | Tu máquina (`pnpm install && pnpm dev`) |
| MCP en Claude Desktop (stdio) | Tu máquina (Claude Desktop + config) |
| Postgres en Docker | Tu máquina (`docker compose up`) |

## 10. Plan de implementación (orden de build)

1. Workspace: `package.json` raíz, `pnpm-workspace.yaml`, `turbo.json`, `tsconfig.base.json`, `.env.example`, `docker-compose.yml`.
2. `packages/lib`: chilean-rut + tests. **Verificar con `node --test`.**
3. `packages/data/db`: schema Drizzle (tenants, empleados, liquidaciones, dtes), client (pg + pglite), seed, migrations.
4. `packages/mcps/shared`: tipos compartidos.
5. `packages/mcps/baseapi-mcp`: 2 tools + Zod + handlers + stdio entry + tests (PGlite).
6. `apps/dashboard`: scaffold Next + tokens + dark mode.
7. Instalar deps del core backend y **correr Vitest** (RUT + 2 tools). Documentar runbook en README.
8. Actualizar `docs/GAPS.md` con las desviaciones nuevas (G22, G23) y marcar G18 (git) resuelto.

## 11. Desviaciones de `MVP.md` (a registrar en GAPS)

- **G22** Skeleton parcial del monorepo (no completo).
- **G23** Tabla `dtes` agregada al schema del Sprint 1.
- Firmas de tools con `tenant_id`-first (reconciliación CLAUDE.md vs PRD §9).
- RUTs corregidos a DV válido (cierra parte de G16).
- PGlite como DB de tests (adición, no reemplaza Postgres-en-Docker para la app).

## 12. Fuera de alcance del Sprint 1

Otros MCPs, chat, vista cartera/360°, pre-cierre, reportes, auth, RLS real, sync workers, los tenants B y C. Todo eso es Sprint 2+.
