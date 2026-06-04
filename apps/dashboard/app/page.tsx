import Link from "next/link";
import { tenants } from "@/lib/mock-data";
import { Card, KpiCard, SemaforoBadge, StatusDot } from "@/components/ui";
import { IconChevronRight } from "@/components/icons";

const globalKpis = [
  { label: "Clientes en cartera", value: "3", hint: "1 nuevo este mes" },
  { label: "Con alertas críticas", value: "1", hint: "Constructora Cerros" },
  { label: "Próximo deadline", value: "F29 mayo", delta: "en 3 días", deltaDir: "neutral" as const },
  { label: "Reportes enviados", value: "1 / 3", hint: "mayo 2026" },
];

const indicadores = [
  { key: "conta", label: "Conta" },
  { key: "rrhh", label: "RRHH" },
  { key: "finanzas", label: "Fin." },
  { key: "tributario", label: "Trib." },
] as const;

export default function Cartera() {
  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-fg-primary">Cartera de clientes</h1>
        <p className="mt-1 text-sm text-fg-secondary">3 clientes · sincronizado hace 2h</p>
      </div>

      <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {globalKpis.map((k, i) => (
          <KpiCard key={k.label} {...k} className="animate-in-up" style={{ animationDelay: `${i * 60}ms` }} />
        ))}
      </section>

      <div className="mb-4 flex items-center gap-2">
        <button className="focus-ring rounded-md bg-bg-tertiary px-3 py-1.5 text-sm font-medium text-fg-primary">Todos</button>
        <button className="focus-ring rounded-md px-3 py-1.5 text-sm text-fg-secondary transition-colors hover:bg-bg-secondary">
          Críticos
        </button>
        <button className="focus-ring rounded-md px-3 py-1.5 text-sm text-fg-secondary transition-colors hover:bg-bg-secondary">
          Al día
        </button>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
        {tenants.map((t, i) => (
          <Link
            key={t.id}
            href={`/cliente/${t.id}`}
            className="focus-ring group rounded-lg animate-in-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <Card className="p-5 transition duration-200 group-hover:-translate-y-0.5 group-hover:border-prominent group-hover:shadow-lg group-active:scale-[0.99]">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 title={t.razonSocial} className="line-clamp-2 font-semibold text-fg-primary transition-colors group-hover:text-accent">
                    {t.razonSocial}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-fg-tertiary">{t.rut}</p>
                </div>
                <SemaforoBadge tone={t.semaforo} />
              </div>
              <p className="mt-1 text-xs text-fg-secondary">{t.rubro}</p>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                <div className="flex gap-3">
                  {indicadores.map((ind) => (
                    <div key={ind.key} className="flex items-center gap-1.5">
                      <StatusDot tone={t.indicadores[ind.key]} />
                      <span className="text-xs text-fg-tertiary">{ind.label}</span>
                    </div>
                  ))}
                </div>
                <IconChevronRight className="h-4 w-4 text-fg-tertiary transition-colors group-hover:text-accent" />
              </div>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
