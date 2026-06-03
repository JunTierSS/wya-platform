import { z } from "zod";
import { eq } from "drizzle-orm";
import type { Database } from "@wya/data-db";
import { tenants } from "@wya/data-db/schema";
import { audit } from "@wya/mcp-shared";

export const consultarContribuyenteInput = z.object({
  tenant_id: z.string().uuid(),
  rut: z.string().optional(),
});
export type ConsultarContribuyenteInput = z.infer<typeof consultarContribuyenteInput>;

export const consultarContribuyenteOutput = z.object({
  rut: z.string(),
  razon_social: z.string(),
  giro: z.string().nullable(),
  rubro: z.string().nullable(),
  fecha_inicio_actividades: z.string(),
  estado: z.string(),
});
export type ConsultarContribuyenteOutput = z.infer<typeof consultarContribuyenteOutput>;

export async function consultarContribuyente(
  db: Database,
  rawInput: unknown,
): Promise<ConsultarContribuyenteOutput> {
  const input = consultarContribuyenteInput.parse(rawInput);
  audit.log({ action: "tool_call", tool: "consultar_contribuyente", tenant_id: input.tenant_id });

  const rows = await db.select().from(tenants).where(eq(tenants.id, input.tenant_id)).limit(1);
  const tenant = rows[0];
  if (!tenant) {
    throw new Error(`Tenant no encontrado: ${input.tenant_id}`);
  }

  // En el SII el contribuyente se identifica por RUT; en el MVP el RUT por
  // defecto es el del propio tenant.
  const rut = input.rut ?? tenant.rut;

  return consultarContribuyenteOutput.parse({
    rut,
    razon_social: tenant.razonSocial,
    giro: tenant.giro,
    rubro: tenant.rubro,
    fecha_inicio_actividades: tenant.fechaInicio,
    estado: tenant.status,
  });
}
