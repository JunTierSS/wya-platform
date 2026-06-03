# GAPS.md — Registro de huecos e inconsistencias

> Estado del repo al 2026-06-02: solo documentación, cero código (pre-Sprint 1).
> **Actualizado 2026-06-03:** Sprint 1 + gran parte de la UI construidos y verificados. Ver "Estado al 2026-06-03" al final del archivo.
> Este archivo recoge las contradicciones entre docs, las referencias rotas y los
> huecos de alcance detectados en una lectura cruzada de MVP, PRD, ARCHITECTURE,
> DESIGN-SYSTEM y ROADMAP. No inventa decisiones: las que son del autor quedan
> marcadas como **decisión pendiente**.

## Cómo usar este archivo

- Cada hueco tiene un ID (`G#`), severidad, estado y una acción concreta.
- **Tier 1** bloquea el Sprint 1: hay que decidir antes de escribir código.
- Cuando una decisión se tome, se actualiza el spec correspondiente y se marca aquí
  el hueco como `RESUELTO` con una línea de qué se decidió.
- Regla del proyecto: el MVP manda sobre el PRD. Donde hay contradicción, gana `docs/MVP.md`.

| Severidad | Significado |
|---|---|
| 🔴 Tier 1 | Bloquea el arranque. Decisión del autor requerida. |
| 🟠 Tier 2 | Contradicción entre documentos. Hay que elegir una verdad. |
| 🟡 Tier 3 | Hueco de datos/contenido del demo. Explota en Sprint 2-3. |
| ⚪ Tier 4 | Referencia colgante o housekeeping. Bajo riesgo. |

---

## 🔴 Tier 1 — Decisiones que bloquean el Sprint 1 — ✅ las 4 RESUELTAS (2026-06-02)

### G1 · DB: SQLite vs Postgres — RESUELTO (2026-06-02)
- **Estado:** RESUELTO -> **Postgres en Docker** para el MVP; SQLite descartado. Aplicado en `docs/MVP.md` (alcance) y `docs/ROADMAP.md` (la migración de H1 ahora parte de Postgres local, no SQLite).
- **Problema:** `docs/MVP.md` (NO entra) ofrece "SQLite local para MVP o Postgres en Docker". Pero el schema de `docs/ARCHITECTURE.md` §4 usa `JSONB`, `INET`, `UUID[]`, `gen_random_uuid()`, RLS e índices parciales (`WHERE resolved_at IS NULL`). Nada de eso existe en SQLite.
- **Impacto:** elegir SQLite obliga a reescribir el schema completo.
- **Recomendación:** Postgres en Docker para el MVP. Cerrar la opción SQLite en `docs/MVP.md`.

### G2 · Puente MCP ↔ Next.js — RESUELTO (2026-06-02)
- **Estado:** RESUELTO -> **importar los handlers de tool como funciones TS** en el tool-registry del agente; el entrypoint stdio queda solo para validar en Claude Desktop (opción a).
- **Problema:** los MCPs son servidores **stdio** (validación Sprint 1 = "Claude Desktop con stdio config"), pero el dashboard los consume desde server actions de Next.js. Nadie define cómo. El ejemplo de tool en `docs/ARCHITECTURE.md` §9 llama `db.x` directo, lo que sugiere importar los handlers como funciones TS y exponer stdio aparte solo para la demo de Claude Desktop — pero no está escrito.
- **Impacto:** sin esto, el Sprint 2 (chat orquestando 5 MCPs) está bloqueado.
- **Opciones:** (a) importar handlers TS directo en el tool-registry del agente + entrypoint stdio paralelo para Claude Desktop; (b) spawn de procesos stdio desde el server; (c) transporte HTTP. La (a) es la más simple y casa con el ejemplo del schema.

