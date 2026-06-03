import { drizzle } from "drizzle-orm/pglite";
import { PGlite } from "@electric-sql/pglite";
import * as schema from "./schema";
import type { Database } from "./types";

// DDL espejo de schema.ts para tests in-process con PGlite (sin docker).
// Las migrations canónicas de la app las genera drizzle-kit (ver package.json).
const DDL = `
CREATE TABLE IF NOT EXISTS tenants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rut varchar(12) NOT NULL UNIQUE,
  razon_social varchar(255) NOT NULL,
  giro varchar(255),
  rubro varchar(100),
  fecha_inicio date NOT NULL,
  status varchar(20) NOT NULL DEFAULT 'active',
  wya_pro_enabled boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS empleados (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id),
  external_id varchar(100) NOT NULL,
  source_platform varchar(50) NOT NULL,
  rut varchar(12) NOT NULL,
  nombre varchar(255) NOT NULL,
  cargo varchar(100),
  sueldo_base integer,
  fecha_ingreso date,
  fecha_termino date,
  status varchar(20),
  raw_data jsonb,
  synced_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_empleados_external UNIQUE (tenant_id, source_platform, external_id)
);
CREATE INDEX IF NOT EXISTS idx_empleados_tenant ON empleados (tenant_id);
CREATE INDEX IF NOT EXISTS idx_empleados_rut ON empleados (tenant_id, rut);

CREATE TABLE IF NOT EXISTS liquidaciones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id),
  external_id varchar(100) NOT NULL,
  source_platform varchar(50) NOT NULL,
  empleado_rut varchar(12) NOT NULL,
  periodo varchar(7) NOT NULL,
  haberes integer NOT NULL,
  descuentos integer NOT NULL,
  liquido integer NOT NULL,
  detalle jsonb,
  raw_data jsonb,
  synced_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_liquidaciones_external UNIQUE (tenant_id, source_platform, external_id)
);
CREATE INDEX IF NOT EXISTS idx_liquidaciones_periodo ON liquidaciones (tenant_id, periodo);

CREATE TABLE IF NOT EXISTS dtes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id),
  external_id varchar(100) NOT NULL,
  source_platform varchar(50) NOT NULL,
  tipo_dte integer NOT NULL,
  folio bigint NOT NULL,
  fecha_emision date NOT NULL,
  periodo varchar(7) NOT NULL,
  rut_emisor varchar(12) NOT NULL,
  rut_receptor varchar(12) NOT NULL,
  razon_social_contraparte varchar(255),
  monto_neto integer NOT NULL,
  monto_iva integer NOT NULL,
  monto_total integer NOT NULL,
  direccion varchar(10) NOT NULL,
  raw_data jsonb,
  synced_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_dtes_external UNIQUE (tenant_id, source_platform, external_id)
);
CREATE INDEX IF NOT EXISTS idx_dtes_periodo ON dtes (tenant_id, periodo, direccion);
`;

export async function createTestDb(): Promise<{ db: Database; close: () => Promise<void> }> {
  const client = new PGlite();
  await client.exec(DDL);
  const db = drizzle(client, { schema }) as unknown as Database;
  return { db, close: () => client.close() };
}

export { seedTenantA } from "./seed";
