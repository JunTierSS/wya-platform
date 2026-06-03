import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

// Runner raíz de toda la suite. Los alias mapean los paquetes del workspace a su
// código fuente, para poder correr los tests sin un install completo de pnpm.
const r = (p: string): string => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      { find: "@wya/data-db/testing", replacement: r("packages/data/db/src/pglite.ts") },
      { find: "@wya/data-db/constants", replacement: r("packages/data/db/src/constants.ts") },
      { find: "@wya/data-db/schema", replacement: r("packages/data/db/src/schema.ts") },
      { find: "@wya/data-db/seed", replacement: r("packages/data/db/src/seed.ts") },
      { find: "@wya/data-db", replacement: r("packages/data/db/src/index.ts") },
      { find: "@wya/mcp-shared", replacement: r("packages/mcps/shared/src/index.ts") },
      { find: "@wya/lib", replacement: r("packages/lib/src/index.ts") },
    ],
  },
  test: {
    include: ["packages/**/src/**/*.test.ts"],
  },
});
