import type { Config } from "tailwindcss";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Rutas absolutas: Next corre con cwd en la raíz del monorepo, así que un content
// relativo no matchea. import.meta.url da la ubicación real de este config.
const here = dirname(fileURLToPath(import.meta.url));

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    join(here, "app/**/*.{ts,tsx}"),
    join(here, "components/**/*.{ts,tsx}"),
    "apps/dashboard/app/**/*.{ts,tsx}",
    "apps/dashboard/components/**/*.{ts,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "var(--color-bg-primary)",
          secondary: "var(--color-bg-secondary)",
          tertiary: "var(--color-bg-tertiary)",
        },
        fg: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          tertiary: "var(--color-text-tertiary)",
        },
        line: {
          DEFAULT: "var(--color-border-default)",
          prominent: "var(--color-border-prominent)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          hover: "var(--color-accent-hover)",
        },
        success: {
          DEFAULT: "var(--color-success)",
          soft: "var(--color-success-soft)",
          strong: "var(--color-success-strong)",
        },
        warning: {
          DEFAULT: "var(--color-warning)",
          soft: "var(--color-warning-soft)",
          strong: "var(--color-warning-strong)",
        },
        danger: {
          DEFAULT: "var(--color-danger)",
          soft: "var(--color-danger-soft)",
          strong: "var(--color-danger-strong)",
        },
        info: {
          DEFAULT: "var(--color-info)",
          soft: "var(--color-info-soft)",
          strong: "var(--color-info-strong)",
        },
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
      },
    },
  },
  plugins: [],
};

export default config;
