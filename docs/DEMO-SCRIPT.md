# DEMO-SCRIPT.md — Run-of-show de 3 minutos

> Guion para presentar el MVP de WyA en vivo. Pensado para ~3 minutos, con clics
> exactos y qué decir en cada paso. Al final, las 10 preguntas para el Q&A.

---

## Antes de presentar (checklist)

- [ ] `pnpm dev` corriendo; dashboard arriba (`:3000`, o `:3100` con el launch del preview).
- [ ] Tema en **oscuro** (botón "Modo claro/oscuro" arriba a la derecha).
- [ ] Ventana ≥ 1440px de ancho. A 1280 todo cabe; más ancho respira mejor.
- [ ] Empezar en la **Cartera** (`/`).
- [ ] **Agente en vivo (recomendado).** En `apps/dashboard/.env.local`:
  ```
  ANTHROPIC_API_KEY=sk-ant-...
  AGENT_MODEL=claude-sonnet-4-6   # si tu key no tiene ese ID, usa uno que sí (p.ej. claude-sonnet-4-5)
  ```
  Reiniciar `pnpm dev`. **Sin key, el chat cae a un demo scripted** que muestra el mismo flujo.
  El agente está acotado a **Restaurante Sabor SpA** (system prompt + tools), así que demuéstralo en ese cliente.

---

## Guion (≈3 min)

**0:00 · La cartera — el panóptico**
> "Una consultora maneja decenas de clientes a la vez. Esta es la cartera: cada cliente con su
> semáforo de salud y los 4 módulos —Conta, RRHH, Finanzas, Tributario— de un vistazo."
- Señala: **Constructora Cerros en rojo (Crítico)**, **Centro Médico en verde (Al día)**.
- Arriba: "1 cliente con alertas críticas · próximo deadline F29 en 3 días".

**0:25 · El cliente en crisis — el contraste**
Click en **Constructora Cerros Ltda.**
> "El sistema ya sabe por qué está en rojo: pérdida en el mes, sobregiro, un F29 con IVA que no
> puede pagar, y un cliente que le debe $14 millones hace 96 días. Cada alerta cita su fuente:
> SII, Talana, Chipax, Clay."
- (Demuestra que no es un único cliente de juguete: la cartera es real.)

**0:50 · El cliente del cierre**
Click en "Cartera" → **Restaurante Sabor SpA**.
> "Este es el que estamos cerrando. Mismo 360, pero acá vamos a trabajar de verdad."

**1:05 · El agente — el corazón del producto**
En el chat (derecha), click el prompt **"Inconsistencias Talana/Previred"**
(o escribe: *¿Hay alguna inconsistencia entre Talana y Previred?*).
> "Le pregunto en lenguaje natural. El agente llama tools reales —Talana, Previred— y encuentra
> que Juan Pérez tiene sueldo de $850.000 pero cotiza sobre $836.000. Detecta la diferencia,
> nombra a la persona, y **propone** una acción: no la ejecuta, pide confirmación."
- En vivo corre con Claude real (verás los tool calls). En scripted, mismo flujo.

**1:40 · Pre-cierre — el flujo killer**
Click **"Pre-cierre mayo"**.
> "El bot corre el checklist de cierre del período: documentos, conciliación, RCV, liquidaciones.
> Marca ✓ lo que pasa y ✗ lo que no, con la razón. Acá detecta 4 movimientos sin conciliar."

**2:05 · Conciliación — la profundidad**
Tab **Finanzas** → **"Ver conciliación"**.
> "Cruce banco contra documentos. Mira esto —"
Expande **"Pago Comercializadora Pacífico · 2 transferencias"**:
> "un gasto pagado en dos transferencias que, sumadas, dan la factura. El sistema las agrupa y
> las concilia como una sola."
- Cierra el modal.

**2:25 · El entregable**
Sidebar → **Reportes** → abre el reporte de mayo → mira el **PDF ejecutivo** → **"Enviar por correo"**.
> "Genera el reporte y redacta el correo al cliente, con preview editable. Un click y sale."

**2:50 · Cierre**
> "Cinco plataformas integradas, un agente que las orquesta, y el analista atiende más clientes
> con menos errores. Eso es WyA."

---

## Plan B si algo falla

- **El chat no responde / error** → no hay key o el `AGENT_MODEL` no es válido. El demo scripted
  igual muestra el flujo; sigue con el pre-cierre.
- **Algo se ve apretado** → ensancha la ventana (la UI es responsiva; a ≥1440 todo respira).
- **Te pierdes** → todo cuelga de la Cartera (`/`). Vuelve ahí y reinicia el recorrido.

---

## Las 10 preguntas (para el Q&A)

Mapa de cada pregunta del demo a dónde/cómo se responde:

| # | Pregunta | Dónde se responde |
|---|---|---|
| 1 | ¿Hay inconsistencias entre Talana y Previred? | Chat → tools Talana + Previred (Juan Pérez, $14.000/mes) |
| 2 | ¿Cuál es la salud financiera del cliente? | Chat "Salud financiera" / KPIs del 360 |
| 3 | ¿Qué falta para cerrar mayo? | Chat "¿Qué falta para cerrar mayo?" / Pre-cierre |
| 4 | ¿Cuál fue la utilidad del mes? | 360 → tab Conta (estado de resultado) |
| 5 | ¿Hay facturas del SII que no estén en Clay? | Alerta SII × Clay (folio 4521) |
| 6 | ¿Qué movimientos bancarios no están conciliados? | Finanzas → Ver conciliación (4 sin conciliar) |
| 7 | ¿Quién tiene atrasos sobre el umbral? | 360 → RRHH (María Soto, 4 atrasos) / Alertas |
| 8 | ¿Cuáles son los top clientes / pipeline en riesgo? | 360 → tab Comercial |
| 9 | Genera el reporte mensual y mándalo | Reportes → PDF → Enviar por correo |
| 10 | Dame un brief ejecutivo para el dueño | Chat "Brief ejecutivo para el dueño" |

> Nota: el agente en vivo responde sobre **Restaurante Sabor SpA**. Para los otros tenants,
> el 360 (KPIs, alertas, tabs) está completo, pero el chat sigue acotado a Sabor en este MVP.
