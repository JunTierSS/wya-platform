# PRD: WyA Unified Operations Platform

**Versión:** 0.2 — MVP + Plataforma completa
**Autor:** Jun
**Fecha:** 2 de junio de 2026
**Estado:** Draft
**Cambios desde v0.1:** Visión expandida a plataforma vendible. Cuarto stakeholder (cliente final). Catálogo completo de capacidades. Tools de acción del agente. Spec del reporte mensual. Calendario fiscal. Features de roadmap (WhatsApp, portal cliente, F29 wizard, cross-tenant). Modelo de negocio. Roadmap a 12 meses.

---

## 1. Contexto y problema

WyA es una consultora contable chilena con N clientes que enfrenta tres tensiones simultáneas:

**Operacional:** los analistas pierden 50-70% del tiempo en recopilación manual, validación cruzada y digitación entre Clay, Softland, Talana, Chipax y Zoho. Los errores se detectan al final del proceso, lo que dispara re-trabajo costoso. Los deadlines críticos (F29 día 12, Previred día 13) generan multas cuando se incumplen.

**Comercial:** WyA cobra por hora-analista y compite contra otras consultoras en precio. Su capacidad de crecer está limitada por la capacidad de contratar más personal. No tiene diferenciación tecnológica visible para los clientes.

**Regulatoria:** La Ley 21.719 entra en vigencia el 1 de diciembre de 2026. WyA debe estar preparada con consentimientos, DPIA, audit log, vault de credenciales, procesos ARCO. Hoy no está.

## 2. Visión

Una plataforma AI-native que centraliza la operación de consultoras contables sobre las APIs de Clay, Softland, Talana, Chipax, Zoho y la infraestructura tributaria chilena (SII, Previred, Tesorería), operada vía un agente Claude con tools de lectura y acción, accesible vía dashboard y chat conversacional.

Tres horizontes:

**Horizonte 1 (3 meses):** Herramienta interna de WyA. Permite a sus analistas atender el doble de clientes con el mismo equipo, sin errores y cumpliendo deadlines al 100%.

**Horizonte 2 (6-9 meses):** Producto WyA Pro. Cada cliente final de WyA recibe un mini-dashboard + WhatsApp bot + reporte mensual automático. WyA puede cobrar $30-60K CLP/mes adicional por este módulo premium.

**Horizonte 3 (12+ meses):** Plataforma SaaS multi-empresa. Vendible a las 500+ consultoras contables chilenas. Cada consultora opera su propia instancia con sus N clientes.

## 3. Objetivos y métricas de éxito

### Operacionales (cierre del MVP demo, mes 1)

- 3 tenants sintéticos funcionando en cartera con datos coherentes.
- Demo end-to-end de 3 minutos respondiendo 10 preguntas predefinidas sin fallar.
- 5 MCPs construidos (los 5 con mock data; sandbox real postergado a post-MVP — decisión GAPS G3).

### De adopción (cierre del Horizonte 1, mes 3)

- 1 cliente real de WyA migrado al sistema y operando.
- Reducción de tiempo por cliente/mes en ≥40%.
- Tasa de re-trabajo reducida en ≥60%.
- 100% de cumplimiento de deadlines F29 y Previred.

### De negocio (cierre del Horizonte 2, mes 9)

- 10+ clientes de WyA migrados.
- 3+ clientes con WyA Pro contratado.
- Revenue adicional para WyA de $1-2M CLP/mes solo por WyA Pro.

### Estratégicos

- Compliance Ley 21.719 al 100% antes del 1 de diciembre de 2026.
- Tasa de cumplimiento de deadlines fiscales: 100%.
- Sistema replicable como SaaS para otras consultoras chilenas (12+ meses).

## 4. Usuarios y stakeholders

### Usuario primario — Analista de WyA

Necesita atender más clientes sin perder calidad. Quiere ver el estado de su cartera, identificar urgencias, ejecutar validaciones cruzadas, comunicarse con clientes y entregar reportes. Hoy hace todo manualmente.

### Usuario secundario — Gerencia / partners de WyA

Necesita visibilidad agregada: clientes en riesgo, productividad del equipo, identificación de oportunidades de upsell, cumplimiento general. Hoy depende de reportes manuales que se demoran.

### Usuario terciario — Cliente final de WyA (NUEVO en v0.2)

El dueño o gerente de la empresa que paga a WyA por sus servicios contables. Quiere:
- Visibilidad en tiempo real de su empresa, no esperar al cierre.
- Recibir comunicaciones por WhatsApp, no email.
- Subir documentos sin perder tiempo armando correos.
- Recibir un reporte mensual claro y accionable.
- Sentirse atendido proactivamente.

Antes, este usuario era "indirecto". Ahora es directo: el sistema le habla, le sirve y, si WyA contrata WyA Pro, paga por usarlo.

### Stakeholder de cumplimiento — Compliance officer / DPO

