import { db, pool } from "./client";
import { seedTenantA } from "./seed";

async function main(): Promise<void> {
  console.log("Seeding Tenant A (Restaurante Sabor SpA)...");
  await seedTenantA(db);
  console.log("Seed OK.");
  await pool.end();
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