### G3 · baseapi-mcp: sandbox real o mock — RESUELTO (2026-06-02)
- **Estado:** RESUELTO -> **todo mock**. Aplicado en `docs/PRD.md` §3. Pendiente al crear `.env.example` (Sprint 1): marcar `TALANA_SANDBOX_TOKEN` / `BASEAPI_SANDBOX_KEY` / `ZOHO_DEV_TOKEN` como opcionales y ajustar la línea de env del `CLAUDE.md`.
- **Problema:** `docs/PRD.md` §3 dice "5 MCPs (4 con mock data, **1 con sandbox real**)". `docs/MVP.md` dice que los 5 devuelven mock. El `CLAUDE.md` lista `BASEAPI_SANDBOX_KEY` / `TALANA_SANDBOX_TOKEN` / `ZOHO_DEV_TOKEN` como env vars necesarias, que no harían falta si todo es mock.
- **Impacto:** define si el Sprint 1 necesita credenciales reales.
- **Recomendación para demo:** todo mock; mover los tokens de sandbox a "opcional / post-MVP" en el `.env.example`.

### G4 · Anclaje temporal del demo — RESUELTO (2026-06-02)
- **Estado:** RESUELTO -> **re-anclar a mayo 2026** (reloj real en junio). Mes a cerrar = mayo; comparación = mayo vs abril. **Ancla del demo ~ 9 de junio 2026**, con lo que "F29 mayo en 3 días" (vence ~12 de junio) sigue siendo válido sin cambiar el contador. Aplicado en `docs/MVP.md` (preguntas 7 y 9, inconsistencia 5), `docs/PRD.md` (reporte ejemplo) y `docs/DESIGN-SYSTEM.md` (mockups). NO se tocaron la "Declaración de operaciones" de marzo (fecha fiscal real) ni los hitos de `docs/ROADMAP.md`.
- **Problema:** hoy es 2026-06-02. Las 10 preguntas y el pre-cierre giran sobre "cerrar marzo", "F29 marzo en 3 días", "marzo vs febrero". Con el reloj en junio, el mes a cerrar sería mayo.
- **Impacto:** el demo se siente incoherente si no se ancla el "ahora".
- **Opciones:** (a) backdatear el "hoy" del demo a inicios de abril 2026 (marzo recién cerrado, F29 inminente); (b) mover todos los ejemplos a mayo. La (a) preserva los textos existentes.

---

## 🟠 Tier 2 — Contradicciones entre documentos

### G5 · Asignación de sprints: MVP.md y PRD §5 se contradicen
- **Estado:** abierto. Gana `docs/MVP.md`.
- **Detalle:**

  | Capacidad | PRD §5 | MVP.md |
  |---|---|---|
  | Vista cartera | Sprint 1 | Sprint 3 |
  | Vista 360° | Sprint 2 | Sprint 3 |
  | Chat | Sprint 3 | Sprint 2 |
  | Pre-cierre | Sprint 4 | Sprint 3 |

- **Acción:** corregir la columna "Sprint" del catálogo del PRD para que refleje el plan del MVP, o anotar que el PRD usa numeración ilustrativa.

### G6 · Vercel AI SDK vs Anthropic SDK — ambos en deps
- **Estado:** abierto.
- **Problema:** `CLAUDE.md` manda "Vercel AI SDK para todo el agente"; `docs/PRD.md` §6 dice "vía Anthropic API con tool_use"; `docs/MVP.md` lista `@anthropic-ai/sdk` + `@ai-sdk/anthropic` + `ai`.
- **Acción:** elegir uno canónico para el tool-calling (recomendado: Vercel AI SDK) y quitar el otro de deps.

### G7 · Charts: Tremor vs Chart.js, y Chart.js falta en deps
- **Estado:** abierto.
- **Problema:** dashboard → Tremor (`CLAUDE.md` + deps MVP). PDF del reporte → Chart.js (`docs/PRD.md` §10 y §19), pero Chart.js no está en las deps del MVP. Tremor (React client-side) no renderiza bien dentro de un PDF de Puppeteer.
- **Acción:** decidir cómo se renderizan los charts del PDF (Chart.js en el template HTML que Puppeteer imprime, o charts dentro de la página que Puppeteer abre). Ajustar deps.

### G8 · Puppeteer vs react-pdf — enfoques opuestos, ambos en deps
- **Estado:** abierto.
- **Problema:** `docs/MVP.md` lista `puppeteer` y `react-pdf`. Son caminos incompatibles. El texto y el diseño editorial serif apuntan a Puppeteer (HTML→PDF).
- **Acción:** quedarse con Puppeteer, quitar `react-pdf`.

