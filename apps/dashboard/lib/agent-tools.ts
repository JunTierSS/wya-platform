import { tenantADetail, liquidacionesMayo, previredMayo, TENANT_A_RUT } from "@/lib/mock-data";

// Funciones que alimentan los tools del agente. Leen del mock-data (misma fuente
// que la UI). El path real (baseapi-mcp -> Postgres) queda para un sprint siguiente.

export function contribuyente() {
  return {
    rut: TENANT_A_RUT,
    razon_social: "Restaurante Sabor SpA",
    giro: "Restaurantes y servicios de comida",
    rubro: "gastronomia",
    estado: "Activo",
    fecha_inicio_actividades: "2019-03-01",
  };
}

export function rcvCompras(periodo: string) {
  if (periodo !== "2026-05") {
    return { periodo, compras: [], totales: { total: 0, cantidad: 0 } };
  }
  const compras = tenantADetail.tributario.rcvCompras.map((c) => ({
    folio: c.folio,
    proveedor: c.proveedor,
    total: c.total,
  }));
  return {
    periodo,
    compras,
    totales: { total: tenantADetail.tributario.rcvTotal, cantidad: compras.length },
  };
}

export function liquidaciones(periodo: string) {
  return { periodo, liquidaciones: liquidacionesMayo };
}

export function previred(periodo: string) {
  return { periodo, cotizaciones: previredMayo };
}
