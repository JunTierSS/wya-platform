// Mock data del MVP demo. Anclado a mayo 2026 (cierre), "hoy" ~ 9-jun-2026.
// Los tools reales (baseapi-mcp) leen de Postgres; esta capa alimenta la UI del
// demo sin necesitar docker. Coherente con el seed de packages/data/db.

export type Semaforo = "verde" | "amarillo" | "rojo";

export interface TenantSummary {
  id: string;
  razonSocial: string;
  rut: string;
  rubro: string;
  semaforo: Semaforo;
  alertas: number;
  sync: string;
  indicadores: {
    conta: Semaforo;
    rrhh: Semaforo;
    finanzas: Semaforo;
    tributario: Semaforo;
  };
}

export const TENANT_A_ID = "11111111-1111-4111-8111-111111111111";
export const TENANT_A_RUT = "77.111.111-4";

export const tenants: TenantSummary[] = [
  {
    id: TENANT_A_ID,
    razonSocial: "Restaurante Sabor SpA",
    rut: "77.111.111-4",
    rubro: "Gastronomía",
    semaforo: "amarillo",
    alertas: 3,
    sync: "hace 2h",
    indicadores: { conta: "verde", rrhh: "amarillo", finanzas: "verde", tributario: "amarillo" },
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    razonSocial: "Constructora Cerros Ltda.",
    rut: "76.543.210-3",
    rubro: "Construcción",
    semaforo: "rojo",
    alertas: 5,
    sync: "hace 2h",
    indicadores: { conta: "amarillo", rrhh: "verde", finanzas: "rojo", tributario: "rojo" },
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    razonSocial: "Centro Médico Salud y Vida SpA",
    rut: "77.999.888-6",
    rubro: "Salud",
    semaforo: "verde",
    alertas: 0,
    sync: "hace 2h",
    indicadores: { conta: "verde", rrhh: "verde", finanzas: "verde", tributario: "verde" },
  },
];

export interface Kpi {
  label: string;
  value: string;
  delta?: string;
  deltaDir?: "up" | "down" | "neutral";
  hint?: string;
}

export interface Alerta {
  severidad: Semaforo;
  titulo: string;
  detalle: string;
  fuente: string;
}

export interface TenantDetail {
  id: string;
  razonSocial: string;
  rut: string;
  rubro: string;
  kpis: Kpi[];
  alertas: Alerta[];
  finanzas: {
    flujo: { dia: string; ingresos: number; egresos: number }[];
    cuentasPorCobrar: { cliente: string; monto: number; dias: number }[];
    cuentasPorPagar: { proveedor: string; monto: number; vence: string }[];
    dso: number;
  };
  rrhh: {
    dotacion: number;
    costoRemuneraciones: number;
    empleados: { nombre: string; rut: string; cargo: string; atrasos: number }[];
  };
  tributario: {
    f29Estado: string;
    f29Vence: string;
    rcvCompras: { folio: number; proveedor: string; total: number }[];
    rcvTotal: number;
  };
  comercial: {
    ventasMes: number;
    pipeline: { cliente: string; etapa: string; monto: number; riesgo?: string }[];
    topClientes: { cliente: string; monto: number; pct: number }[];
  };
  conta: {
    ingresos: number;
    costos: number;
    gastos: number;
    utilidad: number;
  };
}