Cuando entre en vigencia la Ley 21.719, WyA debe designar un DPO. Esta persona necesita: registro de actividades de tratamiento, audit log inmutable, mecanismos ARCO, procedimiento de notificación de brechas, plantillas de consentimiento.

## 5. Catálogo de capacidades del producto

### A. Capacidades para el analista (productividad operativa)

| Capacidad | Estado | Sprint |
|---|---|---|
| Vista cartera con semáforos (verde/amarillo/rojo por cliente) | MVP | 1 |
| Vista 360° del cliente (5 tabs: Conta, RRHH, Finanzas, Comercial, Tributario) | MVP | 2 |
| Chat libre con Claude sobre los datos del cliente activo | MVP | 3 |
| Pre-cierre estructurado de mes (botón 1-click → validaciones cross-system) | MVP | 4 |
| Composición de emails vía Zoho CRM con plantillas | MVP | 4 |
| Solicitud de documentos con plantilla personalizada | MVP | 4 |
| Calendario fiscal chileno automático con alertas | MVP | 4 |
| Detector de anomalías diario (digest matinal) | MVP | 4 |
| Generación de reporte mensual ejecutivo (PDF) | MVP | 4 |
| Bulk actions (mismo prompt aplicado a N clientes) | H1 | 6 |
| Templates de procedimientos (cierre, F22, balance auditado) | H1 | 7 |
| Asistente F29 paso a paso | H1 | 8 |
| Voice-to-action (notas habladas) | H2 | 10 |
| Cobertura automática (vacaciones de analistas) | H2 | 11 |
| Calculadora tributaria conversacional | H2 | 12 |

### B. Capacidades para la gerencia (visibilidad estratégica)

| Capacidad | Estado | Sprint |
|---|---|---|
| Dashboard ejecutivo agregado de toda la cartera | H1 | 5 |
| KPIs por analista (productividad, calidad, carga) | H1 | 6 |
| Identificación de churn risk por cliente | H1 | 7 |
| Pricing intelligence (costo de servir vs cobrado) | H2 | 9 |
| Forecasting de carga próximas 4 semanas | H2 | 10 |
| Cross-sell automation (detectar upsell oportunities) | H2 | 11 |
| Time tracking implícito por cliente | H2 | 12 |

### C. Capacidades para el cliente final (experiencia premium)

| Capacidad | Estado | Sprint |
|---|---|---|
| Portal cliente con upload inteligente | H2 | 9 |
| WhatsApp bot bidireccional | H2 | 10 |
| Reporte mensual auto-generado (recibido vía email) | MVP | 4 |
| Mini-dashboard read-only del cliente | H2 | 11 |
| Newsletter regulatorio personalizado | H3 | 14 |
| Self-service de consultas tributarias básicas (Claude) | H3 | 15 |

### D. Capacidades para compliance y riesgo

| Capacidad | Estado | Sprint |
|---|---|---|
| Audit log inmutable de todas las acciones | MVP | 2 |
| Vault de credenciales por tenant con cifrado | MVP | 3 |
| Trail completo de decisiones | MVP | 3 |
| Patrón de confirmación humana antes de toda acción | MVP | 4 |
| Procedimiento ARCO documentado y operativo | H1 | 7 |
| DPIA por tenant generada automáticamente | H1 | 8 |
| Risk scoring por cliente | H2 | 11 |
| Calendario regulatorio (Ley 21.719, SII, Previred) | H1 | 5 |

## 6. Alcance del MVP demo

### Objetivo del MVP demo

Construir, en 3-4 fines de semana, un sistema funcional que demuestre todas las capacidades core en un demo de 3 minutos. Sirve para:

1. Entregar como propuesta visual a WyA en la entrevista.
2. Constituir portfolio piece público (LinkedIn + GitHub).
3. Habilitar conversación con Clay/AgendaPro como peer técnico.
4. Validar la arquitectura antes de invertir en producción.

### En alcance (sí construir)

- **Frontend:** Cartera + 360° + chat embebido + pantalla pre-cierre, todo en Next.js 15 + Tailwind + shadcn/ui.
- **MCPs:** 5 servidores reales (`baseapi-mcp`, `talana-mcp`, `chipax-mcp`, `zoho-mcp`, `clay-mcp`) con SDK MCP de Anthropic, devolviendo mock data coherente. El `softland-mcp` se posterga.
- **Agente:** Claude Opus 4.x vía Anthropic API con tool_use llamando los 5 MCPs en paralelo.
- **Mock data:** 3 tenants sintéticos (Restaurante Sabor SpA, Constructora Cerros Ltda., Centro Médico Salud y Vida) con 6 meses de histórico coherente, RUTs válidos, nombres chilenos creíbles, 5 inconsistencias plantadas intencionalmente.
- **Tools de acción Zoho:** componer email, solicitar documentos, registrar actividad. Open Gmail compose pre-llenado (no envío real).
- **Reporte mensual:** generación de PDF con datos del cliente + texto Claude + gráficos. Click 1.
- **Calendario fiscal:** mock con próximos deadlines, alertas visuales.
- **Detector de anomalías:** digest matinal mock para el Tenant A.
- **Streaming UI:** progreso visible del agente con tool calls en vivo.
- **Confirmación humana:** ninguna acción se ejecuta sin click explícito.

