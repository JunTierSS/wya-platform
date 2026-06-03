# Módulo "Documentos" — Design / Spec

**Fecha:** 2026-06-03 · **Estado:** Aprobado, en implementación
**Acompaña a:** `docs/PRD.md` §9, `docs/DESIGN-SYSTEM.md`

## 1. Objetivo

Bandeja única de documentos del cliente activo: agrega los tipos de las 5 plataformas
(Clay, Talana, Chipax, Zoho) + SII en una lista filtrable, con detalle estructurado y
**preview renderizado** para los tipos clave (factura, liquidación).

## 2. Decisiones (brainstorm)

- **Profundidad = C** (progresivo): lista filtrable → detalle estructurado → "Ver documento"
  con render visual para los tipos clave.
- **Ubicación:** sección global **"Documentos"** en el sidebar (reutilizable como tab del 360°).
- **Preview renderizado solo** para factura y liquidación; la nota de crédito reusa el layout
  de factura. Los demás tipos van a detalle estructurado.

## 3. Modelo de datos (mock)

```ts
type DocTipo = "factura" | "nota_credito" | "boleta_honorarios"
             | "liquidacion" | "comprobante_transferencia" | "cartola";
type DocFuente = "SII" | "Talana" | "Chipax" | "Clay" | "Zoho";

interface Documento {
  id: string; tipo: DocTipo; fuente: DocFuente;
  folio: string; fecha: string; periodo: string;
  contraparte: string; monto: number; estado?: string;
  detalle?: { /* campos por tipo: factura (neto/iva/items), liquidacion (haberes/descuentos/liquido), etc. */ };
}
```

## 4. Mock data

~18 documentos del Tenant A, **mayo 2026**, una sola fuente de verdad en `mock-data.ts`.
Reusa los DTEs de compra y las liquidaciones ya seedeados, y agrega: facturas emitidas,
notas de crédito, boletas de honorarios, comprobantes de transferencia y cartolas. Spread
por tipo y por fuente para que los filtros tengan sentido.

## 5. UI

- `app/documentos/page.tsx` (server) → `<DocumentosView>` (client).
- **Filtros:** chips por tipo + selector de fuente + búsqueda (folio/contraparte) + contador.
- **Tabla densa:** ícono de tipo · badge de fuente · folio · fecha · contraparte · monto (tabular) · estado.
- **Drawer** (derecha, con scrim 40-60%): detalle estructurado de todos los campos.
  Para factura/nota_credito/liquidación, botón **"Ver documento"** → render visual:
  - *Factura:* layout de factura electrónica (emisor/receptor, RUT, folio, ítems, neto/IVA/total).
  - *Liquidación:* liquidación de sueldo (empleado, periodo, haberes, descuentos, líquido).
- `components/doc-previews.tsx`: `FacturaPreview`, `LiquidacionPreview`.
- `sidebar`: + ítem "Documentos".
- **a11y:** `focus-ring`, Escape cierra el drawer, scrim con backdrop, foco manejado.
- Design system existente (Card, badges, tokens, dark/light). Sin librerías nuevas.

## 6. Fuera de alcance (YAGNI)

PDF real / descarga, upload de documentos, OCR, tipos de Softland (post-MVP), preview
renderizado de cartola / comprobante / boleta de honorarios (solo detalle estructurado).

## 7. Plan de build

1. `mock-data.ts`: tipos `Documento` + array `documentos`.
2. `icons.tsx`: íconos por tipo de documento.
3. `components/doc-previews.tsx`: FacturaPreview + LiquidacionPreview.
4. `components/documentos-view.tsx`: filtros + tabla + drawer (client).
5. `app/documentos/page.tsx`: shell server.
6. `sidebar.tsx`: ítem "Documentos".
7. Verificar en browser (lista, filtros, drawer, ambos previews, dark/light) + commit.
