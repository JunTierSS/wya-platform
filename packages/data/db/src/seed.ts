import * as schema from "./schema";
import type { Database } from "./types";
import { TENANT_A_ID, TENANT_A_RUT } from "./constants";

// Seed idempotente del Tenant A (Restaurante Sabor SpA) con data coherente de
// mayo 2026. Reutilizable: la app lo corre contra Postgres, los tests contra PGlite.
export async function seedTenantA(db: Database): Promise<void> {
  await db
    .insert(schema.tenants)
    .values({
      id: TENANT_A_ID,
      rut: TENANT_A_RUT,
      razonSocial: "Restaurante Sabor SpA",
      giro: "Restaurantes y servicios de comida",
      rubro: "gastronomia",
      fechaInicio: "2019-03-01",
    })
    .onConflictDoNothing({ target: schema.tenants.id });

  const empleados = [
    { externalId: "emp-001", rut: "12.345.678-5", nombre: "Juan Pérez", cargo: "Cocinero", sueldoBase: 850000, fechaIngreso: "2021-06-01" },
    { externalId: "emp-002", rut: "9.876.543-3", nombre: "María Soto", cargo: "Garzona", sueldoBase: 620000, fechaIngreso: "2022-01-15" },
    { externalId: "emp-003", rut: "15.555.444-1", nombre: "Ana Rojas", cargo: "Administración", sueldoBase: 780000, fechaIngreso: "2020-09-10" },
  ];
  for (const e of empleados) {
    await db
      .insert(schema.empleados)
      .values({ tenantId: TENANT_A_ID, sourcePlatform: "talana", status: "activo", ...e })
      .onConflictDoNothing({
        target: [schema.empleados.tenantId, schema.empleados.sourcePlatform, schema.empleados.externalId],
      });
  }

  const liquidaciones = [
    { externalId: "liq-001-2026-05", empleadoRut: "12.345.678-5", haberes: 850000, descuentos: 150000, liquido: 700000 },
    { externalId: "liq-002-2026-05", empleadoRut: "9.876.543-3", haberes: 620000, descuentos: 105000, liquido: 515000 },
    { externalId: "liq-003-2026-05", empleadoRut: "15.555.444-1", haberes: 780000, descuentos: 132000, liquido: 648000 },
  ];
  for (const l of liquidaciones) {
    await db
      .insert(schema.liquidaciones)
      .values({ tenantId: TENANT_A_ID, sourcePlatform: "talana", periodo: "2026-05", ...l })
      .onConflictDoNothing({
        target: [schema.liquidaciones.tenantId, schema.liquidaciones.sourcePlatform, schema.liquidaciones.externalId],
      });
  }

  // DTEs de compra (recibidos) de mayo 2026. IVA = 19% del neto.
  const compras = [
    { externalId: "dte-c-5001", folio: 5001, fechaEmision: "2026-05-04", rutEmisor: "76.222.333-3", razonSocialContraparte: "Distribuidora Carnes Sur SpA", montoNeto: 1200000, montoIva: 228000, montoTotal: 1428000 },
    { externalId: "dte-c-5002", folio: 5002, fechaEmision: "2026-05-11", rutEmisor: "77.888.999-4", razonSocialContraparte: "Comercial El Trigo Ltda", montoNeto: 450000, montoIva: 85500, montoTotal: 535500 },
    { externalId: "dte-c-5003", folio: 5003, fechaEmision: "2026-05-19", rutEmisor: "78.123.456-7", razonSocialContraparte: "Bebidas del Sur SpA", montoNeto: 780000, montoIva: 148200, montoTotal: 928200 },
    { externalId: "dte-c-4521", folio: 4521, fechaEmision: "2026-05-22", rutEmisor: "76.222.333-3", razonSocialContraparte: "Distribuidora Carnes Sur SpA", montoNeto: 600000, montoIva: 114000, montoTotal: 714000 },
  ];
  for (const c of compras) {
    await db
      .insert(schema.dtes)
      .values({
        tenantId: TENANT_A_ID,
        sourcePlatform: "sii",
        tipoDte: 33,
        periodo: "2026-05",
        rutReceptor: TENANT_A_RUT,
        direccion: "recibido",
        ...c,
      })
      .onConflictDoNothing({
        target: [schema.dtes.tenantId, schema.dtes.sourcePlatform, schema.dtes.externalId],
      });
  }
}