### Fuera de alcance del MVP demo (postergar)

- Multi-tenancy real con Row-Level Security. Single tenant_id hardcoded.
- Vault real (AWS Secrets Manager). Usar variables de entorno locales.
- Sync workers / cron. UI muestra "sincronizado hace 2h" estático.
- Onboarding wizard de tenants. Seedeados al inicio.
- Compliance UI funcional (DPIA, ARCO operativos).
- Autenticación con Clerk. Hardcoded "Jun analista".
- `softland-mcp`.
- Producción cloud. Demo corre local.
- WhatsApp bot.
- Portal cliente.
- Envío real de emails.
- Dashboard ejecutivo agregado.
- F29 wizard.
- Cross-tenant intelligence.

## 7. Roadmap completo de 12 meses

### Mes 1 — MVP demo (Sprints 1-4)

Construir el MVP demo descrito en sección 6. Entregable: demo en video + repo público + propuesta a WyA.

### Meses 2-3 — Horizonte 1 — Producción interna WyA (Sprints 5-12)

- **Sprint 5:** Multi-tenancy real con RLS. Vault con AWS Secrets Manager. Auth Clerk con 2FA. Cron sync workers reales para los 4 MCPs con sandbox/trial.
- **Sprint 6:** Dashboard ejecutivo agregado para gerencia. Bulk actions.
- **Sprint 7:** Procedimiento ARCO operativo. KPIs por analista. Churn risk básico.
- **Sprint 8:** F29 wizard. DPIA generator. Onboarding del primer cliente real de WyA.
- **Sprint 9:** Compliance review completo. Backup, disaster recovery. Onboarding de 3 clientes más.
- **Sprint 10:** Hardening. Tests E2E. Evals con Promptfoo.
- **Sprint 11-12:** Migración del resto de cartera WyA. Monitoreo intensivo.

Entregable mes 3: WyA operando con 10+ clientes reales en el sistema, compliance-ready.

### Meses 4-6 — Horizonte 2 fase 1 — WyA Pro inicial (Sprints 13-20)

- **Sprint 13-14:** Portal cliente con upload inteligente. OCR para clasificación de documentos.
- **Sprint 15-16:** WhatsApp bot bidireccional (Twilio o WhatsApp Business API). Onboarding de los primeros 3 clientes con WhatsApp.
- **Sprint 17:** Mini-dashboard read-only para clientes finales (white-label WyA).
- **Sprint 18:** Pricing intelligence para WyA. Cross-sell automation.
- **Sprint 19-20:** Voice-to-action. Cobertura automática. Calculadora tributaria conversacional.

Entregable mes 6: WyA puede ofrecer y vender "WyA Pro" a sus clientes. Primer revenue adicional por módulo premium.

### Meses 7-9 — Horizonte 2 fase 2 — Escala WyA (Sprints 21-26)

- **Sprint 21-22:** Cross-tenant intelligence anonimizada (benchmarking).
- **Sprint 23:** Newsletter regulatorio personalizado.
- **Sprint 24:** Self-service de consultas tributarias para clientes finales.
- **Sprint 25-26:** Escalar a 20+ clientes WyA con 5+ contratos WyA Pro.

Entregable mes 9: WyA con cartera ampliada, revenue por WyA Pro de $1-2M CLP/mes.

### Meses 10-12 — Horizonte 3 — SaaS multi-empresa (Sprints 27-36)

- **Sprint 27-30:** Refactor a SaaS multi-empresa (cada consultora es una "organización", no solo cada cliente final). Onboarding self-service para consultoras nuevas.
- **Sprint 31-34:** Billing, planes, suscripciones. Marketing site. Documentación.
- **Sprint 35-36:** Lanzamiento beta privado a 5 consultoras chilenas seleccionadas.

Entregable mes 12: SaaS funcional en beta con 5-10 consultoras chilenas adicionales a WyA usando el producto.

## 8. Arquitectura multi-tenant

Sin cambios respecto a v0.1, ver sección original. Resumen:

- WyA es la organización operadora; cada cliente final de WyA es un tenant.
- DB compartida con Row-Level Security en PostgreSQL.
- Vault con key derivation por tenant.
- Audit log particionado por tenant.
- En Horizonte 3 (SaaS): se agrega un nivel superior "organización" para multi-consultora.

## 9. Catálogo de tools del agente

El agente Claude recibe el siguiente set de tools, ampliado en v0.2 con tools de acción.

### Tools de lectura

Desde los 5 MCPs (ya documentados en sección 11 del v0.1, replicados aquí en resumen):

