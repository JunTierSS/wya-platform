# ROADMAP.md

> Cronograma a 12 meses desde MVP demo hasta SaaS multi-empresa. Para detalle de cada feature ver `PRD.md`.

---

## Visión por horizontes

```
Mes 1       Mes 3        Mes 9          Mes 12
  │           │            │              │
  ▼           ▼            ▼              ▼
[MVP    ]→[Horizonte 1]→[Horizonte 2]→[Horizonte 3]
 demo     producción      WyA Pro        SaaS beta
          interna WyA     comercializa   multi-empresa
                          a clientes
```

| Horizonte | Plazo | Estado | Outcome |
|---|---|---|---|
| **MVP demo** | 1 mes (Sprints 1-4) | Próximo | Demo de 3 min para entrevista WyA + portfolio |
| **H1 — Producción WyA** | 2-3 meses (Sprints 5-12) | Después de MVP | WyA opera 10+ clientes reales en el sistema |
| **H2 — WyA Pro** | 4-9 meses (Sprints 13-26) | Tras H1 | WyA vende módulo premium a sus clientes finales |
| **H3 — SaaS beta** | 10-12 meses (Sprints 27-36) | Tras H2 | Producto vendible a otras consultoras chilenas |

---

## MVP demo (Mes 1)

Ver detalle en `docs/MVP.md`.

| Sprint | Fin de semana | Foco | Entregable principal |
|---|---|---|---|
| 1 | FdS 1 | Foundation + primer MCP | `baseapi-mcp` funcional en Claude Desktop |
| 2 | FdS 2 | MCPs restantes + chat | Agent orquestando 5 MCPs |
| 3 | FdS 3 | Vista 360° + pre-cierre + reporte | Demo end-to-end funcional |
| 4 | FdS 4 | Polish + portfolio | Loom + README + post LinkedIn |

**Tiempo total estimado:** 40 horas part-time (10h/semana entre fines de semana y tiempo elástico Wed/Fri).

**Hitos críticos:**
- Sprint 1 termina con primer MCP probado en Claude Desktop.
- Sprint 2 termina con el agente respondiendo 5 de las 10 preguntas predefinidas.
- Sprint 3 termina con demo completo de 3 minutos funcionando.
- Sprint 4 termina con todo listo para publicar.

---

## Horizonte 1: Producción interna WyA (Meses 2-3)

**Objetivo:** WyA migra de su workflow manual al sistema, operando 5-10 clientes reales con compliance Ley 21.719.

### Sprint 5 (Semana 5)

- Multi-tenancy real con Row-Level Security en PostgreSQL.
- Migración a Postgres en cloud (Supabase) desde Postgres local en Docker.
- Auth con Clerk + 2FA obligatorio.
- Vault con AWS Secrets Manager por tenant.
- Audit log persistido en `audit_log` table.

### Sprint 6 (Semana 6)

- Sync workers reales con BullMQ + Redis.
- Cron schedules para los 4 MCPs con sandbox/trial real (Talana, BaseAPI, Zoho, Chipax).
- Dashboard ejecutivo agregado para gerencia (cartera completa, KPIs por analista).
- Bulk actions: ejecutar misma acción en N clientes (ej: pedir docs a 20 clientes con 1 prompt).

### Sprint 7 (Semana 7)

- Procedimiento ARCO operativo: endpoints + UI + workflow.
- KPIs por analista: productividad, tiempo medio por cliente, errores.
- Identificación de churn risk basada en señales (DSO creciente, atrasos en pagos, etc.).
- Plantillas legales: contratos de consentimiento por tipo de tratamiento.

### Sprint 8 (Semana 8)

- F29 wizard: paso a paso asistido con validación contra SII.
- DPIA generator: template + workflow de aprobación por DPO.
- Onboarding wizard para clientes nuevos.
- Primer cliente real de WyA migrado (cliente pequeño, dispuesto, supervisado).

### Sprint 9 (Semana 9)

- Compliance review completo: DPIA, contratos, audit log auditado.
- Backup automático diario + plan de DR documentado.
- Onboarding de 2-3 clientes más (medianos).
- Monitoreo intensivo (Sentry, Langfuse, alertas Slack).

### Sprint 10 (Semana 10)

