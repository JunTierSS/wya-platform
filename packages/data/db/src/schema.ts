import {
  pgTable,
  uuid,
  varchar,
  date,
  timestamp,
  integer,
  boolean,
  jsonb,
  bigint,
  index,
  unique,
} from "drizzle-orm/pg-core";

export const tenants = pgTable("tenants", {
  id: uuid("id").primaryKey().defaultRandom(),
  rut: varchar("rut", { length: 12 }).notNull().unique(),
  razonSocial: varchar("razon_social", { length: 255 }).notNull(),
  giro: varchar("giro", { length: 255 }),
  rubro: varchar("rubro", { length: 100 }),
  fechaInicio: date("fecha_inicio").notNull(),
  status: varchar("status", { length: 20 }).notNull().default("active"),
  wyaProEnabled: boolean("wya_pro_enabled").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const empleados = pgTable(
  "empleados",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id),
    externalId: varchar("external_id", { length: 100 }).notNull(),
    sourcePlatform: varchar("source_platform", { length: 50 }).notNull(),
    rut: varchar("rut", { length: 12 }).notNull(),
    nombre: varchar("nombre", { length: 255 }).notNull(),
    cargo: varchar("cargo", { length: 100 }),
    sueldoBase: integer("sueldo_base"),
    fechaIngreso: date("fecha_ingreso"),
    fechaTermino: date("fecha_termino"),
    status: varchar("status", { length: 20 }),
    rawData: jsonb("raw_data"),
    syncedAt: timestamp("synced_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    unique("uq_empleados_external").on(t.tenantId, t.sourcePlatform, t.externalId),
    index("idx_empleados_tenant").on(t.tenantId),
    index("idx_empleados_rut").on(t.tenantId, t.rut),
  ],
);

export const liquidaciones = pgTable(
  "liquidaciones",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id),
    externalId: varchar("external_id", { length: 100 }).notNull(),
    sourcePlatform: varchar("source_platform", { length: 50 }).notNull(),
    empleadoRut: varchar("empleado_rut", { length: 12 }).notNull(),
    periodo: varchar("periodo", { length: 7 }).notNull(),
    haberes: integer("haberes").notNull(),
    descuentos: integer("descuentos").notNull(),
    liquido: integer("liquido").notNull(),
    detalle: jsonb("detalle"),
    rawData: jsonb("raw_data"),
    syncedAt: timestamp("synced_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    unique("uq_liquidaciones_external").on(t.tenantId, t.sourcePlatform, t.externalId),
    index("idx_liquidaciones_periodo").on(t.tenantId, t.periodo),
  ],
);

export const dtes = pgTable(
  "dtes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id),
    externalId: varchar("external_id", { length: 100 }).notNull(),
    sourcePlatform: varchar("source_platform", { length: 50 }).notNull(),
    tipoDte: integer("tipo_dte").notNull(),
    folio: bigint("folio", { mode: "number" }).notNull(),
    fechaEmision: date("fecha_emision").notNull(),
    periodo: varchar("periodo", { length: 7 }).notNull(),
    rutEmisor: varchar("rut_emisor", { length: 12 }).notNull(),
    rutReceptor: varchar("rut_receptor", { length: 12 }).notNull(),
    razonSocialContraparte: varchar("razon_social_contraparte", { length: 255 }),
    montoNeto: integer("monto_neto").notNull(),
    montoIva: integer("monto_iva").notNull(),
    montoTotal: integer("monto_total").notNull(),
    direccion: varchar("direccion", { length: 10 }).notNull(),
    rawData: jsonb("raw_data"),
    syncedAt: timestamp("synced_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    unique("uq_dtes_external").on(t.tenantId, t.sourcePlatform, t.externalId),
    index("idx_dtes_periodo").on(t.tenantId, t.periodo, t.direccion),
  ],
);
