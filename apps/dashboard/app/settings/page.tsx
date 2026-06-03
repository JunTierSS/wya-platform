import { Card } from "@/components/ui";

const auditLog = [
  { ts: "09-jun 08:42", accion: "tool_call · consultar_previred", recurso: "Restaurante Sabor", resultado: "success" },
  { ts: "09-jun 08:41", accion: "tool_call · obtener_liquidaciones", recurso: "Restaurante Sabor", resultado: "success" },
  { ts: "08-jun 17:20", accion: "generar_reporte_mensual", recurso: "Restaurante Sabor", resultado: "success" },
  { ts: "08-jun 16:05", accion: "marcar_mes_validado", recurso: "Centro Médico", resultado: "success" },
];

export default function Ajustes() {
  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-fg-primary">Ajustes</h1>
      </div>

      <div className="space-y-5">
        <Card className="p-5">
          <h2 className="mb-3 text-sm font-medium text-fg-primary">Cuenta</h2>
          <dl className="space-y-2 text-sm">
            <Row label="Analista" value="Jun A." />
            <Row label="Email" value="jun@wya.cl" />
            <Row label="Rol" value="Analista" />
          </dl>
        </Card>

        <Card className="p-5">
          <h2 className="mb-1 text-sm font-medium text-fg-primary">Apariencia</h2>
          <p className="text-sm text-fg-secondary">
            Cambia entre claro y oscuro con el botón del topbar. La preferencia se guarda en este navegador.
          </p>
        </Card>

        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-medium text-fg-primary">Registro de auditoría</h2>
            <span className="text-xs text-fg-tertiary">Acceso restringido · DPO</span>
          </div>
          <div className="space-y-2">
            {auditLog.map((l, i) => (
              <div
                key={i}
                className="flex items-center gap-3 border-b border-line pb-2 text-sm last:border-0 last:pb-0"
              >
                <span className="w-20 shrink-0 font-mono text-xs text-fg-tertiary">{l.ts}</span>
                <span className="min-w-0 flex-1 truncate text-fg-secondary">{l.accion}</span>
                <span className="hidden text-xs text-fg-tertiary md:block">{l.recurso}</span>
                <span className="shrink-0 rounded-full bg-success-soft px-2 py-0.5 text-xs text-success-strong">
                  {l.resultado}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-fg-tertiary">{label}</dt>
      <dd className="text-fg-primary">{value}</dd>
    </div>
  );
}
