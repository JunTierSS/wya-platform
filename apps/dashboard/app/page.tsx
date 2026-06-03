import { ThemeToggle } from "@/components/theme-toggle";

const kpis = [
  { label: "Clientes", value: "1", hint: "Tenant A seedeado" },
  { label: "Compras mayo", value: "$3.605.700", hint: "4 DTEs recibidos" },
  { label: "Empleados", value: "3", hint: "Talana (mock)" },
  { label: "Proximo deadline", value: "F29 mayo", hint: "en 3 dias" },
];

const estados = [
  { label: "Al dia", color: "bg-success" },
  { label: "Advertencia", color: "bg-warning" },
  { label: "Critico", color: "bg-danger" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <header className="mb-12 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-fg-primary">WyA Unified Operations</h1>
          <p className="mt-1 text-sm text-fg-secondary">
            Sprint 1 — foundation. Design system aplicado en light y dark.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-lg border border-line bg-bg-secondary p-6">
            <p className="text-sm text-fg-secondary">{k.label}</p>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-fg-primary">{k.value}</p>
            <p className="mt-1 text-xs text-fg-tertiary">{k.hint}</p>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-sm font-medium text-fg-secondary">Semaforos</h2>
        <div className="flex gap-6">
          {estados.map((e) => (
            <div key={e.label} className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${e.color}`} aria-hidden />
              <span className="text-sm text-fg-primary">{e.label}</span>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-16 border-t border-line pt-6 text-xs text-fg-tertiary">
        Placeholder de Sprint 1. Las pantallas reales (cartera, 360, chat) llegan en Sprint 2-3.
      </footer>
    </main>
  );
}
