# DESIGN-SYSTEM.md

**Proyecto:** WyA Unified Operations Platform
**Versión:** 1.0
**Acompaña a:** PRD v0.2 y ARCHITECTURE.md

---

## 1. Principios de diseño

Inspirado en los dashboards de referencia 2026: **Linear** (calma), **Stripe** (claridad), **Vercel** (precisión técnica), **Notion** (modularidad), **Mercury** (confianza financiera).

### Restraint over density

Las consultoras contables sufren de Excel-trauma: pantallas saturadas de números que ocultan lo importante. La regla aquí es la opuesta. Mostrar **menos** elementos, **mejor** jerarquizados. Si una pantalla tiene más de 4-5 elementos compitiendo por atención, hay que recortar.

### Progressive disclosure

Mostrar lo esencial primero. Lo detallado vive un click más abajo. Aplica a tablas, gráficos, métricas, chat responses. Inspirado en cómo Linear oculta el detalle de issues hasta que clickeas.

### Color encodes meaning, never decoration

Verde, amarillo, rojo solo para estados (semáforos, alertas, validación). Azul para acciones primarias. Gris para el 80% del UI. **No** se usa el color para "darle vida" a un dashboard. La vida la dan los datos y los espacios bien diseñados.

### Action above the fold

Cada pantalla tiene una acción primaria visible sin scroll. En cartera: ver cliente urgente. En 360°: pre-cierre o pregunta al chat. En reporte: enviarlo. Sin ambigüedad sobre qué hacer ahora.

### AI is transparent and reversible

Cuando Claude hace algo, el usuario ve qué hizo, por qué, y con qué confianza. Cuando Claude propone una acción, el usuario decide. Cuando algo se ejecuta, queda en audit log accesible. Sin magia opaca.

### Calm by default, intense when needed

UI quieta en condiciones normales. Animaciones suaves, transiciones de 150-200ms, sin elementos en movimiento permanente. Cuando hay urgencia (deadline en 24h, anomalía crítica), el sistema lo marca con intensidad acotada: un punto rojo, un toast, un highlight. No invade.

## 2. Tipografía

### Familias

| Uso | Familia | Razón |
|---|---|---|
| Default UI | **Inter** | Legible, neutral, técnica |
| Números financieros y monedas | **Inter Tabular** (tabular-nums) | Alineación perfecta de cifras en tablas |
| Reportes ejecutivos (PDFs) | **Fraunces** (serif) para títulos + Inter para cuerpo | Tono editorial premium |
| Código y RUTs | **JetBrains Mono** | Distingue 0/O, 1/l, ñ/n |

### Escalas

```
Display    32px  / line-height 1.2  / weight 600  (solo portadas de reportes)
Title      24px  / line-height 1.3  / weight 600  (encabezados de página)
Heading    18px  / line-height 1.4  / weight 600  (secciones)
Subhead    16px  / line-height 1.5  / weight 500  (subsecciones, KPI labels)
Body       14px  / line-height 1.6  / weight 400  (texto principal)
Small      13px  / line-height 1.5  / weight 400  (descripciones, hints)
Micro      11px  / line-height 1.4  / weight 500  (badges, tags, timestamps)
```

Los tamaños son los mismos en light y dark. Los pesos se ajustan ligeramente en dark mode (font-weight 500 en lugar de 600) para compensar el ticker stroke en oscuro.

## 3. Sistema de color

Inspirado en los tokens de Linear y la paleta de Stripe.

### Neutros (80% del UI)

```
gray-0    #FFFFFF   bg-primary (light)
gray-50   #FAFAFA   bg-secondary
gray-100  #F4F4F5   bg-tertiary / hover states
gray-200  #E4E4E7   borders default
gray-300  #D4D4D8   borders prominent
gray-400  #A1A1AA   text-tertiary (placeholders, hints)
gray-500  #71717A   text-secondary (subtitles)
gray-700  #3F3F46   text-primary (light mode)
gray-900  #18181B   text-emphasis
gray-950  #09090B   bg-primary (dark)
```

### Dark mode (mismo sistema invertido)

```
bg-primary    gray-950
bg-secondary  gray-900
bg-tertiary   gray-800
text-primary  gray-100
text-secondary gray-400
borders       gray-800
```

### Status colors (uso restringido)

Solo para semáforos, validaciones, alertas. No para decoración.

