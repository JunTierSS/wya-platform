# MVP.md

> Spec del MVP demo. Esto es lo que Claude Code construye en los primeros 4 sprints (~4 fines de semana, ~40 horas part-time).

---

## Objetivo

Construir una demo de 3 minutos que muestre el sistema funcionando con datos sintéticos coherentes para 3 tenants. Sirve para:

1. Presentar como propuesta visual a WyA en entrevista.
2. Portfolio piece (GitHub público + Loom + post LinkedIn).
3. Validar la arquitectura antes de invertir en producción real.

## Criterios de éxito

El MVP está terminado cuando:

- [ ] El demo de 3 minutos corre sin crashes. *(UI construida y verificada en preview; falta ensayar/grabar.)*
- [ ] Las 10 preguntas predefinidas son respondidas correctamente por el agente. *(Chat cableado al agente; en vivo requiere `ANTHROPIC_API_KEY`. Fallback scripted funciona.)*
- [ ] Los 3 tenants tienen 6 meses de data sintética coherente. *(3 tenants con data de mayo 2026; no 6 meses.)*
- [x] El reporte mensual genera PDF profesional. *(Vista estilo-PDF en la app + enviar por correo con preview; PDF real cuando haya data real.)*
- [x] El pre-cierre estructurado completa. *(Modal con checks en streaming + resumen semáforo.)*
- [x] La interfaz funciona en light y dark mode sin glitches. *(Verificado en browser.)*
- [ ] Existe README + Loom + post LinkedIn. *(README listo; Loom/post pendientes.)*

## Estado actual (2026-06-03)

El MVP **superó el alcance original** de los 4 sprints. Construido y verificado en preview (mock data, sin docker), en la rama `sprint-1`:

- **Backend:** monorepo + `@wya/lib` (chilean-rut) + `@wya/data-db` (Drizzle + seed + PGlite tests) + `@wya/baseapi-mcp` (2 tools). 14/14 tests verde.
- **Dashboard:** cartera, 360° (5 tabs + zoom de empleado + pre-cierre + conciliación bancaria), chat AI-native (agente con fallback scripted), Documentos (multi-empresa, vista PDF/escaneo, OCR), Reportes (PDF + enviar correo), Alertas, Calendario, Ajustes, y **Portal del cliente** (upload + OCR — esto era Horizonte 2).

Detalle de decisiones y resolución de huecos en `docs/GAPS.md` (sección "Estado al 2026-06-03").

## Alcance preciso

### Sí entra en el MVP

**Frontend (apps/dashboard):**
- Login screen mock (sin auth real, solo redirige).
- Vista cartera con 3 tenants y semáforos por cliente.
- Vista 360° del cliente con 5 tabs (Conta, RRHH, Finanzas, Comercial, Tributario).
- Chat sidebar persistente con streaming.
- Pantalla de pre-cierre con streaming de tool calls visibles.
- Pantalla de preview del reporte mensual con botón "enviar".
- Light + dark mode funcionales.

**Backend (server actions de Next.js):**
- Orquestación con Vercel AI SDK + Claude Opus 4.x.
- Tool registry conectado a los 5 MCPs.
- Server actions para acciones del agente (componer email, generar reporte).

**MCPs (packages/mcps):**
- `baseapi-mcp`: 5 tools de lectura (SII + Previred + Tesorería).
- `talana-mcp`: 5 tools de lectura (empleados, liquidaciones, asistencia).
- `chipax-mcp`: 4 tools de lectura (flujo de caja, cuentas por pagar/cobrar).
- `zoho-mcp`: 4 tools de lectura + 4 tools de acción (componer email, solicitar docs, crear actividad, agregar nota).
- `clay-mcp`: 4 tools de lectura (movimientos, saldos, DTEs, conciliaciones).

**Data layer (mock):**
- 3 tenants seedeados: Restaurante Sabor SpA, Constructora Cerros Ltda., Centro Médico Salud y Vida.
- 6 meses de data coherente para cada uno.
- 5 inconsistencias plantadas intencionalmente (ver sección "Inconsistencias plantadas" abajo).
- Cargado vía script `pnpm seed`.

**Reportes:**
- Generación de PDF ejecutivo (Puppeteer + HTML template).
- Texto generado por Claude desde la data del cliente.
- Botón "enviar" abre Gmail compose pre-llenado (sin envío real).

**Compliance superficial:**
- Audit log a console.log (no persistido, suficiente para demo).
- Confirmación humana obligatoria para acciones del agente (UI funcional, lógica real).