export const tenantADetail: TenantDetail = {
  id: TENANT_A_ID,
  razonSocial: "Restaurante Sabor SpA",
  rut: "77.111.111-4",
  rubro: "Gastronomía",
  kpis: [
    { label: "Ingresos de mayo", value: "$18.450.000", delta: "+12%", deltaDir: "up", hint: "vs abril" },
    { label: "Utilidad neta est.", value: "$2.340.000", delta: "+8%", deltaDir: "up", hint: "vs abril" },
    { label: "Flujo al cierre", value: "$4.200.000", delta: "estable", deltaDir: "neutral", hint: "saldo bancario" },
    { label: "Próximo deadline", value: "F29 mayo", delta: "en 3 días", deltaDir: "down", hint: "vence 12-jun" },
  ],
  alertas: [
    {
      severidad: "rojo",
      titulo: "Cotización Previred bajo el sueldo declarado",
      detalle:
        "Juan Pérez (12.345.678-5): sueldo $850.000 en Talana, pero la cotización Previred está calculada sobre $836.000. Diferencia $14.000/mes. Regularizar antes del pago de cotizaciones (día 10).",
      fuente: "Talana × Previred",
    },
    {
      severidad: "amarillo",
      titulo: "Factura en RCV del SII sin reflejar en Clay",
      detalle:
        "Folio 4521 de Distribuidora Carnes Sur SpA ($714.000) aparece en el RCV de compras del SII pero no está en Clay. El cliente no la envió.",
      fuente: "SII × Clay",
    },
    {
      severidad: "amarillo",
      titulo: "Empleada con atrasos sobre el umbral",
      detalle: "María Soto acumula 4 atrasos en mayo (umbral configurado en 3).",
      fuente: "Talana",
    },
  ],
  finanzas: {
    flujo: [
      { dia: "01", ingresos: 620000, egresos: 410000 },
      { dia: "08", ingresos: 540000, egresos: 380000 },
      { dia: "15", ingresos: 710000, egresos: 690000 },
      { dia: "22", ingresos: 680000, egresos: 520000 },
      { dia: "29", ingresos: 590000, egresos: 450000 },
    ],
    cuentasPorCobrar: [
      { cliente: "Eventos Cordillera SpA", monto: 1850000, dias: 42 },
      { cliente: "Hotel Plaza Sur", monto: 980000, dias: 28 },
      { cliente: "Catering Aurora", monto: 640000, dias: 15 },
    ],
    cuentasPorPagar: [
      { proveedor: "Distribuidora Carnes Sur SpA", monto: 1428000, vence: "10-jun" },
      { proveedor: "Bebidas del Sur SpA", monto: 928200, vence: "14-jun" },
      { proveedor: "Comercial El Trigo Ltda", monto: 535500, vence: "18-jun" },
    ],
    dso: 35,
  },
  rrhh: {
    dotacion: 3,
    costoRemuneraciones: 1863000,
    empleados: [
      { nombre: "Juan Pérez", rut: "12.345.678-5", cargo: "Cocinero", atrasos: 1 },
      { nombre: "María Soto", rut: "9.876.543-3", cargo: "Garzona", atrasos: 4 },
      { nombre: "Ana Rojas", rut: "15.555.444-4", cargo: "Administración", atrasos: 0 },
    ],
  },
  tributario: {
    f29Estado: "Pendiente",
    f29Vence: "12-jun-2026",
    rcvCompras: [
      { folio: 5001, proveedor: "Distribuidora Carnes Sur SpA", total: 1428000 },
      { folio: 5002, proveedor: "Comercial El Trigo Ltda", total: 535500 },
      { folio: 5003, proveedor: "Bebidas del Sur SpA", total: 928200 },
      { folio: 4521, proveedor: "Distribuidora Carnes Sur SpA", total: 714000 },
    ],
    rcvTotal: 3605700,
  },
  comercial: {
    ventasMes: 18450000,
    pipeline: [
      { cliente: "Restaurante La Esquina", etapa: "Propuesta", monto: 2000000, riesgo: "Moroso 90+ días en Chipax ($1.8M)" },
      { cliente: "Eventos Cordillera SpA", etapa: "Negociación", monto: 3400000 },
    ],
    topClientes: [
      { cliente: "Eventos Cordillera SpA", monto: 5200000, pct: 28 },
      { cliente: "Hotel Plaza Sur", monto: 3100000, pct: 17 },
      { cliente: "Catering Aurora", monto: 2400000, pct: 13 },
    ],
  },
  conta: {
    ingresos: 18450000,
    costos: 11200000,
    gastos: 4910000,
    utilidad: 2340000,
  },
};

export type ChatRole = "user" | "assistant";

export interface ToolCallDemo {
  tool: string;
  label: string;
  estado: "ok";
  ms?: number;
}