**clay-mcp:**
- `obtener_movimientos_bancarios(rut, periodo)`
- `obtener_saldos_cuentas(rut)`
- `obtener_dtes(rut, periodo)`
- `obtener_conciliaciones(rut, periodo)`

**talana-mcp:**
- `obtener_empleados(rut_empresa)`
- `obtener_liquidaciones(rut_empresa, periodo)`
- `obtener_asistencia(rut_empresa, desde, hasta)`
- `obtener_licencias_medicas(rut_empresa)` — sensible, audit reforzado
- `obtener_centros_costo(rut_empresa)`

**chipax-mcp:**
- `obtener_flujo_caja(rut_empresa)`
- `obtener_cuentas_por_pagar(rut_empresa)`
- `obtener_cuentas_por_cobrar(rut_empresa)`
- `obtener_movimientos_bancarios(rut_empresa)` — redundante con Clay, decidir fuente de verdad

**zoho-mcp (lectura):**
- `obtener_cliente(rut)`
- `obtener_contactos_cliente(client_id)`
- `obtener_pipeline(rut_empresa)`
- `obtener_actividades(client_id, desde, hasta)`

**baseapi-mcp:**
- `consultar_contribuyente(rut)`
- `obtener_rcv_compras(rut, periodo)`
- `obtener_rcv_ventas(rut, periodo)`
- `obtener_dtes_sii(rut, periodo)`
- `obtener_boletas_honorarios(rut)`
- `consultar_f29(rut, periodo)`
- `consultar_previred_cotizaciones(rut, periodo)` — sensible, requiere credenciales del titular
- `consultar_previred_deudas(rut)` — sensible
- `consultar_tesoreria_deudas(rut)`
- `obtener_indicadores_previsionales(periodo)`

### Tools de acción (NUEVAS en v0.2)

Cada acción requiere confirmación explícita del usuario humano antes de ejecutarse. Claude propone, el analista confirma con click.

**zoho-mcp (acción):**
- `componer_email(client_id, contacto_id, asunto, cuerpo)` — devuelve un draft renderizable + link de Gmail compose pre-llenado.
- `solicitar_documentos(client_id, contacto_id, lista_documentos[])` — variante especializada de componer_email con plantilla.
- `crear_actividad(client_id, tipo, descripcion, fecha)` — registra la interacción en Zoho.
- `agregar_nota(client_id, contenido)` — nota interna del analista.

**dashboard:**
- `marcar_mes_validado(client_id, mes)` — actualiza el estado de cierre del cliente.
- `crear_alerta(client_id, tipo, descripcion, fecha_alerta)` — agenda follow-up.
- `marcar_anomalia_resuelta(anomalia_id)` — quita una anomalía del digest.

**reportes:**
- `generar_reporte_mensual(client_id, mes)` — produce el PDF ejecutivo, ver sección 11.
- `enviar_reporte_a_cliente(client_id, reporte_id, contacto_id)` — envía el reporte vía email.

### Patrón de confirmación humana

Toda tool de acción sigue el patrón:

1. Claude propone la acción con detalle: *"Voy a componer email a Pedro Soto (pedro@restaurantesabor.cl) solicitando la factura folio 4521. ¿Confirmas?"*
2. UI renderiza la propuesta con tres botones: **[Sí, ejecutar]** **[Editar antes]** **[Cancelar]**.
3. Si "Sí": se ejecuta la acción, se registra en audit log con `tenant_id`, `user_id`, `action`, `params`, `timestamp`.
4. Si "Editar": Claude reformula con feedback del usuario.
5. Si "Cancelar": se registra el descarte y no se ejecuta nada.

Ninguna acción se ejecuta sin click humano explícito. Esto es no negociable por dos razones:

- **Legal:** bajo Ley 21.719, las decisiones automatizadas sobre datos personales requieren intervención humana cuando tienen efectos significativos.
- **Producto:** el analista debe sentirse en control, no que el sistema "actúa por su cuenta".

## 10. Formato del reporte mensual ejecutivo (NUEVO en v0.2)

### Propósito

El reporte mensual ejecutivo es el entregable de mayor valor percibido para el cliente final de WyA. Reemplaza al actual "Excel con números crudos" por un documento ejecutivo profesional generado automáticamente por Claude basándose en los datos del mes.

### Audiencia

El **dueño o gerente general** de la empresa cliente, no su contador interno. Lenguaje accesible, no contable técnico. Foco en insights y decisiones, no en detalle de asientos.

### Estructura del reporte (7 páginas máximo)

#### Página 1 — Portada

- Logo WyA + logo del cliente.
- Título: "Informe Ejecutivo Mensual — [Razón Social del Cliente]".
- Periodo: "Mayo 2026".
- Fecha de emisión.
- Analista responsable (foto + nombre + email).
- Una frase de resumen, generada por Claude: *"Mayo fue un mes sólido para Restaurante Sabor: las ventas crecieron 12% vs abril y el flujo de caja se mantuvo positivo en $4,2M. Hay 2 puntos de atención que detallamos a continuación."*