### NO entra en el MVP

- Auth real (Clerk). Hardcoded user "Jun analista" en `/lib/auth/mock-user.ts`.
- Multi-tenancy con RLS real. Single tenant_id por sesión, sin enforcement de DB.
- Vault real (AWS Secrets Manager). Credenciales en `.env`, con warning visible en README.
- Cron sync workers. UI muestra "sincronizado hace 2h" estático.
- Onboarding wizard de tenants nuevos. Hardcoded los 3 al boot.
- `softland-mcp`. Postergado a post-MVP.
- WhatsApp bot, portal cliente, F29 wizard, cross-tenant intelligence. Mencionados en PRD pero no aquí.
- Envío real de emails. Solo Gmail compose pre-llenado.
- Deploy a producción. Solo `pnpm dev` local.
- Tests E2E con Playwright. Solo unit tests críticos.
- DB en producción cloud. En MVP: Postgres local en Docker (decisión GAPS G1; SQLite descartado porque el schema usa JSONB/UUID[]/RLS/INET).

## Plan por sprint

### Sprint 1: Foundation y primer MCP funcional

**Duración:** 1 fin de semana (~10 horas).

**Entregables:**

1. Monorepo inicializado (`pnpm-workspace.yaml`, Turborepo, tsconfig base).
2. Estructura de carpetas según ARCHITECTURE.md sección 2.
3. Next.js 15 app con shadcn/ui instalado + design system tokens aplicados.
4. Drizzle ORM configurado + schema básico (tenants, empleados, liquidaciones).
5. Script `pnpm seed` que carga el Tenant A (Restaurante Sabor SpA) con data sintética básica.
6. `baseapi-mcp` con 2 tools funcionando (`consultar_contribuyente`, `obtener_rcv_compras`).
7. Tests unitarios de los 2 tools.
8. Probado en Claude Desktop con stdio config.

**Validación:** abrir Claude Desktop, conectar al `baseapi-mcp`, preguntarle por el RUT del Tenant A y validar respuesta.

**Lo que NO se hace en Sprint 1:** UI completa, otros MCPs, chat, reportes.

### Sprint 2: MCPs restantes + chat funcional

**Duración:** 1 fin de semana (~12 horas).

**Entregables:**

1. `talana-mcp` con sus 5 tools de lectura, conectadas a mock data.
2. `chipax-mcp` con 4 tools.
3. `zoho-mcp` con 4 tools de lectura + 4 de acción (mock).
4. `clay-mcp` con 4 tools.
5. Seed completo de los 3 tenants con 6 meses de data coherente y las 5 inconsistencias plantadas.
6. Chat UI funcional con Vercel AI SDK + streaming.
7. Selector de tenant en topbar (mock, solo cambia el contexto del agente).
8. Tool call visualization (componente `<ToolCall>` mostrando estado).

**Validación:** preguntar en el chat *"¿qué empleado tiene problemas con Previred?"* y ver al agente orquestar `talana-mcp` + `baseapi-mcp` para encontrar la inconsistencia plantada.

### Sprint 3: Vista 360° + Pre-cierre + Reporte mensual

**Duración:** 1 fin de semana (~12 horas).

**Entregables:**

1. Vista cartera con 3 tenants y semáforos.
2. Vista 360° del Tenant A con 5 tabs y widgets.
3. Pre-cierre estructurado: prompt pre-armado + streaming de checks + reporte final visual (verde/amarillo/rojo).
4. Generación de reporte mensual PDF con Puppeteer.
5. Preview del reporte con botón "enviar via Gmail" (abre compose pre-llenado).

**Validación:** ejecutar el demo completo de 3 minutos sin asistencia.

### Sprint 4: Polish + portfolio

**Duración:** 1 fin de semana (~8 horas).

**Entregables:**

1. Polish UI: animaciones de Framer Motion, microinteracciones, transiciones light/dark.
2. Calendario fiscal mock en sidebar (estático, suficiente para demo).
3. Digest matinal de anomalías (estática, suficiente para demo).
4. README completo del repo con: descripción, demo Loom, screenshots, instrucciones de setup.
5. Grabación del Loom de 3 minutos.
6. Post LinkedIn redactado y publicado.

**Validación:** mostrarle el demo a 2 personas (técnicas y no técnicas) y que ambas entiendan qué hace en < 1 minuto.

## Las 10 preguntas que el demo debe responder

Estas son las preguntas con las que se ensaya en seco. Si las 10 funcionan, vamos.