- Hardening: tests E2E con Playwright para 10 flujos críticos.
- Evals con Promptfoo: dataset de regresión para prompts críticos.
- Optimización de costos LLM (caching, modelo Sonnet para tareas simples).
- Documentación de operaciones (runbooks).

### Sprints 11-12 (Semanas 11-12)

- Migración del resto de cartera WyA (8-10 clientes adicionales).
- Capacitación a los analistas de WyA.
- Resolver feedback inmediato del uso real.
- Cierre del Horizonte 1.

**Entregable al fin de H1:** WyA operando con 10+ clientes reales, compliance-ready para Ley 21.719, sistema estable con SLA 99% uptime.

---

## Horizonte 2: WyA Pro (Meses 4-9)

**Objetivo:** WyA puede ofrecer y vender un módulo premium ("WyA Pro") a sus propios clientes finales. Revenue adicional para WyA.

### Sprint 13-14 (Mes 4)

- Portal cliente con upload inteligente.
  - Login para cliente final (Clerk con permisos restringidos).
  - Drag & drop de documentos.
  - OCR + clasificación automática (Claude vision) de boletas y facturas.
  - Checklist mensual de documentos pendientes.
  - Confirmación de recepción.
- Mini-dashboard read-only del cliente (su propia vista, simplificada).

### Sprint 15-16 (Mes 5)

- WhatsApp bot bidireccional.
  - Integración con WhatsApp Business API (Twilio o directo).
  - Cliente puede mandar fotos de documentos al bot.
  - Bot avisa deadlines, pide documentos faltantes.
  - Bot responde consultas básicas con Claude.
  - Analista ve conversación en su dashboard.
- Primer cliente con WyA Pro contratado (cliente amistoso, $30K CLP/mes adicional).

### Sprint 17 (Mes 6)

- White-label completo para clientes finales.
  - Logo y color de marca configurables por tenant.
  - URL personalizada (cliente.empresa.cl).
- Pricing intelligence para WyA: tracking de horas por cliente, identificación de clientes no rentables.
- Cross-sell automation: detectar oportunidades de servicios adicionales.

### Sprint 18-19 (Mes 7)

- Voice-to-action: notas habladas del analista que se convierten en acciones (Whisper + Claude).
- Cobertura automática: si analista A está de vacaciones, su cartera pasa a analista B con contexto completo.
- Calculadora tributaria conversacional para clientes (preguntas básicas autoservicio).

### Sprint 20 (Mes 8)

- 5+ clientes con WyA Pro contratado.
- Validación de pricing y satisfacción.
- Iteración basada en feedback de clientes finales.

### Sprints 21-22 (Mes 9)

- Cross-tenant intelligence anonimizada.
  - Benchmarks por segmento (rubro + tamaño).
  - Insights generados por Claude.
  - Consentimiento explícito requerido.
  - DPIA específica.
- Newsletter regulatorio personalizado (cambios en SII/Previred que afectan a cada cliente).

**Entregable al fin de H2:** WyA con 20+ clientes en el sistema, 5+ con WyA Pro contratado. Revenue adicional para WyA de ~$1-2M CLP/mes. Plataforma probada como diferenciador comercial.

---

## Horizonte 3: SaaS beta multi-empresa (Meses 10-12)

**Objetivo:** Producto vendible a otras consultoras contables chilenas. Beta privada con 5-10 consultoras.

### Sprint 23-24 (Mes 10)

- Refactor a SaaS multi-empresa.
  - Nuevo nivel jerárquico: "organización" (consultora) sobre "tenant" (cliente final).
  - Cada consultora opera su propia instancia con sus N clientes.
  - Aislamiento total entre organizaciones.
- Onboarding self-service para consultoras nuevas.
  - Signup → setup wizard → conexión de plataformas.
  - Documentación de migración desde sistemas previos.

### Sprint 25-26 (Mes 11)

- Billing y suscripciones.
  - Stripe integration.
  - Planes: básico ($200K), medio ($400K), avanzado ($800K) CLP/mes.
  - Add-on WyA Pro: $20K CLP/mes por cliente final habilitado.
- Marketing site (Webflow o Next.js separado).
- Documentación pública (Docusaurus).