```
success-50   #ECFDF5   (bg sutil)
success-500  #10B981   (acento)
success-700  #047857   (texto sobre bg sutil)

warning-50   #FFFBEB
warning-500  #F59E0B
warning-700  #B45309

danger-50    #FEF2F2
danger-500   #EF4444
danger-700   #B91C1C

info-50      #EFF6FF
info-500     #3B82F6
info-700     #1D4ED8
```

### Accent (acciones primarias)

Un solo color principal para acciones primarias. Decisión: **azul Vercel** (#0070F3) en light, ajustado a (#3B82F6) en dark para mantener contraste. Aplica a botones primarios, enlaces, indicadores activos.

### Aplicación

- **80%** del UI: grises neutros.
- **15%** del UI: azul de acción + texto.
- **5%** del UI: status colors cuando algo lo requiere.

Si una pantalla tiene 4 colores compitiendo, está mal balanceada. Recortar.

## 4. Espaciado

Sistema de 4 puntos (4px). Todas las medidas son múltiplos.

```
spacing-1   4px    (border-radius pequeño, gaps mínimos)
spacing-2   8px    (separación dentro de componentes)
spacing-3   12px   (padding interno de inputs, badges)
spacing-4   16px   (gap default entre elementos)
spacing-6   24px   (separación entre secciones pequeñas)
spacing-8   32px   (padding de cards)
spacing-12  48px   (separación entre secciones grandes)
spacing-16  64px   (margen superior de páginas)
```

### Border radius

```
radius-sm   4px    (badges, tags)
radius-md   6px    (botones, inputs)
radius-lg   8px    (cards)
radius-xl   12px   (modals, popovers)
radius-full 9999px (avatares, pills)
```

### Shadows

Mínimas, casi imperceptibles. Stripe/Linear evitan sombras dramáticas.

```
shadow-sm   0 1px 2px rgba(0,0,0,0.04)
shadow-md   0 2px 4px rgba(0,0,0,0.06)
shadow-lg   0 4px 12px rgba(0,0,0,0.08)   (solo dropdowns, modals)
```

En dark mode: shadows con `rgba(0,0,0,0.4)` para que se vean.

## 5. Iconografía

Sistema único: **Lucide Icons** (mismos íconos que shadcn/ui).

- **Stroke width:** 1.5px (más fino que el default 2px, da look refinado).
- **Tamaño default:** 16px para inline, 20px para botones, 24px para encabezados.
- **Color:** hereda del padre (currentColor).
- **No emojis** en UI principal (solo permitidos en chat de Claude si Claude los usa orgánicamente).

## 6. Componentes core

Base sobre **shadcn/ui** + extensiones específicas. shadcn da composición + control + zero dependencias.

### Componentes from-scratch que construir

| Componente | Variantes | Estados |
|---|---|---|
| `<Button>` | primary, secondary, ghost, destructive | default, hover, active, loading, disabled |
| `<Input>` | text, number, currency-CLP, RUT | default, focus, error, success |
| `<Card>` | default, elevated, interactive | default, hover, selected |
| `<Badge>` | success, warning, danger, info, neutral | default, with-icon, count |
| `<Avatar>` | xs, sm, md, lg | with-fallback, with-image, with-status |
| `<Table>` | default, dense, with-actions | sortable, filterable, paginated |
| `<KPICard>` | default, with-trend, with-sparkline | positive-trend, negative-trend, neutral |
| `<TenantBadge>` | con semáforo integrado | green, yellow, red |
| `<StatusDot>` | sutil indicador de estado | live, syncing, error, idle |
| `<ToolCall>` | display de llamada del agente | pending, running, success, failed |
| `<ActionConfirm>` | propuesta de acción del agente | propuesta, confirmada, cancelada |
| `<AlertBanner>` | alertas inline | info, warning, danger |
| `<ChatBubble>` | mensajes del chat | user, assistant, system, tool |
| `<SkeletonLoader>` | estados de carga | text, card, table, chart |

### Convenciones de componentes

- **Props explícitas, no `className` permisivo.** Variants definidas en `cva()`.
- **Forward refs siempre** para integración con form libraries.
- **Default `id` único** para accesibilidad.
- **Test de a11y obligatorio** con Axe en CI.

## 7. Layouts

### Layout principal del dashboard

```
┌─────────────────────────────────────────────────────────────────┐
│ Topbar  (56px alto)                                              │
│ ┌─────┐ Cartera de clientes / 360° / Settings    [search] [Jun] │
│ │Logo │                                                          │
│ └─────┘                                                          │
├──────────┬──────────────────────────────────────┬───────────────┤
│ Sidebar  │ Main content area                     │ Chat sidebar  │
│ (240px)  │ (fluido)                              │ (380px)       │
│          │                                       │ collapsible   │
│ Cartera  │ [content específico de cada vista]    │               │
│ Reportes │                                       │ Chat con      │
│ Alertas  │                                       │ Claude        │
│ Calend.  │                                       │ persistente   │
│ Settings │                                       │               │
│ ─────    │                                       │               │
│ DPO panel│                                       │               │
│ (si rol) │                                       │               │
└──────────┴──────────────────────────────────────┴───────────────┘
```

### Variantes responsive

- **Desktop (>1280px):** layout completo con chat sidebar.
- **Laptop (1024-1280px):** chat sidebar colapsa por default, expandible.
- **Tablet (768-1024px):** sidebar izquierdo se vuelve drawer.
- **Mobile (<768px):** vista read-only; sidebar y chat son drawers. No es la experiencia principal pero permite consulta rápida.

### Layout del reporte ejecutivo (PDF)

Diferente del dashboard: layout editorial, 7 páginas, márgenes generosos, tipografía serif para títulos.

## 8. Pantallas detalladas

### 8.1 Cartera de clientes

**Propósito:** vista de inicio del analista. Permite identificar urgencias en 5 segundos.

**Elementos:**

- **Header con métricas globales:** 4 KPI cards horizontales en la parte superior.
  - Total clientes (12).
  - Clientes con alertas críticas (2, rojo).
  - Próximo deadline (F29 mayo, en 3 días).
  - Reportes mensuales enviados este mes (7/12).

- **Filtros / búsqueda:** barra horizontal con:
  - Filtros por estado (todos, críticos, al día).
  - Búsqueda por nombre / RUT.
  - Toggle de vista (grid de cards / tabla densa).

- **Lista de clientes:** vista por defecto en cards.
  - Cada card 280px ancho × 180px alto.
  - Contiene: razón social, RUT, rubro, 4 indicadores (semáforos) en fila inferior.
  - Hover: leve elevación.
  - Click: navega a vista 360°.

- **Acción primaria:** botón flotante "Agregar cliente" abajo derecha.

**Lo que NO va:** gráficos agregados (van en el dashboard ejecutivo de gerencia, no aquí), tablas largas con números, decoraciones.

### 8.2 Vista 360° del cliente

**Propósito:** entender el estado del cliente en 30 segundos + actuar.

**Layout específico:**

```
┌──────────────────────────────────────────────────────────┐
│ ← Cartera   Restaurante Sabor SpA  77.111.111-1  [Pre-cierre mayo] │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  4 KPI cards (ingresos, utilidad, flujo, próx. deadline) │
│                                                          │
├──────────────────────────────────────────────────────────┤
│ [Conta] [RRHH] [Finanzas] [Comercial] [Tributario]      │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  Tab activo:  contenido específico                       │
│                                                          │
│  - Gráficos relevantes al tab                            │
│  - Tablas de transacciones recientes (5-10 filas)        │
│  - Botón "Ver todo" expande a vista completa             │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

**Detalle de cada tab:**

- **Conta:** balance del mes, asientos recientes, libro mayor link.
- **RRHH:** dotación actual, liquidaciones pendientes, asistencia, alertas RRHH.
- **Finanzas:** flujo de caja con gráfico, cuentas por pagar/cobrar top 5.
- **Comercial:** pipeline activo, top 5 clientes del mes, actividades recientes.
- **Tributario:** estado F29, RCV vs registros internos, próximos vencimientos.

**Chat siempre visible a la derecha.** El contexto del chat sabe que está en Tenant A, en el tab "RRHH". Si el usuario pregunta *"¿algún empleado con problemas?"*, Claude entiende que pregunta por Tenant A.

### 8.3 Pre-cierre estructurado (modal full screen)

**Propósito:** ejecutar el flujo killer de validación cruzada del mes.

**Etapas visuales:**

1. **Iniciando** (1s): "Iniciando pre-cierre de mayo 2026 para Restaurante Sabor SpA..."
2. **Orquestando** (15-25s): lista de checks que se van completando uno por uno, cada uno con su ícono de spinner → check/warning.
3. **Reporte final** (siempre visible): 3 secciones plegables:
   - ✅ Validaciones OK (12 items, plegado por defecto).
   - ⚠️ Advertencias (1-3 items, expandido).
   - ❌ Acciones críticas (1-3 items, expandido, cada uno con botón de acción inline).

**UI patterns clave:**

- **Streaming visible:** cada tool call de Claude se renderiza mientras pasa, con un componente `<ToolCall>` que muestra el nombre amigable + estado + duración. Aprendido de Vercel AI SDK y demos de Linear.
- **Confidence indicators:** *"⚠️ Probable inconsistencia (confianza 87%)"*. Inspirado en buenos productos AI 2026.
- **Source links:** cada hallazgo enlaza al dato fuente (factura folio X, RUT Y).

### 8.4 Chat sidebar (persistente)

**Propósito:** conversar con los datos del cliente activo.

**Layout (380px ancho):**

```
┌──────────────────────┐
│ Chat                 │
│ Restaurante Sabor SpA│
│ ──────────────       │
│                      │
│ [Conversación]       │
│  user msg            │
│  assistant msg       │
│  tool calls visibles │
│  ...                 │
│                      │
│ ──────────────       │
│ [Quick prompts]      │
│ - Salud financiera   │
│ - Inconsistencias    │
│ - Brief ejecutivo    │
│                      │
│ ──────────────       │
│ [Input box]          │
│ "Escribe...     [↑] "│
└──────────────────────┘
```

**Comportamiento:**

- **Streaming de respuestas:** texto aparece palabra por palabra (cosmético, refuerza sensación de inteligencia).
- **Tool calls visibles:** mientras Claude orquesta, se ve un `<ToolCall>` componente con: nombre amigable del tool, estado, duración. Cuando termina, se colapsa pero queda accesible.
- **Citations inline:** cada dato citado tiene un link al source (factura X, empleado Y).
- **Sugerencias de acción:** Claude propone botones inline al final de su respuesta. Click → patrón de confirmación.
- **Persistencia de historial:** las últimas 20 conversaciones por tenant están accesibles. No se mezclan entre tenants.

### 8.5 Reporte mensual — preview

**Propósito:** previsualizar el PDF antes de enviarlo al cliente.

**Layout:** split vertical.

- **Izquierda (60%):** preview del PDF página por página.
- **Derecha (40%):** panel de control:
  - Cliente destinatario (lectura).
  - Contacto principal: Pedro Soto (pedro@restaurantesabor.cl) [Cambiar].
  - Asunto del email (editable).
  - Mensaje del email (editable, generado por Claude).
  - Botones: [Descargar PDF] [Enviar al cliente] [Editar reporte].

**Acción de edición:** click en cualquier sección del preview abre un edit mode (estilo Notion) donde el analista puede ajustar texto antes de enviar.

### 8.6 Settings y audit log (rol DPO)

**Propósito:** acceso restringido al DPO/admin para revisar accesos.

- Buscador del audit log por: tenant, usuario, acción, rango temporal.
- Tabla con: timestamp, user, tenant, acción, recurso, resultado.
- Exportable a CSV.
- Vista de solicitudes ARCO en progreso.
- Métricas de compliance: % tenants con consentimiento, % con DPIA aprobada, brechas activas.

## 9. Estados y feedback

### Estados de carga

- **Skeleton loaders** durante data fetching (sin spinners pop-up).
- **Streaming de respuestas** del chat (no spinner, texto aparece).
- **Optimistic updates** cuando se confirma una acción (UI cambia antes de confirmación del server).

### Estados vacíos

- **Empty states con propósito:** ilustración mínima + texto explicativo + CTA cuando aplique.
  - *"Aún no hay clientes asignados a tu cartera. [Solicitar asignación al líder]"*
  - *"No hay anomalías detectadas hoy. Buen trabajo."*

### Estados de error

- **Errores recuperables:** banner con botón "Reintentar".
- **Errores de red:** indicador discreto en topbar + auto-retry exponencial.
- **Errores fatales:** página dedicada con instrucciones de contacto.

### Confirmaciones

- **Acciones reversibles:** toast simple ("Email enviado [Deshacer]").
- **Acciones irreversibles:** modal con confirmación explícita.

## 10. Microinteracciones

Cuándo hay animación y cuándo no.

### Sí:

- **Streaming de chat** (esencial, lo hace sentir vivo).
- **Spinners de tool calls** (esencial, comunica progreso).
- **Hover states** (sutil, 100ms fade).
- **Toast notifications** (suaves, entran desde abajo).
- **Modal transitions** (200ms fade + scale).
- **Sidebar collapse** (200ms ease-out).

### No:

- **Animaciones decorativas** en cards o KPIs (distraen).
- **Carruseles automáticos** (jamás).
- **Confetti, fireworks, etc.** (inapropiado para producto financiero).
- **Loading bars infinitos** que parpadean (genera ansiedad).
- **Sonidos** de ningún tipo.

### Curvas de animación

- **Default:** `cubic-bezier(0.4, 0, 0.2, 1)` (Material Design standard).
- **Entrada:** `cubic-bezier(0, 0, 0.2, 1)`.
- **Salida:** `cubic-bezier(0.4, 0, 1, 1)`.
- **Duraciones:** 150ms para micro, 200ms para componentes, 300ms para transiciones de página.

## 11. Accesibilidad

- **Cumplimiento WCAG 2.2 AA** mínimo, AAA donde sea razonable.
- **Contrastes:** texto principal mínimo 4.5:1 (text-primary sobre bg-primary), texto secundario mínimo 3:1.
- **Keyboard navigation** completa, incluyendo todos los flujos de chat y acciones.
- **Focus visible** explícito en todos los componentes interactivos.
- **Screen reader support:** labels descriptivos, roles ARIA correctos, anuncios para cambios dinámicos.
- **Reduced motion:** respetar `prefers-reduced-motion`. Animaciones se eliminan o reducen.
- **Color blind safe:** los semáforos rojo/amarillo/verde siempre acompañados de iconos (✓, ⚠, ✗), nunca solo color.
- **Testing:** Axe automatizado en CI + manual con NVDA / VoiceOver en flujos críticos.

## 12. Dark mode

No es opcional, es first-class. La mayoría de analistas trabajan en horarios mixtos y la fatiga visual importa.

### Estrategia

- **Detección automática:** `prefers-color-scheme` + preferencia guardada del usuario.
- **Toggle accesible:** en topbar derecha, junto al avatar.
- **Smooth transition:** 200ms transición de tema.
- **Componentes diseñados para ambos:** no es solo invertir colores; cada componente tiene sus propios tokens.

### Patterns específicos de dark mode

- **Reducir saturación de colores** en dark (los colores brillantes "queman" en oscuro).
- **Borders más visibles** (gray-800 vs gray-200 en light).
- **Aumentar peso de texto ligeramente** (compensa stroke ticker en negro).

## 13. Responsive

| Breakpoint | Tamaño | Comportamiento |
|---|---|---|
| `mobile` | < 640px | Vista simplificada read-only; chat y sidebar son drawers |
| `tablet` | 640-1024px | Sidebar izquierda colapsa, chat colapsable |
| `laptop` | 1024-1280px | Layout completo, chat colapsable |
| `desktop` | > 1280px | Layout completo, chat por default abierto |
| `wide` | > 1536px | Chat sidebar más ancho (440px), KPI cards más generosas |

**Política mobile:** el dashboard NO se diseña para mobile-first uso. Es una herramienta de productividad para escritorio. Mobile es para consulta puntual: ver alertas, revisar un cliente rápido, responder un chat. No para ejecutar pre-cierre o generar reportes.

## 14. Tone of voice

El texto del UI tiene voz consistente.

### Pautas

- **Directo, no corporativo.** *"Faltan 3 documentos"* no *"Detectamos que su cliente requiere atención"*.
- **Activa, no pasiva.** *"Envía solicitud"* no *"La solicitud puede ser enviada"*.
- **Profesional, no fría.** *"Tu cliente está en regla"* no *"El estado del contribuyente es satisfactorio"*.
- **Honesta sobre limitaciones.** *"Datos sincronizados hace 2h"* visible siempre.

### Mensajes del agente Claude

- Conciso por defecto. Si la pregunta es simple, respuesta corta.
- Si propone acción, lo dice con claridad: *"¿Quieres que envíe esto?"* con botones.
- Si tiene baja confianza, lo dice: *"No estoy seguro, pero parece que..."*.
- Cita fuentes cuando sea relevante: *"según el RCV del SII, abril..."*.

## 15. Branding

WyA mantiene su identidad pero el producto tiene personalidad propia.

### Componentes del branding

- **Logo:** dual lockup — logo WyA + nombre del producto si aplica.
- **Color de marca:** azul Vercel #0070F3 como accent del producto.
- **Fotos/imágenes:** ninguna en producto. Solo en marketing site.
- **Tono:** profesional pero cercano, técnico pero claro.

### White-label (para Sprint 17, módulo cliente final)

- Logo del cliente reemplaza el logo de WyA.
- Color de marca configurable por tenant.
- Footer mantiene crédito "Potenciado por WyA".

## 16. Sistema de tokens (CSS variables)

Todo lo anterior se cristaliza en CSS custom properties para uso programático.

```css
:root {
  /* Colors */
  --color-bg-primary: #FFFFFF;
  --color-bg-secondary: #FAFAFA;
  --color-bg-tertiary: #F4F4F5;
  --color-text-primary: #18181B;
  --color-text-secondary: #71717A;
  --color-text-tertiary: #A1A1AA;
  --color-border-default: #E4E4E7;
  --color-border-prominent: #D4D4D8;

  --color-accent: #0070F3;
  --color-accent-hover: #0061D5;

  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-danger: #EF4444;
  --color-info: #3B82F6;

  /* Typography */
  --font-sans: "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  --font-serif: "Fraunces", serif;

  /* Spacing */
  --space-1: 4px; --space-2: 8px; --space-3: 12px;
  --space-4: 16px; --space-6: 24px; --space-8: 32px;
  --space-12: 48px; --space-16: 64px;

  /* Radii */
  --radius-sm: 4px; --radius-md: 6px; --radius-lg: 8px; --radius-xl: 12px;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.04);
  --shadow-md: 0 2px 4px rgba(0,0,0,0.06);
  --shadow-lg: 0 4px 12px rgba(0,0,0,0.08);

  /* Motion */
  --duration-fast: 150ms;
  --duration-default: 200ms;
  --duration-slow: 300ms;
  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
}

