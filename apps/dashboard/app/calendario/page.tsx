import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";
import { IconCalendar } from "@/components/icons";

type Urgencia = "rojo" | "amarillo" | "verde";

const eventos: {
  evento: string;
  detalle: string;
  fecha: string;
  dias: number;
  aplica: string;
  urgencia: Urgencia;
}[] = [
  { evento: "Pago cotizaciones AFP / Salud", detalle: "Cotizaciones previsionales de mayo", fecha: "10-jun-2026", dias: 1, aplica: "Empresas con trabajadores", urgencia: "rojo" },
  { evento: "F29 — IVA + PPM", detalle: "Declaración mensual de mayo", fecha: "12-jun-2026", dias: 3, aplica: "Todos los contribuyentes", urgencia: "amarillo" },
  { evento: "Boletas de honorarios", detalle: "Retenciones de mayo", fecha: "12-jun-2026", dias: 3, aplica: "Restaurante Sabor, Constructora Cerros", urgencia: "amarillo" },
  { evento: "Previred", detalle: "Declaración y pago de mayo", fecha: "13-jun-2026", dias: 4, aplica: "Empresas con trabajadores", urgencia: "amarillo" },
  { evento: "Patentes municipales", detalle: "Segunda cuota semestral", fecha: "30-jun-2026", dias: 21, aplica: "Centro Médico Salud y Vida", urgencia: "verde" },
];

const tono: Record<Urgencia, string> = {
  rojo: "bg-danger-soft text-danger-strong",
  amarillo: "bg-warning-soft text-warning-strong",
  verde: "bg-success-soft text-success-strong",
};

function countdown(dias: number): string {
  if (dias === 0) return "hoy";
  if (dias === 1) return "en 1 día";
  return `en ${dias} días`;
}

export default function Calendario() {
  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-fg-primary">Calendario fiscal</h1>
        <p className="mt-1 text-sm text-fg-secondary">Próximos vencimientos · junio 2026</p>
      </div>

      <div className="space-y-2">
        {eventos.map((e) => (
          <Card key={e.evento} className="flex items-center gap-4 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-bg-tertiary text-fg-secondary">
              <IconCalendar className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-fg-primary">{e.evento}</p>
              <p className="mt-0.5 text-xs text-fg-tertiary">
                {e.detalle} · {e.aplica}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-sm tabular-nums text-fg-secondary">{e.fecha}</p>
              <span className={cn("mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium", tono[e.urgencia])}>
                {countdown(e.dias)}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