#### Página 2 — Resumen ejecutivo

- 3 párrafos en lenguaje natural (generados por Claude) cubriendo: cómo le fue al cliente, qué destacar, qué atender.
- 4 KPI cards visuales:
  - Ingresos del mes (con variación vs mes anterior).
  - Utilidad neta estimada (con variación).
  - Flujo de caja al cierre (saldo bancario).
  - Próximo deadline crítico (ej: F29 en 7 días).

#### Página 3 — Cumplimiento tributario

- Estado del F29 del periodo (calculado vs pagado vs pendiente).
- Previred: cotizaciones declaradas vs pagadas, alerta si hay diferencia.
- DTEs emitidos vs recibidos en el periodo.
- Deudas SII o Tesorería activas, si las hay.
- Calendario de próximos vencimientos (próximas 6 semanas).

#### Página 4 — Salud financiera

- Saldo bancario al cierre del periodo (multi-cuenta si aplica).
- Gráfico de flujo de caja del mes: ingresos vs egresos diarios.
- Días de cuentas por cobrar (DSO) con benchmark sectorial.
- Días de cuentas por pagar (DPO).
- Razón de liquidez.
- Comentario de Claude: *"Tu DSO subió de 28 a 35 días vs el mes anterior. Esto significa que estás cobrando más lento. Revisa la cartera de [cliente principal] que tiene facturas vencidas."*

#### Página 5 — Operación comercial

- Ventas totales del mes con comparativo mes anterior y año anterior.
- Top 5 clientes del mes con % del total.
- Concentración de cartera (% que representan los top 5 vs el resto).
- Si tiene pipeline en Zoho: oportunidades activas y su valor.
- Comentario de Claude sobre tendencias detectadas.

#### Página 6 — Recursos humanos

- Dotación actual (cantidad de empleados).
- Costo total de remuneraciones del mes.
- Variación vs meses anteriores.
- Anomalías en asistencia (atrasos, faltas).
- Vacaciones y licencias activas.
- Comentario de Claude si hay cambios significativos.

#### Página 7 — Alertas y recomendaciones

- 3-5 puntos accionables identificados por Claude tras analizar todos los datos.
- Cada uno con estructura:
  - **Situación:** qué se detectó.
  - **Impacto:** por qué importa.
  - **Acción sugerida:** qué hacer al respecto.
- Priorizados por urgencia.

#### Cierre

- Próximos hitos del calendario fiscal.
- Firma del analista responsable.
- Datos de contacto + link para agendar 30 min con el analista vía Calendly o similar.
- Disclaimer legal mínimo.

### Diseño visual

- Branded WyA (colores, tipografía, logo).
- Diseño limpio y editorial, no corporativo aburrido.
- Gráficos hechos con Chart.js o similar (no screenshots).
- Tipografía serif para títulos (refuerzo de "documento ejecutivo"), sans para cuerpo.
- Espacio en blanco generoso.
- Máximo 4 colores de marca + neutros.

### Flujo técnico de generación

1. **Trigger:** automático el día 2 del mes siguiente, o manual via botón "Generar reporte" en el dashboard.
2. **Extracción de datos:** agente Claude llama a los MCPs necesarios (Clay, Talana, Chipax, Zoho, BaseAPI) en paralelo.
3. **Procesamiento:** Claude analiza los datos, identifica tendencias, detecta anomalías, prioriza alertas.
4. **Generación de copy:** Claude escribe los párrafos de cada sección en lenguaje natural.
5. **Renderizado:** template HTML se rellena con datos + texto + gráficos.
6. **Conversión a PDF:** Puppeteer renderiza el HTML a PDF de alta calidad.
7. **Distribución:** se envía vía email al contacto principal del cliente (desde Zoho CRM) con el analista responsable en copia, o vía WhatsApp si está configurado.
8. **Archivo:** copia del PDF + metadata se guarda en el sistema para auditoría y consulta histórica.

### Casos de uso adicionales del reporte

- **Reporte ad-hoc:** el analista puede generar un reporte para una fecha específica (ej: cierre trimestral, balance semestral).
- **Reporte sobre tema específico:** Claude genera reportes especializados (ej: "Informe de salud financiera Q1", "Análisis de RRHH del semestre").
- **Reportes comparativos:** mensual vs trimestral, mismo periodo año anterior, etc.

### Métricas de éxito del reporte

- Tasa de apertura del email con el reporte (≥80% objetivo).
- Tiempo promedio que el cliente pasa leyéndolo (medible via tracker en PDF).
- Cantidad de reuniones agendadas tras recibirlo.
- Reducción en consultas básicas al analista (cliente encuentra la respuesta en el reporte).
- Satisfacción del cliente final (NPS).

## 11. Calendario fiscal chileno (NUEVO en v0.2)

