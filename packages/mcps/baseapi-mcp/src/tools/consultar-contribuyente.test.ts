import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createTestDb, seedTenantA } from "@wya/data-db/testing";
import { TENANT_A_ID } from "@wya/data-db/constants";
import { consultarContribuyente } from "./consultar-contribuyente";

let ctx: Awaited<ReturnType<typeof createTestDb>>;

beforeAll(async () => {
  ctx = await createTestDb();
  await seedTenantA(ctx.db);
});

afterAll(async () => {
  await ctx.close();
});

describe("consultar_contribuyente", () => {
  it("devuelve el contribuyente del Tenant A", async () => {
    const r = await consultarContribuyente(ctx.db, { tenant_id: TENANT_A_ID });
    expect(r.razon_social).toBe("Restaurante Sabor SpA");
    expect(r.rut).toBe("77.111.111-4");
    expect(r.rubro).toBe("gastronomia");
    expect(r.estado).toBe("active");
  });

  it("valida el input: tenant_id es obligatorio", async () => {
    await expect(consultarContribuyente(ctx.db, {})).rejects.toThrow();
  });

  it("lanza si el tenant no existe", async () => {
    await expect(
      consultarContribuyente(ctx.db, { tenant_id: "22222222-2222-4222-8222-222222222222" }),
    ).rejects.toThrow(/no encontrado/);
  });
});
