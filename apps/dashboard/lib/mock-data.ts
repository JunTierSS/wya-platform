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
export const TENANT_B_ID = "22222222-2222-4222-8222-222222222222";
export const TENANT_C_ID = "33333333-3333-4333-8333-333333333333";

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
    id: TENANT_B_ID,
    razonSocial: "Constructora Cerros Ltda.",
    rut: "76.543.210-3",
    rubro: "Construcción",
    semaforo: "rojo",
    alertas: 5,
    sync: "hace 2h",
    indicadores: { conta: "amarillo", rrhh: "verde", finanzas: "rojo", tributario: "rojo" },
  },
  {
    id: TENANT_C_ID,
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
    empleados: {
      nombre: string;
      rut: string;
      cargo: string;
      atrasos: number;
      sueldoBase: number;
      liquido: number;
      afp: string;
      salud: string;
      fechaIngreso: string;
    }[];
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
  conciliacionResumen: {
    conciliados: number;
    sinConciliar: number;
    detalle: boolean;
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
      { nombre: "Juan Pérez", rut: "12.345.678-5", cargo: "Cocinero", atrasos: 1, sueldoBase: 750000, liquido: 700000, afp: "Habitat", salud: "Fonasa", fechaIngreso: "2021-06-01" },
      { nombre: "María Soto", rut: "9.876.543-3", cargo: "Garzona", atrasos: 4, sueldoBase: 540000, liquido: 515000, afp: "ProVida", salud: "Fonasa", fechaIngreso: "2022-01-15" },
      { nombre: "Ana Rojas", rut: "15.555.444-4", cargo: "Administración", atrasos: 0, sueldoBase: 680000, liquido: 648000, afp: "Cuprum", salud: "Banmédica", fechaIngreso: "2020-09-10" },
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
  conciliacionResumen: { conciliados: 11, sinConciliar: 4, detalle: true },
};

export const tenantBDetail: TenantDetail = {
  id: TENANT_B_ID,
  razonSocial: "Constructora Cerros Ltda.",
  rut: "76.543.210-3",
  rubro: "Construcción",
  kpis: [
    { label: "Ingresos de mayo", value: "$42.800.000", delta: "-18%", deltaDir: "down", hint: "vs abril (obra detenida)" },
    { label: "Utilidad neta est.", value: "-$5.600.000", delta: "pérdida", deltaDir: "down", hint: "margen negativo" },
    { label: "Flujo al cierre", value: "-$8.300.000", delta: "sobregiro", deltaDir: "down", hint: "línea de crédito al límite" },
    { label: "Próximo deadline", value: "F29 mayo", delta: "en 3 días", deltaDir: "down", hint: "IVA a pagar $6,1M sin caja" },
  ],
  alertas: [
    {
      severidad: "rojo",
      titulo: "F29 con IVA a pagar y sin caja para cubrirlo",
      detalle:
        "El F29 de mayo arroja $6.140.000 de IVA a pagar (vence 12-jun), pero el saldo bancario está en -$8.300.000. No hay flujo para pagarlo sin renegociar la línea.",
      fuente: "SII × Clay",
    },
    {
      severidad: "rojo",
      titulo: "F29 de abril observado por el SII",
      detalle:
        "La declaración de abril quedó observada (diferencia en crédito fiscal). Hay que rectificar antes de presentar mayo o se arrastra la observación.",
      fuente: "SII",
    },
    {
      severidad: "rojo",
      titulo: "Cliente moroso 90+ días concentra la cobranza",
      detalle:
        "Inmobiliaria Vista Andes adeuda $14.200.000 hace 96 días. Representa el 41% de las cuentas por cobrar: si no paga, el flujo de junio también queda en rojo.",
      fuente: "Chipax",
    },
    {
      severidad: "amarillo",
      titulo: "Pago a subcontratista sin factura en el RCV",
      detalle:
        "Pago a Áridos El Roble ($3.800.000) registrado en Clay, pero la factura afecta no aparece en el RCV de compras del SII. Sin ella no hay crédito fiscal.",
      fuente: "Clay × SII",
    },
    {
      severidad: "amarillo",
      titulo: "Finiquito pendiente de pago",
      detalle: "Finiquito de Pedro Manríquez (jornal, término de obra) por $1.240.000 vence el 6-jun y aún no se cursa el pago.",
      fuente: "Talana",
    },
  ],
  finanzas: {
    flujo: [
      { dia: "01", ingresos: 3200000, egresos: 5800000 },
      { dia: "08", ingresos: 1800000, egresos: 6400000 },
      { dia: "15", ingresos: 9500000, egresos: 7200000 },
      { dia: "22", ingresos: 2100000, egresos: 8900000 },
      { dia: "29", ingresos: 1400000, egresos: 5600000 },
    ],
    cuentasPorCobrar: [
      { cliente: "Inmobiliaria Vista Andes", monto: 14200000, dias: 96 },
      { cliente: "Constructora del Maipo", monto: 8600000, dias: 54 },
      { cliente: "Municipalidad de Colina", monto: 5400000, dias: 38 },
    ],
    cuentasPorPagar: [
      { proveedor: "Cementos Bío Bío", monto: 6300000, vence: "02-jun (vencida)" },
      { proveedor: "Áridos El Roble", monto: 3800000, vence: "05-jun" },
      { proveedor: "Ferretería Industrial Sur", monto: 2150000, vence: "16-jun" },
    ],
    dso: 72,
  },
  rrhh: {
    dotacion: 5,
    costoRemuneraciones: 4223000,
    empleados: [
      { nombre: "Roberto Cáceres", rut: "16.789.012-1", cargo: "Jefe de obra", atrasos: 0, sueldoBase: 1450000, liquido: 1290000, afp: "Cuprum", salud: "Banmédica", fechaIngreso: "2019-03-04" },
      { nombre: "Luis Fuentes", rut: "13.456.789-9", cargo: "Capataz", atrasos: 0, sueldoBase: 980000, liquido: 890000, afp: "Habitat", salud: "Fonasa", fechaIngreso: "2020-07-15" },
      { nombre: "Sergio Díaz", rut: "8.765.432-K", cargo: "Operador maquinaria", atrasos: 0, sueldoBase: 850000, liquido: 780000, afp: "ProVida", salud: "Fonasa", fechaIngreso: "2018-05-20" },
      { nombre: "Pedro Manríquez", rut: "17.222.333-8", cargo: "Jornal", atrasos: 0, sueldoBase: 620000, liquido: 585000, afp: "Modelo", salud: "Fonasa", fechaIngreso: "2023-11-02" },
      { nombre: "Carla Núñez", rut: "14.888.777-2", cargo: "Administración de obra", atrasos: 0, sueldoBase: 720000, liquido: 678000, afp: "Habitat", salud: "Consalud", fechaIngreso: "2021-02-10" },
    ],
  },
  tributario: {
    f29Estado: "Observado",
    f29Vence: "12-jun-2026",
    rcvCompras: [
      { folio: 8801, proveedor: "Cementos Bío Bío", total: 6300000 },
      { folio: 8802, proveedor: "Arriendo Maquinaria Pesada Ltda", total: 4100000 },
      { folio: 8803, proveedor: "Áridos El Roble", total: 3800000 },
      { folio: 8804, proveedor: "Ferretería Industrial Sur", total: 2150000 },
    ],
    rcvTotal: 16350000,
  },
  comercial: {
    ventasMes: 42800000,
    pipeline: [
      { cliente: "Inmobiliaria Vista Andes", etapa: "Obra en curso", monto: 38000000, riesgo: "Moroso 96 días en Chipax ($14,2M)" },
      { cliente: "Municipalidad de Colina", etapa: "Licitación", monto: 22000000 },
    ],
    topClientes: [
      { cliente: "Inmobiliaria Vista Andes", monto: 24000000, pct: 41 },
      { cliente: "Constructora del Maipo", monto: 12000000, pct: 21 },
      { cliente: "Municipalidad de Colina", monto: 8400000, pct: 14 },
    ],
  },
  conta: {
    ingresos: 42800000,
    costos: 36500000,
    gastos: 11900000,
    utilidad: -5600000,
  },
  conciliacionResumen: { conciliados: 6, sinConciliar: 5, detalle: false },
};

export const tenantCDetail: TenantDetail = {
  id: TENANT_C_ID,
  razonSocial: "Centro Médico Salud y Vida SpA",
  rut: "77.999.888-6",
  rubro: "Salud",
  kpis: [
    { label: "Ingresos de mayo", value: "$28.900.000", delta: "+6%", deltaDir: "up", hint: "vs abril" },
    { label: "Utilidad neta est.", value: "$5.780.000", delta: "+9%", deltaDir: "up", hint: "margen 20%" },
    { label: "Flujo al cierre", value: "$12.400.000", delta: "estable", deltaDir: "neutral", hint: "saldo saludable" },
    { label: "Próximo deadline", value: "F29 mayo", delta: "lista", deltaDir: "neutral", hint: "sin observaciones" },
  ],
  alertas: [],
  finanzas: {
    flujo: [
      { dia: "01", ingresos: 1100000, egresos: 720000 },
      { dia: "08", ingresos: 980000, egresos: 640000 },
      { dia: "15", ingresos: 1240000, egresos: 810000 },
      { dia: "22", ingresos: 1080000, egresos: 700000 },
      { dia: "29", ingresos: 1320000, egresos: 760000 },
    ],
    cuentasPorCobrar: [
      { cliente: "Isapre Consalud", monto: 3200000, dias: 22 },
      { cliente: "Fonasa (bonos)", monto: 2100000, dias: 18 },
      { cliente: "Banmédica", monto: 1450000, dias: 12 },
    ],
    cuentasPorPagar: [
      { proveedor: "Insumos Médicos Andes", monto: 1850000, vence: "15-jun" },
      { proveedor: "Arriendo equipo imagenología", monto: 1400000, vence: "25-jun" },
      { proveedor: "Laboratorio Clínico Sur", monto: 980000, vence: "20-jun" },
    ],
    dso: 19,
  },
  rrhh: {
    dotacion: 5,
    costoRemuneraciones: 6945000,
    empleados: [
      { nombre: "Dra. Patricia Vergara", rut: "11.222.333-9", cargo: "Directora médica", atrasos: 0, sueldoBase: 2800000, liquido: 2350000, afp: "Cuprum", salud: "Banmédica", fechaIngreso: "2017-04-01" },
      { nombre: "Dr. Andrés Lagos", rut: "15.678.901-1", cargo: "Médico general", atrasos: 0, sueldoBase: 2200000, liquido: 1880000, afp: "Habitat", salud: "Consalud", fechaIngreso: "2019-08-12" },
      { nombre: "Carolina Méndez", rut: "10.111.222-5", cargo: "Enfermera jefe", atrasos: 0, sueldoBase: 1250000, liquido: 1120000, afp: "ProVida", salud: "Fonasa", fechaIngreso: "2018-11-05" },
      { nombre: "Felipe Araya", rut: "18.333.444-1", cargo: "Tecnólogo médico", atrasos: 0, sueldoBase: 1050000, liquido: 950000, afp: "Modelo", salud: "Fonasa", fechaIngreso: "2021-06-20" },
      { nombre: "Daniela Soto", rut: "9.444.555-8", cargo: "Recepción y administración", atrasos: 0, sueldoBase: 680000, liquido: 645000, afp: "Habitat", salud: "Fonasa", fechaIngreso: "2020-03-15" },
    ],
  },
  tributario: {
    f29Estado: "Lista para declarar",
    f29Vence: "12-jun-2026",
    rcvCompras: [
      { folio: 9101, proveedor: "Insumos Médicos Andes", total: 1850000 },
      { folio: 9102, proveedor: "Farmacia Mayorista Central", total: 1320000 },
      { folio: 9103, proveedor: "Laboratorio Clínico Sur", total: 980000 },
    ],
    rcvTotal: 4150000,
  },
  comercial: {
    ventasMes: 28900000,
    pipeline: [
      { cliente: "Convenio Empresa Minera del Norte", etapa: "Negociación", monto: 8000000 },
      { cliente: "Plan preventivo Colegio San Marcos", etapa: "Propuesta", monto: 3500000 },
    ],
    topClientes: [
      { cliente: "Isapre Consalud", monto: 9800000, pct: 34 },
      { cliente: "Fonasa", monto: 7200000, pct: 25 },
      { cliente: "Banmédica", monto: 4100000, pct: 14 },
    ],
  },
  conta: {
    ingresos: 28900000,
    costos: 14200000,
    gastos: 8920000,
    utilidad: 5780000,
  },
  conciliacionResumen: { conciliados: 14, sinConciliar: 0, detalle: false },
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

export type DocTipo =
  | "factura"
  | "nota_credito"
  | "boleta_honorarios"
  | "liquidacion"
  | "comprobante_transferencia"
  | "cartola";

export type DocFuente = "SII" | "Talana" | "Chipax" | "Clay";

export interface DocItem {
  glosa: string;
  cantidad?: number;
  precio?: number;
  total: number;
}

export interface Documento {
  id: string;
  tipo: DocTipo;
  fuente: DocFuente;
  folio: string;
  fecha: string;
  periodo: string;
  contraparte: string;
  monto: number;
  estado?: string;
  empresaId?: string;
  origen?: "api" | "manual";
  detalle?: {
    razonEmisor?: string;
    rutEmisor?: string;
    razonReceptor?: string;
    rutReceptor?: string;
    neto?: number;
    iva?: number;
    items?: DocItem[];
    empleado?: string;
    rutEmpleado?: string;
    cargo?: string;
    haberes?: { glosa: string; monto: number }[];
    descuentos?: { glosa: string; monto: number }[];
    liquido?: number;
    banco?: string;
    glosa?: string;
    referencia?: string;
  };
}

const RAZON_A = "Restaurante Sabor SpA";

export const documentos: Documento[] = [
  { id: "doc-f-5001", tipo: "factura", fuente: "SII", folio: "5001", fecha: "2026-05-04", periodo: "2026-05", contraparte: "Distribuidora Carnes Sur SpA", monto: 1428000, estado: "Recibida", detalle: { razonEmisor: "Distribuidora Carnes Sur SpA", rutEmisor: "76.222.333-3", razonReceptor: RAZON_A, rutReceptor: TENANT_A_RUT, neto: 1200000, iva: 228000, items: [{ glosa: "Carne vacuno premium", cantidad: 80, precio: 12000, total: 960000 }, { glosa: "Cerdo despostado", cantidad: 40, precio: 6000, total: 240000 }] } },
  { id: "doc-f-5002", tipo: "factura", fuente: "SII", folio: "5002", fecha: "2026-05-11", periodo: "2026-05", contraparte: "Comercial El Trigo Ltda", monto: 535500, estado: "Recibida", detalle: { razonEmisor: "Comercial El Trigo Ltda", rutEmisor: "77.888.999-4", razonReceptor: RAZON_A, rutReceptor: TENANT_A_RUT, neto: 450000, iva: 85500, items: [{ glosa: "Harina sin polvos 50kg", cantidad: 30, precio: 15000, total: 450000 }] } },
  { id: "doc-f-5003", tipo: "factura", fuente: "SII", folio: "5003", fecha: "2026-05-19", periodo: "2026-05", contraparte: "Bebidas del Sur SpA", monto: 928200, estado: "Recibida", detalle: { razonEmisor: "Bebidas del Sur SpA", rutEmisor: "78.123.456-7", razonReceptor: RAZON_A, rutReceptor: TENANT_A_RUT, neto: 780000, iva: 148200, items: [{ glosa: "Bebidas y jugos surtidos", cantidad: 120, precio: 6500, total: 780000 }] } },
  { id: "doc-f-4521", tipo: "factura", fuente: "SII", folio: "4521", fecha: "2026-05-22", periodo: "2026-05", contraparte: "Distribuidora Carnes Sur SpA", monto: 714000, estado: "Sin conciliar", origen: "manual", detalle: { razonEmisor: "Distribuidora Carnes Sur SpA", rutEmisor: "76.222.333-3", razonReceptor: RAZON_A, rutReceptor: TENANT_A_RUT, neto: 600000, iva: 114000, items: [{ glosa: "Carne vacuno premium", cantidad: 50, precio: 12000, total: 600000 }] } },
  { id: "doc-f-1180", tipo: "factura", fuente: "SII", folio: "1180", fecha: "2026-05-09", periodo: "2026-05", contraparte: "Eventos Cordillera SpA", monto: 5200000, estado: "Emitida", detalle: { razonEmisor: RAZON_A, rutEmisor: TENANT_A_RUT, razonReceptor: "Eventos Cordillera SpA", rutReceptor: "76.444.555-6", neto: 4369748, iva: 830252, items: [{ glosa: "Servicio de banquetería evento corporativo", cantidad: 1, precio: 4369748, total: 4369748 }] } },
  { id: "doc-f-1181", tipo: "factura", fuente: "SII", folio: "1181", fecha: "2026-05-23", periodo: "2026-05", contraparte: "Hotel Plaza Sur", monto: 3100000, estado: "Emitida", detalle: { razonEmisor: RAZON_A, rutEmisor: TENANT_A_RUT, razonReceptor: "Hotel Plaza Sur S.A.", rutReceptor: "96.777.888-9", neto: 2605042, iva: 494958, items: [{ glosa: "Catering mensual (cena buffet)", cantidad: 1, precio: 2605042, total: 2605042 }] } },
  { id: "doc-nc-58", tipo: "nota_credito", fuente: "SII", folio: "58", fecha: "2026-05-27", periodo: "2026-05", contraparte: "Hotel Plaza Sur", monto: 420000, estado: "Emitida", detalle: { razonEmisor: RAZON_A, rutEmisor: TENANT_A_RUT, razonReceptor: "Hotel Plaza Sur S.A.", rutReceptor: "96.777.888-9", neto: 352941, iva: 67059, referencia: "Anula parcial factura 1181", items: [{ glosa: "Descuento por servicio no prestado", cantidad: 1, precio: 352941, total: 352941 }] } },
  { id: "doc-bh-312", tipo: "boleta_honorarios", fuente: "SII", folio: "312", fecha: "2026-05-15", periodo: "2026-05", contraparte: "Asesorías Contables Vera", monto: 450000, estado: "Recibida", origen: "manual", detalle: { razonEmisor: "Asesorías Contables Vera EIRL", rutEmisor: "16.789.012-3", glosa: "Asesoría contable mayo" } },
  { id: "doc-bh-313", tipo: "boleta_honorarios", fuente: "SII", folio: "313", fecha: "2026-05-20", periodo: "2026-05", contraparte: "Daniela Fuentes (diseño)", monto: 280000, estado: "Recibida", origen: "manual", detalle: { razonEmisor: "Daniela Fuentes", rutEmisor: "18.234.567-8", glosa: "Diseño de carta y menú" } },
  { id: "doc-liq-juan", tipo: "liquidacion", fuente: "Talana", folio: "L-001", fecha: "2026-05-31", periodo: "2026-05", contraparte: "Juan Pérez", monto: 700000, estado: "Pagada", detalle: { empleado: "Juan Pérez", rutEmpleado: "12.345.678-5", cargo: "Cocinero", haberes: [{ glosa: "Sueldo base", monto: 750000 }, { glosa: "Gratificación legal", monto: 100000 }], descuentos: [{ glosa: "AFP Habitat", monto: 85000 }, { glosa: "Salud Fonasa", monto: 59500 }, { glosa: "Seguro cesantía", monto: 5500 }], liquido: 700000 } },
  { id: "doc-liq-maria", tipo: "liquidacion", fuente: "Talana", folio: "L-002", fecha: "2026-05-31", periodo: "2026-05", contraparte: "María Soto", monto: 515000, estado: "Pagada", detalle: { empleado: "María Soto", rutEmpleado: "9.876.543-3", cargo: "Garzona", haberes: [{ glosa: "Sueldo base", monto: 540000 }, { glosa: "Gratificación legal", monto: 80000 }], descuentos: [{ glosa: "AFP ProVida", monto: 62000 }, { glosa: "Salud Fonasa", monto: 38000 }, { glosa: "Seguro cesantía", monto: 5000 }], liquido: 515000 } },
  { id: "doc-liq-ana", tipo: "liquidacion", fuente: "Talana", folio: "L-003", fecha: "2026-05-31", periodo: "2026-05", contraparte: "Ana Rojas", monto: 648000, estado: "Pagada", detalle: { empleado: "Ana Rojas", rutEmpleado: "15.555.444-4", cargo: "Administración", haberes: [{ glosa: "Sueldo base", monto: 680000 }, { glosa: "Gratificación legal", monto: 100000 }], descuentos: [{ glosa: "AFP Cuprum", monto: 80000 }, { glosa: "Salud Banmédica", monto: 47000 }, { glosa: "Seguro cesantía", monto: 5000 }], liquido: 648000 } },
  { id: "doc-tr-9001", tipo: "comprobante_transferencia", fuente: "Chipax", folio: "TRX-9001", fecha: "2026-05-12", periodo: "2026-05", contraparte: "Distribuidora Carnes Sur SpA", monto: 1428000, estado: "Pagado", detalle: { banco: "Banco de Chile", glosa: "Pago factura 5001", referencia: "76.222.333-3" } },
  { id: "doc-tr-9002", tipo: "comprobante_transferencia", fuente: "Chipax", folio: "TRX-9002", fecha: "2026-05-21", periodo: "2026-05", contraparte: "Bebidas del Sur SpA", monto: 928200, estado: "Pagado", detalle: { banco: "Banco de Chile", glosa: "Pago factura 5003", referencia: "78.123.456-7" } },
  { id: "doc-tr-9003", tipo: "comprobante_transferencia", fuente: "Chipax", folio: "TRX-9003", fecha: "2026-05-31", periodo: "2026-05", contraparte: "Remuneraciones mayo", monto: 1863000, estado: "Pagado", detalle: { banco: "Banco de Chile", glosa: "Pago de remuneraciones (3 empleados)" } },
  { id: "doc-ct-7011", tipo: "cartola", fuente: "Clay", folio: "MOV-7011", fecha: "2026-05-10", periodo: "2026-05", contraparte: "Eventos Cordillera SpA", monto: 5200000, estado: "Abono", detalle: { banco: "Banco de Chile", glosa: "Abono cliente — factura 1180" } },
  { id: "doc-ct-7012", tipo: "cartola", fuente: "Clay", folio: "MOV-7012", fecha: "2026-05-05", periodo: "2026-05", contraparte: "Inmobiliaria Centro", monto: 1200000, estado: "Cargo", detalle: { banco: "Banco de Chile", glosa: "Arriendo local mayo" } },
  { id: "doc-ct-7013", tipo: "cartola", fuente: "Clay", folio: "MOV-7013", fecha: "2026-05-28", periodo: "2026-05", contraparte: "Enel Distribución", monto: 340000, estado: "Cargo", detalle: { banco: "Banco de Chile", glosa: "Cuenta de electricidad" } },
  { id: "doc-cc-8801", tipo: "factura", fuente: "SII", folio: "8801", fecha: "2026-05-06", periodo: "2026-05", contraparte: "Ferretería Andes Ltda", monto: 2380000, estado: "Recibida", empresaId: "22222222-2222-4222-8222-222222222222", detalle: { razonEmisor: "Ferretería Andes Ltda", rutEmisor: "77.333.444-7", razonReceptor: "Constructora Cerros Ltda.", rutReceptor: "76.543.210-3", neto: 2000000, iva: 380000, items: [{ glosa: "Fierro, cemento y áridos", total: 2000000 }] } },
  { id: "doc-cc-990", tipo: "factura", fuente: "SII", folio: "990", fecha: "2026-05-18", periodo: "2026-05", contraparte: "Inmobiliaria del Valle", monto: 8900000, estado: "Emitida", empresaId: "22222222-2222-4222-8222-222222222222", detalle: { razonEmisor: "Constructora Cerros Ltda.", rutEmisor: "76.543.210-3", razonReceptor: "Inmobiliaria del Valle SpA", rutReceptor: "96.111.222-2", neto: 7478992, iva: 1421008, items: [{ glosa: "Obra gruesa — estado de pago N°3", total: 7478992 }] } },
  { id: "doc-cc-liq", tipo: "liquidacion", fuente: "Talana", folio: "L-101", fecha: "2026-05-31", periodo: "2026-05", contraparte: "Pedro Gómez", monto: 700000, estado: "Pagada", empresaId: "22222222-2222-4222-8222-222222222222", detalle: { empleado: "Pedro Gómez", rutEmpleado: "14.555.666-K", cargo: "Maestro de obra", haberes: [{ glosa: "Sueldo base", monto: 720000 }, { glosa: "Gratificación legal", monto: 80000 }], descuentos: [{ glosa: "AFP Modelo", monto: 60000 }, { glosa: "Salud Fonasa", monto: 35000 }, { glosa: "Seguro cesantía", monto: 5000 }], liquido: 700000 } },
  { id: "doc-cc-trx", tipo: "comprobante_transferencia", fuente: "Chipax", folio: "TRX-5501", fecha: "2026-05-14", periodo: "2026-05", contraparte: "Ferretería Andes Ltda", monto: 2380000, estado: "Pagado", empresaId: "22222222-2222-4222-8222-222222222222", detalle: { banco: "BancoEstado", glosa: "Pago factura 8801" } },
  { id: "doc-cm-7720", tipo: "factura", fuente: "SII", folio: "7720", fecha: "2026-05-08", periodo: "2026-05", contraparte: "Distribuidora Médica Sur", monto: 1547000, estado: "Recibida", empresaId: "33333333-3333-4333-8333-333333333333", detalle: { razonEmisor: "Distribuidora Médica Sur SpA", rutEmisor: "76.888.111-1", razonReceptor: "Centro Médico Salud y Vida SpA", rutReceptor: "77.999.888-6", neto: 1300000, iva: 247000, items: [{ glosa: "Insumos médicos y reactivos", total: 1300000 }] } },
  { id: "doc-cm-bh", tipo: "boleta_honorarios", fuente: "SII", folio: "415", fecha: "2026-05-25", periodo: "2026-05", contraparte: "Dr. Andrés Lillo", monto: 1200000, estado: "Recibida", empresaId: "33333333-3333-4333-8333-333333333333", origen: "manual", detalle: { razonEmisor: "Andrés Lillo Tapia", rutEmisor: "17.444.555-9", glosa: "Honorarios médicos mayo" } },
  { id: "doc-cm-liq", tipo: "liquidacion", fuente: "Talana", folio: "L-201", fecha: "2026-05-31", periodo: "2026-05", contraparte: "Carla Núñez", monto: 850000, estado: "Pagada", empresaId: "33333333-3333-4333-8333-333333333333", detalle: { empleado: "Carla Núñez", rutEmpleado: "19.222.111-0", cargo: "Enfermera", haberes: [{ glosa: "Sueldo base", monto: 900000 }, { glosa: "Gratificación legal", monto: 100000 }], descuentos: [{ glosa: "AFP Habitat", monto: 90000 }, { glosa: "Salud Banmédica", monto: 55000 }, { glosa: "Seguro cesantía", monto: 5000 }], liquido: 850000 } },
  { id: "doc-cm-ct", tipo: "cartola", fuente: "Clay", folio: "MOV-3301", fecha: "2026-05-16", periodo: "2026-05", contraparte: "Isapre Consalud", monto: 3400000, estado: "Abono", empresaId: "33333333-3333-4333-8333-333333333333", detalle: { banco: "Banco BCI", glosa: "Abono convenio Isapre" } },
];

export interface PreCierreCheck {
  id: string;
  label: string;
  resultado: "ok" | "advertencia" | "critico";
  razon?: string;
  accion?: string;
}

export const precierreChecks: PreCierreCheck[] = [
  { id: "ventas", label: "Ventas de mayo registradas (RCV ventas cuadra)", resultado: "ok" },
  { id: "compras", label: "Compras de mayo vs DTEs registrados", resultado: "ok" },
  { id: "f4521", label: "Factura folio 4521 ($714.000) en el SII pero no en Clay", resultado: "critico", razon: "El cliente no la envió a Clay.", accion: "Solicitar factura" },
  { id: "concil", label: "4 movimientos bancarios sin conciliar (sobre $500.000)", resultado: "critico", razon: "Sin documento de respaldo; uno es un abono no identificado (posible venta sin boleta).", accion: "Revisar en Clay" },
  { id: "previred", label: "Cotización Previred de Juan Pérez vs sueldo Talana", resultado: "advertencia", razon: "Cotiza sobre $836.000 con sueldo $850.000 (diferencia $14.000/mes).", accion: "Regularizar" },
  { id: "atrasos", label: "María Soto: 4 atrasos en mayo (umbral 3)", resultado: "advertencia", razon: "Supera el umbral configurado.", accion: "Revisar con cliente" },
  { id: "liq", label: "Liquidaciones de mayo emitidas (3 de 3 empleados)", resultado: "ok" },
  { id: "cotiz", label: "Cotizaciones Previred declaradas", resultado: "ok" },
  { id: "bhe", label: "Boletas de honorarios recibidas y registradas", resultado: "ok" },
  { id: "f29", label: "F29 de mayo calculado, listo para revisión", resultado: "ok" },
];

export interface MovimientoBancario {
  id: string;
  fecha: string;
  descripcion: string;
  monto: number;
  tipo: "abono" | "cargo";
  conciliado: boolean;
  documento?: string;
  parte?: string;
}

// Cartola de mayo (Clay). Incluye movimientos sin conciliar (inconsistencia #4),
// un pago en 2 transferencias que suman una factura, e ingresos (abonos).
export const conciliacion: MovimientoBancario[] = [
  { id: "m1", fecha: "10-05", descripcion: "Abono Eventos Cordillera SpA", monto: 5200000, tipo: "abono", conciliado: true, documento: "Factura emitida 1180" },
  { id: "m2", fecha: "05-05", descripcion: "Arriendo local comercial", monto: 1200000, tipo: "cargo", conciliado: false },
  { id: "m3", fecha: "12-05", descripcion: "Pago Distribuidora Carnes Sur", monto: 1428000, tipo: "cargo", conciliado: true, documento: "Factura 5001 · TRX-9001" },
  { id: "m4", fecha: "08-05", descripcion: "Transferencia sin glosa", monto: 620000, tipo: "cargo", conciliado: false },
  { id: "m5", fecha: "15-05", descripcion: "Pago Comercial El Trigo", monto: 535500, tipo: "cargo", conciliado: true, documento: "Factura 5002" },
  { id: "m6", fecha: "21-05", descripcion: "Pago Bebidas del Sur", monto: 928200, tipo: "cargo", conciliado: true, documento: "Factura 5003 · TRX-9002" },
  { id: "m7", fecha: "22-05", descripcion: "Pago Distribuidora Carnes Sur (folio 4521)", monto: 714000, tipo: "cargo", conciliado: false },
  { id: "m8", fecha: "24-05", descripcion: "Abono Hotel Plaza Sur", monto: 3100000, tipo: "abono", conciliado: true, documento: "Factura emitida 1181" },
  { id: "m9", fecha: "28-05", descripcion: "Cuenta de electricidad (Enel)", monto: 340000, tipo: "cargo", conciliado: true, documento: "Servicio básico" },
  { id: "m10", fecha: "31-05", descripcion: "Pago de remuneraciones", monto: 1863000, tipo: "cargo", conciliado: true, documento: "Liquidaciones mayo · TRX-9003" },
  { id: "m11", fecha: "18-05", descripcion: "Pago Comercializadora Pacífico", monto: 1380000, tipo: "cargo", conciliado: true, documento: "Factura 6200 · $2.380.000", parte: "1 de 2" },
  { id: "m12", fecha: "19-05", descripcion: "Pago Comercializadora Pacífico", monto: 1000000, tipo: "cargo", conciliado: true, documento: "Factura 6200 · $2.380.000", parte: "2 de 2" },
  { id: "m13", fecha: "16-05", descripcion: "Recaudación tarjetas (Transbank)", monto: 1980000, tipo: "abono", conciliado: true, documento: "Liquidación Transbank · mayo" },
  { id: "m14", fecha: "23-05", descripcion: "Ventas en efectivo (boletas semana 4)", monto: 2400000, tipo: "abono", conciliado: true, documento: "Boletas electrónicas (SII)" },
  { id: "m15", fecha: "27-05", descripcion: "Depósito no identificado", monto: 850000, tipo: "abono", conciliado: false },
];

export function getTenant(id: string): TenantSummary | undefined {
  return tenants.find((t) => t.id === id);
}