### Eventos automáticos

| Evento | Frecuencia | Fecha típica | Aplica a |
|---|---|---|---|
| F29 (IVA + PPM) | Mensual | Día 12 hábil del mes siguiente | Todos los contribuyentes con actividad |
| Previred | Mensual | Día 13 del mes siguiente | Empresas con trabajadores |
| Pago AFP/Salud (cotizaciones) | Mensual | Día 10 del mes siguiente | Empresas con trabajadores |
| Boletas de Honorarios (retenciones) | Mensual | Día 12 | Empresas que reciben boletas |
| F22 (Renta anual) | Anual | Abril | Todos los contribuyentes |
| Balance tributario | Anual | Abril (con F22) | Empresas |
| Declaración de operaciones | Marzo | Marzo | Empresas con operaciones específicas |
| F50 (Cambios SII) | Eventual | Variable | Cuando hay cambios |
| Vencimiento patentes municipales | Semestral | Junio y enero | Empresas con patente |

### Reglas de alertas

- **30 días antes:** notificación visual en dashboard.
- **15 días antes:** email automático al analista.
- **7 días antes:** alerta urgente, push notification, WhatsApp si activo.
- **3 días antes:** alerta crítica + sugerencia automática de acciones (pre-cierre).
- **1 día antes:** alerta máxima + lista de documentos faltantes específica.
- **Día del deadline:** monitoreo continuo + alerta al gerente si aún no se completa.
- **Día siguiente si se incumplió:** alerta de incumplimiento con cálculo de multa estimada.

### Mantenimiento del calendario

- Reglas codificadas en módulo aparte (`fiscal-calendar.ts`) que se actualiza cuando cambia la ley.
- Para casos excepcionales (cambios SII, feriados), el sistema permite ajustes manuales por el admin.
- Newsletter regulatorio (capacidad H3) puede informar a clientes finales sobre cambios.

## 12. Detector de anomalías (NUEVO en v0.2)

### Funcionamiento

Job nocturno que para cada cliente:

1. Consulta los 5 MCPs (lectura).
2. Aplica un set de heurísticas + agente Claude para detectar inconsistencias.
3. Prioriza por: severidad financiera × proximidad de deadline × historial del cliente.
4. Genera digest matinal personalizado por analista.

### Catálogo de anomalías detectables

**Tributarias:**
- RCV del SII vs facturas en Clay: diferencias.
- Cotizaciones Previred vs liquidaciones Talana: diferencias.
- Documentos del SII que faltan en sistema interno.
- F29 estimado vs declarado vs pagado.

**Financieras:**
- Movimientos bancarios sin conciliar de alto monto.
- Saldo bancario cae bajo umbral mínimo del cliente.
- DSO se duplica vs mes anterior.
- Una factura por cobrar pasa de 90 días.

**Operacionales:**
- Inventario negativo en Softland (cuando esté integrado).
- Stock crítico de un producto principal.
- Empleado con asistencia anómala (>3 atrasos en el mes).
- Licencia médica que no se ha gestionado.

**Comerciales (CRM):**
- Cliente principal sin actividad por >60 días.
- Oportunidad estancada por >30 días en una misma etapa.
- Quejas registradas sin resolución.

### Priorización

Score = severidad_financiera × (1 / días_a_deadline) × historial_recurrencia

Anomalías ordenadas por score descendente. Las top 3 son "críticas", siguientes 7 son "medias", resto "menores".

### Digest matinal

Email al analista a las 8:00 AM con:
- Título: "Tu mañana en WyA — 3 críticas, 7 medias, 12 menores"
- 3 críticas con detalle (cliente, situación, acción sugerida, link directo al cliente en dashboard).
- Resumen de las medias.
- Conteo de menores con link al backlog.

## 13. WhatsApp bot (Horizonte 2, NUEVO en v0.2)

### Funcionalidad MVP

- Cliente envía mensaje al WhatsApp Business de WyA.
- Bot responde primero con Claude para clasificar la intención.
- Si es subir documento: cliente manda foto, bot OCR + clasifica + sube al sistema.
- Si es consulta: bot responde con Claude usando MCPs del cliente.
- Si es complejo: bot deriva al analista humano y le notifica.

### Casos de uso clave

- Cliente sube boleta de proveedor por foto.
- Cliente pregunta "¿cuándo vence mi F29?".
- Bot avisa "faltan 3 documentos para tu F29 de este mes" 7 días antes.
- Bot avisa "tu cotización Previred está al día" cuando se confirma pago.
- Cliente pregunta "¿cuánto vendí este mes?".

### Stack técnico

- WhatsApp Business API (vía Twilio o directo).
- Webhook entrante → Claude clasifica intención → ejecuta tool correspondiente.
- Conversación persistida en DB asociada al cliente.
- Analista ve la conversación en su dashboard.

## 14. Portal cliente (Horizonte 2, NUEVO en v0.2)

