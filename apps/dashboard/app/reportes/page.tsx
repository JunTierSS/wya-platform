import { tenants } from "@/lib/mock-data";
import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";

const estados: Record<string, { label: string; tone: string; fecha?: string }> = {
  [tenants[0].id]: { label: "Enviado", tone: "bg-success-soft text-success-strong", fecha: "02-jun-2026" },
  [tenants[1].id]: { label: "Pendiente", tone: "bg-warning-soft text-warning-strong" },
  [tenants[2].id]: { label: "Pendiente", tone: "bg-warning-soft text-warning-strong" },
};

export default function Reportes() {
  const enviados = Object.values(estados).filter((e) => e.label === "Enviado").length;

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-fg-primary">Reportes mensuales</h1>
        <p className="mt-1 text-sm text-fg-secondary">
          mayo 2026 · {enviados} de {tenants.length} enviados
        </p>
      </div>

      <div className="space-y-2">
        {tenants.map((t) => {
          const e = estados[t.id];
          return (
            <Card key={t.id} className="flex items-center gap-4 p-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-fg-primary">{t.razonSocial}</p>
                <p className="mt-0.5 font-mono text-xs text-fg-tertiary">{t.rut}</p>
              </div>
              {e.fecha && <span className="hidden text-xs text-fg-tertiary sm:block">{e.fecha}</span>}
              <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-xs font-medium", e.tone)}>{e.label}</span>
              <button className="focus-ring shrink-0 rounded-md border border-line px-3 py-1.5 text-sm text-fg-secondary transition hover:bg-bg-secondary hover:text-fg-primary active:scale-[0.98]">
                {e.label === "Enviado" ? "Ver" : "Generar"}
              </button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
