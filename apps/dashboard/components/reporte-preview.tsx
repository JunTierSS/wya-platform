import type { ReactNode } from "react";
import { tenantADetail } from "@/lib/mock-data";
import { formatCLP } from "@/lib/utils";

export function ReportePreview({ cliente }: { cliente: string }) {
  const d = tenantADetail;
  const nombreCorto = cliente.split(" ").slice(0, 2).join(" ");
  return (
    <div className="bg-bg-primary px-8 py-8 text-fg-primary">
      <div className="border-b border-line pb-5">
        <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-fg-tertiary">
          <span>WYA · INFORME EJECUTIVO</span>
          <span>MAYO 2026</span>
        </div>
        <h1 className="mt-4 font-serif text-2xl font-semibold">{cliente}</h1>
        <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
          Mayo fue un mes sólido para {nombreCorto}: las ventas crecieron 12% vs abril y el flujo de caja se mantuvo
          positivo en $4,2M. Hay 2 puntos de atención que detallamos a continuación.
        </p>
        <p className="mt-3 text-xs text-fg-tertiary">Analista responsable: Jun A. · jun@wya.cl</p>
      </div>

      <Section title="Resumen ejecutivo">
        <div className="grid grid-cols-2 gap-3">
          {d.kpis.map((k) => (
            <div key={k.label} className="rounded-md border border-line p-3">
              <p className="text-xs text-fg-secondary">{k.label}</p>
              <p className="mt-1 text-lg font-semibold tabular-nums">{k.value}</p>
              {k.delta && (
                <p className="text-xs text-fg-tertiary">
                  {k.delta} {k.hint}
                </p>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Cumplimiento tributario">
        <Linea label="F29 de mayo" value={`${d.tributario.f29Estado} · vence ${d.tributario.f29Vence}`} />
        <Linea label="RCV compras" value={formatCLP(d.tributario.rcvTotal)} />
        <Linea label="Previred" value="1 diferencia detectada (Juan Pérez)" />
      </Section>

      <Section title="Salud financiera">
        <Linea label="Ventas del mes" value={formatCLP(d.comercial.ventasMes)} />
        <Linea label="Flujo al cierre" value="$4.200.000" />
        <Linea label="DSO" value={`${d.finanzas.dso} días`} />
      </Section>

      <Section title="Alertas y recomendaciones">
        <div className="space-y-3">
          {d.alertas.map((a, i) => (
            <div key={i} className="border-l-2 border-line pl-3">
              <p className="text-sm font-medium text-fg-primary">{a.titulo}</p>
              <p className="mt-0.5 text-sm text-fg-secondary">{a.detalle}</p>
            </div>
          ))}
        </div>
      </Section>

      <p className="mt-8 border-t border-line pt-4 text-center text-xs text-fg-tertiary">
        Generado por WyA · Informe confidencial
      </p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-6">
      <h2 className="mb-3 font-serif text-base font-semibold">{title}</h2>
      {children}
    </div>
  );
}

function Linea({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 py-1 text-sm">
      <span className="text-fg-tertiary">{label}</span>
      <span className="text-right text-fg-primary">{value}</span>
    </div>
  );
}
