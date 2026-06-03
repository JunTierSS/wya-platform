import { z } from "zod";
import { and, eq } from "drizzle-orm";
import type { Database } from "@wya/data-db";
import { dtes } from "@wya/data-db/schema";
import { audit } from "@wya/mcp-shared";

export const obtenerRcvComprasInput = z.object({
  tenant_id: z.string().uuid(),
  periodo: z.string().regex(/^\d{4}-\d{2}$/, "periodo debe tener formato YYYY-MM"),
});
export type ObtenerRcvComprasInput = z.infer<typeof obtenerRcvComprasInput>;

const compraSchema = z.object({
  folio: z.number(),
  fecha_emision: z.string(),
  rut_proveedor: z.string(),
  razon_social_proveedor: z.string().nullable(),
  monto_neto: z.number(),
  monto_iva: z.number(),
  monto_total: z.number(),
});

export const obtenerRcvComprasOutput = z.object({
  periodo: z.string(),
  compras: z.array(compraSchema),
  totales: z.object({
    neto: z.number(),
    iva: z.number(),
    total: z.number(),
    cantidad: z.number(),
  }),
});
export type ObtenerRcvComprasOutput = z.infer<typeof obtenerRcvComprasOutput>;

export async function obtenerRcvCompras(
  db: Database,
  rawInput: unknown,
): Promise<ObtenerRcvComprasOutput> {
  const input = obtenerRcvComprasInput.parse(rawInput);
  audit.log({
    action: "tool_call",
    tool: "obtener_rcv_compras",
    tenant_id: input.tenant_id,
    metadata: { periodo: input.periodo },
  });

  const rows = await db
    .select()
    .from(dtes)
    .where(
      and(
        eq(dtes.tenantId, input.tenant_id),
        eq(dtes.periodo, input.periodo),
        eq(dtes.direccion, "recibido"),
      ),
    );

  const compras = rows.map((r) => ({
    folio: r.folio,
    fecha_emision: r.fechaEmision,
    rut_proveedor: r.rutEmisor,
    razon_social_proveedor: r.razonSocialContraparte,
    monto_neto: r.montoNeto,
    monto_iva: r.montoIva,
    monto_total: r.montoTotal,
  }));

  const totales = compras.reduce(
    (acc, c) => ({
      neto: acc.neto + c.monto_neto,
      iva: acc.iva + c.monto_iva,
      total: acc.total + c.monto_total,
      cantidad: acc.cantidad + 1,
    }),
    { neto: 0, iva: 0, total: 0, cantidad: 0 },
  );

  return obtenerRcvComprasOutput.parse({ periodo: input.periodo, compras, totales });
}