1. *¿Cómo está la salud financiera del Tenant A?*
2. *¿Qué deadlines tiene este cliente esta semana?*
3. *¿Hay alguna inconsistencia entre Talana y Previred?*
4. *¿Cuál fue la utilidad del mes pasado?*
5. *¿Quiénes son los 5 mayores proveedores?*
6. *¿Algún empleado lleva más de 3 atrasos este mes?*
7. *Compara mayo con abril en flujo de caja.*
8. *Genera un brief ejecutivo del cliente para el dueño.*
9. *¿Qué documentos faltan para cerrar mayo?*
10. *Solicita al cliente la factura folio 4521.*

## Inconsistencias plantadas en el mock data

Estas inconsistencias hacen que el demo siempre encuentre algo interesante:

1. **Empleado Juan Pérez (RUT 12.345.678-9)**: sueldo en Talana $850.000, cotización en Previred basada en $836.000. Diferencia $14.000/mes.
2. **Factura folio 4521** del proveedor "Distribuidora Carnes Sur SpA": aparece en RCV de compras del SII pero no en Clay (cliente no la envió).
3. **Cliente "Restaurante La Esquina"** en CRM Zoho con pipeline abierto $2M, pero en Chipax está moroso 90+ días con $1.8M pendientes (red flag comercial).
4. **3 movimientos bancarios** en Clay sin conciliar de monto > $500.000 (deberían tener match en compras o ventas).
5. **Empleada María Soto**: 4 atrasos en mayo (umbral configurado en 3).

## Stack técnico exacto

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "typescript": "^5.4.0",
    "@anthropic-ai/sdk": "latest",
    "@ai-sdk/anthropic": "latest",
    "ai": "latest",
    "@modelcontextprotocol/sdk": "latest",
    "drizzle-orm": "latest",
    "drizzle-kit": "latest",
    "pg": "^8.11.0",
    "zod": "^3.23.0",
    "framer-motion": "latest",
    "@tremor/react": "latest",
    "lucide-react": "latest",
    "clsx": "latest",
    "tailwind-merge": "latest",
    "puppeteer": "latest",
    "react-pdf": "latest",
    "@faker-js/faker": "latest",
    "@tanstack/react-query": "latest"
  },
  "devDependencies": {
    "vitest": "latest",
    "@vitest/ui": "latest",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "latest",
    "postcss": "latest"
  }
}
```

## Cómo ensayar el demo

Una vez terminado el Sprint 4:

1. **Día 1:** ejecuta el demo solo, cronometra. Identifica fricciones.
2. **Día 2:** ajusta el seed si alguna pregunta no funcionó bien.
3. **Día 3:** ensaya frente a un espejo o grábate con Loom. Apunta a 3:00 minutos.
4. **Día 4:** muéstraselo a un amigo no técnico. Ajusta lenguaje si no entiende.
5. **Día 5:** Loom final + post LinkedIn + envío a WyA.

## Después del MVP

Cuando el MVP esté listo y demuestre valor, los siguientes pasos están en `docs/ROADMAP.md`:

- **Mes 2-3:** Horizonte 1 (producción interna WyA con 1+ cliente real).
- **Mes 4-6:** Horizonte 2 (WyA Pro con portal cliente y WhatsApp).
- **Mes 7-9:** escala WyA con cross-tenant intelligence.
- **Mes 10-12:** spin-off como SaaS multi-empresa para vender a otras consultoras.

## Comandos esperados de Claude Code

Cuando trabajes con Claude Code en este repo, estos son los comandos típicos que el usuario te va a pedir. Tenlos preparados.

| Pedido del usuario | Qué hacer |
|---|---|
| "Inicializa el monorepo según ARCHITECTURE.md sección 2" | Crear estructura completa de carpetas + package.json + tsconfig |
| "Construye baseapi-mcp con sus 5 tools" | Crear paquete con SDK MCP + tools + mock data + tests |
| "Diseña el schema de DB para empleados y liquidaciones" | Drizzle schema con tenant_id + indexes |
| "Implementa el pre-cierre estructurado" | Prompt + UI con streaming + tool calls visibles |
| "Genera el reporte mensual del Tenant A" | Tool de Claude + template HTML + Puppeteer |
| "Aplica el design system al componente X" | Tokens de DESIGN-SYSTEM.md sección 16 |

Cuando dude del scope, **revisa este archivo primero**. Si lo que se pide no está acá, pregunta antes de construir.
