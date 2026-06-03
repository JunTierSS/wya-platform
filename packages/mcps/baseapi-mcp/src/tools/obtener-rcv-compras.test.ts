import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createTestDb, seedTenantA } from "@wya/data-db/testing";
import { TENANT_A_ID } from "@wya/data-db/constants";
import { obtenerRcvCompras } from "./obtener-rcv-compras";

let ctx: Awaited<ReturnType<typeof createTestDb>>;

beforeAll(async () => {
  ctx = await createTestDb();
  await seedTenantA(ctx.db);
});

afterAll(async () => {
  await ctx.close();
});

describe("obtener_rcv_compras", () => {
  it("devuelve las compras de mayo 2026 con totales correctos", async () => {
    const r = await obtenerRcvCompras(ctx.db, { tenant_id: TENANT_A_ID, periodo: "2026-05" });
    expect(r.compras).toHaveLength(4);
    expect(r.totales.cantidad).toBe(4);
    expect(r.totales.neto).toBe(3030000);
    expect(r.totales.iva).toBe(575700);
    expect(r.totales.total).toBe(3605700);
    expect(r.compras.map((c) => c.folio)).toContain(4521);
  });

  it("devuelve vacío para un periodo sin compras", async () => {
    const r = await obtenerRcvCompras(ctx.db, { tenant_id: TENANT_A_ID, periodo: "2026-01" });
    expect(r.compras).toHaveLength(0);
    expect(r.totales.total).toBe(0);
  });

  it("valida el formato de periodo", async () => {
    await expect(
      obtenerRcvCompras(ctx.db, { tenant_id: TENANT_A_ID, periodo: "mayo-2026" }),
    ).rejects.toThrow();
  });
});