### Sprints 27-28 (Mes 12)

- Onboarding beta de 5 consultoras chilenas seleccionadas.
- Soporte directo a las primeras consultoras.
- Iteración rápida basada en feedback.
- Validación de product-market fit.

**Entregable al fin de H3:** SaaS funcionando con 5+ consultoras pagando, validación de PMF, decisión informada de si escalar a más mercados.

---

## Hitos críticos en el calendario

| Fecha objetivo | Hito |
|---|---|
| Junio 2026 (mes 1) | MVP demo terminado |
| Julio 2026 (mes 2) | Primera versión productiva con 1 cliente real WyA |
| Septiembre 2026 (mes 4) | Portal cliente + WhatsApp en producción con 1 cliente piloto WyA Pro |
| **1 de diciembre 2026** | **Cumplimiento Ley 21.719 al 100% (fecha legal obligatoria)** |
| Diciembre 2026 (mes 7) | 5+ clientes con WyA Pro contratado |
| Marzo 2027 (mes 9) | Cross-tenant intelligence operativa |
| Junio 2027 (mes 12) | SaaS beta con 5+ consultoras pagando |

## Hitos no técnicos importantes

Además del roadmap técnico, hay decisiones de negocio que tomar en momentos específicos:

| Cuándo | Qué decidir |
|---|---|
| Antes del Sprint 1 | Modelo de Jun con WyA (empleado vs consultor externo) |
| Antes del Sprint 5 | Quién paga las APIs (WyA centralizado vs cada cliente) |
| Antes del Sprint 8 | Pricing exacto de WyA Pro (validar con 3 clientes amistosos) |
| Antes del Sprint 23 | ¿Spin-off como entidad independiente? |
| Antes del Sprint 27 | Estructura legal del SaaS (sociedad chilena vs internacional) |

## Riesgos del cronograma

| Riesgo | Plan B |
|---|---|
| Jun no consigue trabajo en WyA | Vender el sistema como consultoría externa a otras consultoras |
| Softland no expone API real | Plan B con CSV imports + middleware específico |
| Costo Anthropic crece más rápido que revenue | Caching agresivo + Sonnet 4.x para tareas simples |
| Ley 21.719 cambia detalles antes de dic 2026 | Arquitectura modular para ajustes rápidos |
| Burnout (Jun part-time + Falabella + CoWorkerPOS) | Roadmap conservador, escalar timeline si necesario |
| Cliente WyA no quiere usar WhatsApp bot | Skip a portal cliente como alternativa |

## Métricas de éxito por horizonte

### MVP demo

- Demo de 3 minutos sin crashes.
- 10/10 preguntas predefinidas respondidas correctamente.
- 1 oferta concreta de trabajo o consultoría obtenida.

### Horizonte 1

- 10+ clientes WyA en producción.
- Tiempo medio por cliente/mes reducido en ≥40%.
- Tasa de re-trabajo reducida en ≥60%.
- Compliance Ley 21.719: 100%.

### Horizonte 2

- 5+ clientes con WyA Pro contratado.
- Revenue adicional WyA: $1-2M CLP/mes.
- NPS clientes finales: ≥40.
- Tasa de adopción WyA Pro entre clientes ofrecidos: ≥30%.

### Horizonte 3

- 5+ consultoras en SaaS beta.
- MRR: $2M+ CLP/mes.
- Product-market fit validado (40%+ "very disappointed" en encuesta Sean Ellis).

---

## Cómo ajustar este roadmap

Este roadmap es **una hipótesis**. Se ajusta basado en:

- Feedback real de WyA (puede pedir features no priorizadas).
- Tracción comercial (WyA Pro adoption tasa puede acelerar o frenar H3).
- Cambios regulatorios (Ley 21.719 reglamentos finos pueden cambiar fechas).
- Disponibilidad de Jun (vacaciones, otros proyectos, oportunidades alternativas).

Cada Sprint termina con un retrospective informal (Jun solo, escrito en `docs/retros/`) donde se revisa: qué se completó, qué se pospuso, qué se aprendió, qué ajustar en el próximo sprint.

El roadmap se actualiza formalmente al final de cada Horizonte (mes 1, mes 3, mes 9, mes 12).