[data-theme="dark"] {
  --color-bg-primary: #09090B;
  --color-bg-secondary: #18181B;
  --color-bg-tertiary: #27272A;
  --color-text-primary: #FAFAFA;
  --color-text-secondary: #A1A1AA;
  --color-text-tertiary: #71717A;
  --color-border-default: #27272A;
  --color-border-prominent: #3F3F46;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.4);
  --shadow-md: 0 2px 4px rgba(0,0,0,0.5);
  --shadow-lg: 0 4px 12px rgba(0,0,0,0.6);
}
```

## 17. Componentes externos sugeridos

Para acelerar el desarrollo sin sacrificar calidad:

| Necesidad | Librería | Razón |
|---|---|---|
| Componentes base | **shadcn/ui** | No es una dependencia; código copiado, total control |
| Charts | **Tremor** o **Recharts** | Tremor (de Vercel) optimizado para fintech |
| Tablas avanzadas | **TanStack Table** | Flexibilidad máxima, headless |
| Forms | **React Hook Form** + **Zod** | Type-safe, performante |
| Date picker | **react-day-picker** | Sin dependencias pesadas |
| Animaciones | **Framer Motion** | Solo donde sea necesario |
| Iconos | **lucide-react** | Default de shadcn |
| Mejores combobox/select | **shadcn select** + **cmdk** | Patrón de Linear |

## 18. Especificaciones de implementación clave

### Densidad de información

Vista cartera: máximo 12 cards visibles por viewport (3x4 en desktop). Más → paginación o filtros.

Vista 360°: cada tab muestra entre 4 y 8 widgets. Nunca más.

Tabla de datos: 10-20 filas por página por default. Densidad ajustable por usuario (compact / comfortable).

### Performance

- **First Contentful Paint:** < 1.2s.
- **Time to Interactive:** < 2.5s.
- **Streaming SSR** para todas las pantallas con datos pesados.
- **Code splitting** por ruta.
- **Imagen optimization** automática via Next.js Image.

### SEO

No aplica para la app interna. Aplica para landing/marketing site del SaaS (Horizonte 3).