### G9 · "Envío real del reporte": PRD dice sí, MVP dice no
- **Estado:** abierto. Gana `docs/MVP.md`.
- **Problema:** `docs/PRD.md` §5/§10 marca "reporte recibido vía email" como MVP; `docs/MVP.md` lo excluye ("solo Gmail compose pre-llenado, sin envío real").
- **Acción:** corregir la tabla de capacidades del PRD.

### G10 · RLS: "fuera del MVP" choca con "multi-tenant desde commit 1 + tests de aislamiento"
- **Estado:** abierto.
- **Problema:** `docs/MVP.md` saca RLS. `CLAUDE.md` (regla 3 + testing) exige tenant_id en toda query, test de aislamiento por feature y RLS test-first.
- **Acción:** aclarar en `docs/MVP.md` que en MVP el `tenant_id` viaja a nivel app, sin enforcement de DB ni tests de RLS; los tests de aislamiento real entran en Sprint 5.

### G11 · La cartera del diseño tiene 12 clientes; el MVP siembra 3
- **Estado:** abierto.
- **Problema:** `docs/DESIGN-SYSTEM.md` §8.1 dibuja "Total clientes (12)", "7/12 reportes", "máx 12 cards". El MVP tiene 3 tenants.
- **Acción:** o sembrar ~9 tenants "superficiales" para densidad visual, o ajustar el mockup/numeritos a 3.

---

## 🟡 Tier 3 — Huecos de datos del demo

### G12 · El tab "Conta" y la "utilidad neta" no tienen tool que los alimente
- **Estado:** abierto. **Alto impacto en el guion.**
- **Problema:** Softland (ERP/contabilidad) está cortado. Clay solo da movimientos bancarios + DTEs + conciliaciones. Pero el 360° tiene tab "Conta" (balance, asientos, libro mayor), el reporte pide "utilidad neta estimada" y la **pregunta 4 del demo es "¿cuál fue la utilidad del mes pasado?"**. Ningún MCP devuelve P&L/balance/utilidad.
- **Acción:** o mockear un tool de resultado contable (p. ej. `clay_obtener_resultado(periodo)` derivado de DTEs ventas − compras − remuneraciones), o sacar el tab Conta y la pregunta 4 del MVP.

### G13 · No hay trazado de las 10 preguntas → tools → mock data
- **Estado:** abierto.
- **Problema:** el demo exige responder 10 preguntas concretas, pero no existe el mapeo de cada una a los tools que la responden ni a los datos que deben existir. Las 5 inconsistencias plantadas sí mapean limpio; el resto (utilidad, top 5 proveedores, marzo vs febrero) no.
- **Acción:** construir una tabla `pregunta → tools → datos requeridos` antes de diseñar el seed. Entregable natural del inicio de Sprint 2.

### G14 · Tenants B y C están huecos
- **Estado:** abierto.
- **Problema:** todas las inconsistencias y ejemplos son del Tenant A (Restaurante Sabor). Constructora Cerros y Centro Médico solo tienen nombre.
- **Acción:** definir al menos data suficiente para que muestren semáforo amarillo/rojo en la cartera.

### G15 · Las "12 validaciones OK" del pre-cierre no están enumeradas
- **Estado:** abierto.
- **Problema:** `docs/DESIGN-SYSTEM.md` §8.3 muestra "✅ Validaciones OK (12 items)" pero el catálogo de los 12 checks no existe.
- **Acción:** listar los 12 checks concretos para que el flujo sea construible y el demo determinista.

### G16 · Los RUTs de ejemplo tienen dígito verificador inválido — PARCIAL (Sprint 1)
- **Estado:** PARCIAL → el seed del Sprint 1 usa RUTs con DV válido (Tenant A `77.111.111-4`, Juan Pérez `12.345.678-5`, María Soto `9.876.543-3`, etc.), verificados por `@wya/lib`. Residual: el mockup ASCII de `docs/DESIGN-SYSTEM.md` §8.2 aún muestra `77.111.111-1`; se corrige al construir la vista 360 (Sprint 3).
- **Problema original:** el MVP exige "RUTs válidos" y hay `<Input RUT>` con validación, pero:
  - `12.345.678-9` (Juan Pérez, inconsistencia 1) → DV correcto es **5**.
  - `77.111.111-1` (Tenant A en el mockup 360°) → DV correcto es **4**.