// Datasets que consumen los tools del agente (misma fuente mock que la UI).
export const liquidacionesMayo = [
  { rut: "12.345.678-5", nombre: "Juan Pérez", cargo: "Cocinero", haberes: 850000, descuentos: 150000, liquido: 700000 },
  { rut: "9.876.543-3", nombre: "María Soto", cargo: "Garzona", haberes: 620000, descuentos: 105000, liquido: 515000 },
  { rut: "15.555.444-4", nombre: "Ana Rojas", cargo: "Administración", haberes: 780000, descuentos: 132000, liquido: 648000 },
];

export const previredMayo = [
  { rut: "12.345.678-5", nombre: "Juan Pérez", renta_imponible: 836000, afp: "Habitat", salud: "Fonasa" },
  { rut: "9.876.543-3", nombre: "María Soto", renta_imponible: 620000, afp: "ProVida", salud: "Fonasa" },
  { rut: "15.555.444-4", nombre: "Ana Rojas", renta_imponible: 780000, afp: "Cuprum", salud: "Banmédica" },
];

export interface ChatMessage {
  role: ChatRole;
  content: string;
  toolCalls?: ToolCallDemo[];
}

export const chatDemo: ChatMessage[] = [
  {
    role: "user",
    content: "¿Hay alguna inconsistencia entre Talana y Previred?",
  },
  {
    role: "assistant",
    content:
      "Sí, encontré una. **Juan Pérez** (12.345.678-5) tiene sueldo **$850.000** en Talana, pero su cotización en Previred está calculada sobre **$836.000** — una diferencia de **$14.000/mes**.\n\nTe recomiendo regularizarlo antes del pago de cotizaciones (día 10). ¿Quieres que prepare un correo al cliente?",
    toolCalls: [
      { tool: "talana_obtener_liquidaciones", label: "Liquidaciones de mayo", estado: "ok", ms: 420 },
      { tool: "baseapi_consultar_previred_cotizaciones", label: "Cotizaciones Previred", estado: "ok", ms: 680 },
    ],
  },
];

export const quickPrompts = [
  "Salud financiera del cliente",
  "Inconsistencias Talana/Previred",
  "Brief ejecutivo para el dueño",
  "¿Qué falta para cerrar mayo?",
];

export interface DigestAlerta {
  severidad: "rojo" | "amarillo";
  tenant: string;
  tenantId: string;
  titulo: string;
  detalle: string;
  accion: string;
}

export const digestAlertas: DigestAlerta[] = [
  {
    severidad: "rojo",
    tenant: "Restaurante Sabor SpA",
    tenantId: TENANT_A_ID,
    titulo: "Cotización Previred bajo el sueldo declarado",
    detalle: "Juan Pérez: sueldo $850.000 en Talana vs renta imponible $836.000 en Previred. Diferencia $14.000/mes.",
    accion: "Regularizar antes del pago de cotizaciones (10-jun).",
  },
  {
    severidad: "rojo",
    tenant: "Constructora Cerros Ltda.",
    tenantId: "22222222-2222-4222-8222-222222222222",
    titulo: "F29 de mayo sin preparar",
    detalle: "Quedan 3 días para el vencimiento (12-jun) y faltan documentos de respaldo.",
    accion: "Iniciar el pre-cierre de Constructora Cerros.",
  },
  {
    severidad: "rojo",
    tenant: "Constructora Cerros Ltda.",
    tenantId: "22222222-2222-4222-8222-222222222222",
    titulo: "5 movimientos bancarios sin conciliar",
    detalle: "Montos sobre $500.000 sin match en compras o ventas.",
    accion: "Revisar la conciliación en Clay.",
  },
  {
    severidad: "amarillo",
    tenant: "Restaurante Sabor SpA",
    tenantId: TENANT_A_ID,
    titulo: "Factura en RCV del SII sin reflejar en Clay",
    detalle: "Folio 4521 ($714.000) aparece en el SII pero no en Clay.",
    accion: "Solicitar la factura al cliente.",
  },
  {
    severidad: "amarillo",
    tenant: "Restaurante Sabor SpA",
    tenantId: TENANT_A_ID,
    titulo: "Empleada con atrasos sobre el umbral",
    detalle: "María Soto: 4 atrasos en mayo (umbral configurado en 3).",
    accion: "Revisar con el cliente.",
  },
];

export function getTenant(id: string): TenantSummary | undefined {
  return tenants.find((t) => t.id === id);
}