### Funcionalidad

Página web (subdominio cliente.wya.cl) donde el cliente final puede:

- Loguearse con email + clave.
- Ver checklist de documentos del mes en curso.
- Subir documentos (foto, PDF, Excel) por drag & drop.
- Ver historial de meses anteriores.
- Ver su mini-dashboard (lectura, simplificado).
- Chatear con Claude sobre consultas básicas.

### Diseño

- Mobile-first (la mayoría de PYMEs operan desde el celular).
- Idioma natural, no jerga contable.
- Onboarding guiado para clientes nuevos.

## 15. F29 wizard (Horizonte 1, NUEVO en v0.2)

### Funcionalidad

Wizard que recorre la declaración F29 sección por sección:

- Cada campo pre-llenado desde los datos integrados (Clay, SII, Talana).
- Claude explica cada línea: *"IVA débito calculado en $X según facturas folios Y. ¿Confirmas?"*.
- Validación cruzada en tiempo real (contra RCV SII oficial).
- Detección de inconsistencias antes de submit.
- Generación del archivo formato SII listo para subir.
- Opción de subir directamente vía API si el cliente lo autorizó.

### Por qué importa

F29 es la transacción más crítica y de mayor riesgo de error. Automatizar esto le quita 4 horas/cliente al analista y elimina la posibilidad de multa por error humano.

## 16. Cross-tenant intelligence (Horizonte 2, NUEVO en v0.2)

### Funcionalidad

Análisis comparativo anonimizado entre tenants del mismo segmento:

- Cliente del rubro "Restaurantes" compara vs promedio de restaurantes en el sistema.
- *"Tu margen está 4 puntos sobre el promedio de tu segmento. Tu rotación de personal está 30% por debajo, lo que indica buena cultura."*
- Insights generados por Claude basándose en datos agregados.
- Privacidad: ningún dato individual de otro cliente es visible.

### Consideraciones de privacidad

- **Requiere consentimiento explícito** en el contrato del cliente para que sus datos contribuyan al benchmark agregado (anonimizado).
- Tamaño mínimo del segmento (≥10 tenants) para garantizar anonimización.
- DPIA específica para este tratamiento.
- Auditable por el cliente final (puede ver qué datos suyos están en el agregado).

## 17. Modelo de negocio (NUEVO en v0.2)

### Camino 1 — Uso interno de WyA

WyA paga internamente por desarrollo y operación del sistema. ROI:
- Reducción del 40% en tiempo por cliente → más clientes con mismo equipo.
- Reducción del 60% en errores → menos multas y reputación.
- Diferenciación tecnológica → captación de clientes nuevos.

Costo inicial: $40-60M CLP (12 meses de desarrollo).
Beneficio: capacidad de duplicar cartera sin duplicar headcount, $20-40M CLP/año adicional desde año 2.

### Camino 2 — WyA Pro (módulo premium para clientes finales)

WyA vende a sus propios clientes finales un módulo premium que incluye:
- Portal cliente con upload.
- WhatsApp bot.
- Reporte mensual ejecutivo en formato premium.
- Mini-dashboard.

Pricing sugerido: $30-60K CLP/mes adicional por cliente.

Con 50 clientes WyA × 30% adoptando WyA Pro × $45K CLP promedio = **$675K CLP/mes adicional** = $8M CLP/año en revenue puramente incremental.

### Camino 3 — SaaS multi-empresa (vender a otras consultoras)

Producto vendible a las ~500 consultoras contables chilenas. Pricing por suscripción mensual escalable:
- Plan básico (1-10 clientes): $200K CLP/mes.
- Plan medio (11-50 clientes): $400K CLP/mes.
- Plan avanzado (50+ clientes): $800K CLP/mes.
- WyA Pro como add-on: $20K CLP/mes por cliente final habilitado.

Con 20 consultoras adoptando en plan medio: $8M CLP/mes = $96M CLP/año.

### Camino 4 — Spin-off

Si el SaaS escala, el sistema se separa de WyA como entidad propia. WyA mantiene equity o royalty. Jun queda como CEO/CTO de la nueva entidad.

## 18. Requerimientos no funcionales

Sin cambios significativos respecto a v0.1. Resumen:

- **Seguridad:** AES-256, TLS 1.2+, vault con KMS, rotación de keys, 2FA, rate limiting.
- **Compliance Ley 21.719:** RAT, audit log, ARCO operativo, DPIA, notificación de brechas en 72h, plantillas de consentimiento, cláusulas de encargo.
- **Rendimiento:** vista cartera <2s, vista 360° <3s, query Claude simple <5s, query compleja <30s.
- **Confiabilidad:** uptime 99%, backup diario, DR documentado, circuit breaker para APIs externas.
- **Observabilidad:** logs JSON estructurados, métricas LLM por tenant, alertas Slack, dashboard interno.

## 19. Stack técnico actualizado

