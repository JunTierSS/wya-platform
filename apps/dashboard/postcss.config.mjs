import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Ruta absoluta al tailwind.config: Next corre con cwd en la raíz del monorepo,
// así que el plugin de PostCSS no encontraría el config por defecto.
const here = dirname(fileURLToPath(import.meta.url));

export default {
  plugins: {
    tailwindcss: { config: join(here, "tailwind.config.ts") },
    autoprefixer: {},
  },
};