- **Acción:** regenerar todos los RUTs de ejemplo con DV válido (usar `packages/lib/chilean-rut`) antes de sembrar.

---

## ⚪ Tier 4 — Referencias colgantes y housekeeping

### G17 · Rutas `docs/` rotas — RESUELTO (2026-06-02)
- Los 5 documentos se movieron a `docs/` con nombres canónicos
  (`MVP.md`, `ROADMAP.md`, `ARCHITECTURE.md`, `DESIGN-SYSTEM.md`, `PRD.md`).
  Ahora todas las referencias del `CLAUDE.md` resuelven. `CLAUDE.md` queda en la raíz.
- **Residual:** quedan referencias internas a artefactos aún inexistentes
  (`docs/adrs/`, `docs/RAT.md`, `docs/templates/DPIA-template.md`,
  `docs/runbooks/INCIDENT-RESPONSE.md`, `docs/retros/`,
  `packages/domain/agents/confirmations.ts`, `.env.example`). Son forward-pointers
  válidos; se crearán cuando toque su sprint.

### G18 · No es repo git, no hay README ni .gitignore — RESUELTO (2026-06-02)
- **Estado:** RESUELTO → `git init` hecho, `.gitignore` de Node/Next agregado, `README.md` con runbook escrito. El trabajo del Sprint 1 vive en la rama `sprint-1`.

### G19 · `DPO` significa dos cosas en el mismo producto
- **Estado:** abierto.
- **Problema:** *Days Payable Outstanding* (reporte pág. 4) y *Data Protection Officer* (rol `dpo`). El propio glosario del PRD lo admite.
- **Acción:** desambiguar el indicador financiero (p. ej. "días CxP" o "DPD") y reservar DPO para el rol de compliance.

### G20 · Fuente de verdad bancaria sin decidir (Clay vs Chipax)
- **Estado:** decisión pendiente (el PRD §9 ya la marca como abierta).
- **Problema:** Clay y Chipax exponen ambos `obtener_movimientos_bancarios`. La inconsistencia 4 (3 movimientos sin conciliar) necesita que se elija en cuál viven.
- **Acción:** elegir Clay como fuente de verdad bancaria para el MVP (Chipax = flujo/CxC/CxP), o documentar la coexistencia vía `source_platform`.

### G21 · Versiones `latest` + Tremor/shadcn sobre React 19 / Next 15 — PARCIAL (Sprint 1)
- **Estado:** PARCIAL → el Sprint 1 pinea versiones explícitas (Next `15.1.3`, React `19.0.0`, drizzle/zod/vitest fijados; nada de `latest`). Tremor aún no se usa; su compatibilidad con React 19 se evalúa en Sprint 3 (charts).

### G22 · Skeleton parcial del monorepo (desviación de MVP deliverable 2)
- **Estado:** decidido (Sprint 1).
- **Decisión:** `MVP.md` deliverable 2 pide "estructura completa de carpetas". El Sprint 1 crea solo los paquetes que usa (`apps/dashboard`, `packages/mcps/baseapi-mcp`, `packages/mcps/shared`, `packages/data/db`, `packages/lib`); el resto del árbol de `ARCHITECTURE.md` §2 se crea cuando llegue su sprint (YAGNI).

### G23 · Tabla `dtes` agregada al schema del Sprint 1
- **Estado:** decidido (Sprint 1).
- **Decisión:** `MVP.md` lista el schema del Sprint 1 como `tenants, empleados, liquidaciones`, pero `obtener_rcv_compras` necesita DTEs. Se agregó la tabla `dtes` (fiel a `ARCHITECTURE.md` §4). Adición coherente.

### G24 · PGlite como DB de tests (adición por entorno sin docker)
- **Estado:** decidido (Sprint 1).
- **Decisión:** el entorno de dev no tiene docker. La DB de la app sigue siendo Postgres en Docker (G1 intacto), pero los tests corren contra **PGlite** (Postgres in-process, WASM), sin docker. Mismo schema Drizzle. La suite Vitest pasó 14/14 sin docker.

---

## Resumen de decisiones Tier 1 para el autor

Cuatro decisiones desbloquean el Sprint 1:

1. **DB del MVP** → ✅ Postgres en Docker.
2. **Puente MCP ↔ Next** → ✅ Importar handlers TS directo.
3. **baseapi-mcp** → ✅ Todo mock.
4. **Anclaje temporal** → ✅ Re-anclar a mayo 2026 (ancla del demo ~ 9-jun-2026).

Las 4 decisiones Tier 1 quedaron resueltas el 2026-06-02. El próximo bloqueante ya no es una decisión: es construir el **Sprint 1** (monorepo + Postgres en Docker + Drizzle + seed Tenant A + `baseapi-mcp`).

---

## Estado al 2026-06-03 — qué se construyó

El Sprint 1 (backend) y **gran parte de la UI** están construidos y verificados en preview (mock data, sin docker), en la rama `sprint-1`. Resumen honesto.

**Construido:**
- **Backend:** monorepo, `@wya/lib`, `@wya/data-db` (schema Drizzle + seed + PGlite tests), `@wya/baseapi-mcp` (2 tools). 14/14 tests verde.
- **Dashboard (Next 15):** cartera, 360° (5 tabs + zoom de empleado + pre-cierre + conciliación bancaria), chat AI-native, Documentos (multi-empresa, vista PDF/escaneo, OCR), Reportes (PDF + correo con preview), Alertas, Calendario, Ajustes, **Portal del cliente** (upload + OCR).

**Resolución de huecos anteriores:**
- **G8** (Puppeteer vs react-pdf) → RESUELTO: no se usa ninguno. Los "PDF" (reporte, factura, liquidación, contrato) son **vistas estilo-PDF en la app** (hojas blancas vía `data-theme="light"`), no PDF generados. Ver G27.
- **G7** (charts) → superado: los charts son barras CSS; Tremor no se usó.
- **G9** (envío real del reporte) → la UI tiene **preview del correo + envío mock** (no real), consistente con el MVP.
- **G12** (Conta/utilidad sin tool) → resuelto en la UI: el tab Conta muestra un estado de resultado mock.
- **G14** (tenants B/C huecos) → resuelto: B y C tienen data (semáforos, documentos).
- **G15** (12 validaciones del pre-cierre sin enumerar) → RESUELTO: el pre-cierre enumera 10 checks concretos (`precierreChecks`).
- **G16** (RUTs) → resuelto en el mock: todos los RUTs usados tienen DV válido (verificados con `@wya/lib`). Residual: el mockup ASCII del DESIGN-SYSTEM.
- **G20** (Clay vs Chipax bancario) → resuelto: Clay = cartola/conciliación, Chipax = flujo/CxC/CxP.

**Decisiones nuevas del build de UI:**

### G25 · La UI lee de mock-data, no de la DB
El dashboard lee de `apps/dashboard/lib/mock-data.ts` (una sola fuente mock). El data layer real (`baseapi-mcp` → Postgres) está construido y testeado, pero **aún no conectado** a la UI. Conectarlos (reemplazar el mock por queries reales + el agente vía MCPs) es el siguiente paso grande.

### G26 · AppShell condicional
El portal del cliente (`/portal`) es otra superficie (otro usuario). Un `AppShell` oculta el chrome de analista (sidebar/topbar/chat) en esa ruta, sin reestructurar carpetas.

### G27 · Vista estilo-PDF vía `data-theme="light"`
En vez de generar PDFs reales (Puppeteer), documentos/reportes/contratos se renderizan como **hojas blancas** dentro de la app, forzando tokens claros con `[data-theme="light"]` aunque el dashboard esté en dark. "Descargar PDF" usa `window.print()`. PDF real = cuando haya data real.

### G28 · Agente cableado con fallback scripted
El chat y el pre-cierre llaman al agente Claude real (Vercel AI SDK + `@ai-sdk/anthropic`) **si hay `ANTHROPIC_API_KEY`**; si no, caen a un demo scripted. Verificado el fallback (sin key → 503 → demo).

### G29 · Features más allá del MVP original
Se construyeron piezas que el MVP/ROADMAP ubicaban más adelante: **portal del cliente** (Horizonte 2), **conciliación bancaria**, **zoom de RRHH** (ficha del empleado), **documentos con vista de escaneo**. Son demo-mock y encajan en la visión del PRD.