| Capa | Tecnología |
|---|---|
| Frontend | Next.js 15 + React + Tailwind + shadcn/ui + Tanstack Query + Framer Motion |
| Auth | Clerk (con 2FA) |
| Backend | Node.js + TypeScript + Fastify (o NestJS) |
| MCPs | TypeScript + `@modelcontextprotocol/sdk` |
| LLM | Claude Opus 4.x via Anthropic API + Vercel AI SDK |
| DB | PostgreSQL 16 con RLS |
| Cache | Redis |
| Vault | AWS Secrets Manager (o HashiCorp Vault) |
| Job queue | BullMQ (Redis-based) |
| Hosting frontend | Vercel |
| Hosting backend + MCPs + workers | Railway o Fly.io |
| WhatsApp | Twilio o WhatsApp Business API directa |
| PDF generation | Puppeteer (Chromium headless) |
| Charts | Chart.js (server-side render para PDFs, client-side en dashboard) |
| Email | Resend o SMTP via SES |
| Observabilidad LLM | Langfuse o Helicone |
| Observabilidad app | Sentry |
| Evals | Promptfoo o Braintrust |
| OCR | Anthropic Claude vision o Google Document AI |

## 20. Riesgos y mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| BaseAPI cambia pricing o se cae | Media | Alto | Diseño abstracto para cambiar proveedor sin reescribir lógica |
| Cliente WyA no firma consentimiento | Media | Alto | Plantilla legal lista; pilot con clientes pequeños |
| Softland on-premise sin API | Alta | Medio | Empezar sin Softland; plan B: import CSV |
| Costo LLM se dispara | Media | Medio | Caching, Sonnet 4.x para tareas simples |
| Ley 21.719 cambia detalles | Baja | Medio | Diseño modular para ajustar políticas |
| Burnout (Jun part-time) | Alta | Alto | Roadmap conservador, fines de semana solamente |
| Twilio/WhatsApp cambian políticas | Media | Medio | Abstracción del cliente WhatsApp |
| Cliente final rechaza WyA Pro | Media | Medio | Pilot con 3 clientes amistosos antes de venderlo |
| Consultoras competencia copian el modelo | Alta | Bajo | Velocidad de iteración + relación con clientes |
| Cross-tenant intelligence se ve invasiva | Baja | Alto | Opt-in explícito, anonimización rigurosa, auditable |

## 21. Decisiones pendientes

- **Modelo legal de Jun:** ¿empleado/contractor de WyA o servicio externo desde entidad propia? **Recomendación: servicio externo a través de boleta de honorarios o sociedad, para preservar IP**.
- **Quién paga las APIs:** ¿WyA centraliza o cada cliente final paga sus suscripciones?
- **Responsable del Tratamiento Ley 21.719:** ¿WyA, el cliente final, o ambos solidariamente?
- **Pricing exacto de WyA Pro:** validar con 3 clientes amistosos antes de lanzar.
- **Estrategia para clientes con ERPs no-Softland:** Defontana, Bsale, Manager, otros.
- **¿Spin-off como SaaS?:** decisión a tomar en mes 9-10, según tracción.
- **Branding:** ¿se llama "WyA Operations" internamente, "WyA Pro" para clientes, otro nombre para el SaaS?

## 22. Métricas de tracking durante desarrollo

- Velocidad: % de roadmap completado vs planeado por sprint.
- Calidad: cobertura de tests, bugs encontrados post-sprint.
- Costo LLM mensual por tenant.
- Tiempo de respuesta promedio por tipo de query.
- Tasa de respuestas marcadas útiles vs no útiles (thumbs up/down).
- Tiempo a primera respuesta del cliente final tras solicitud.
- Tasa de apertura del reporte mensual.

## 23. Anexos

### A. Glosario

- **MCP:** Model Context Protocol.
- **Tenant:** cliente final de WyA en este sistema. En H3 (SaaS): también las consultoras son "tenants" en un nivel superior.
- **WyA Pro:** módulo premium vendido por WyA a sus clientes finales.
- **RLS:** Row-Level Security.
- **DPIA:** Data Protection Impact Assessment.
- **APDP:** Agencia de Protección de Datos Personales.
- **DTE:** Documento Tributario Electrónico.
- **RCV:** Registro de Compras y Ventas.
- **ARCO:** Acceso, Rectificación, Cancelación, Oposición.
- **DSO:** Days Sales Outstanding.
- **DPO:** Days Payable Outstanding (también Data Protection Officer según contexto).

### B. Referencias

- Ley 21.719 — Protección de Datos Personales Chile.
- Spec MCP — modelcontextprotocol.io.
- Docs Talana — developers.talana.com.
- Docs Clay — api.clay.cl/docs.
- BaseAPI — baseapi.cl/docs.
- Zoho CRM API — zoho.com/crm/developer/docs/api/v8.
- Anthropic API — docs.claude.com.
- WhatsApp Business API — developers.facebook.com/docs/whatsapp.
