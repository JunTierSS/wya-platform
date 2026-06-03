"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { tenants } from "@/lib/mock-data";
import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";
import { IconX, IconCheck } from "@/components/icons";
import { ReportePreview } from "@/components/reporte-preview";

const estados: Record<string, { label: string; tone: string; fecha?: string }> = {
  [tenants[0].id]: { label: "Enviado", tone: "bg-success-soft text-success-strong", fecha: "02-jun-2026" },
  [tenants[1].id]: { label: "Pendiente", tone: "bg-warning-soft text-warning-strong" },
  [tenants[2].id]: { label: "Pendiente", tone: "bg-warning-soft text-warning-strong" },
};

export function ReportesView() {
  const [reporte, setReporte] = useState<string | null>(null);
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
              <button
                onClick={() => setReporte(t.razonSocial)}
                className="focus-ring shrink-0 rounded-md border border-line px-3 py-1.5 text-sm text-fg-secondary transition hover:bg-bg-secondary hover:text-fg-primary active:scale-[0.98]"
              >
                {e.label === "Enviado" ? "Ver" : "Generar"}
              </button>
            </Card>
          );
        })}
      </div>

      {reporte && <ReporteModal cliente={reporte} onClose={() => setReporte(null)} />}
    </div>
  );
}

function ReporteModal({ cliente, onClose }: { cliente: string; onClose: () => void }) {
  const [email, setEmail] = useState(false);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden />
      <div role="dialog" aria-modal="true" className="relative flex max-h-[88vh] w-full max-w-2xl flex-col rounded-xl border border-line bg-bg-primary shadow-lg">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-fg-primary">Informe ejecutivo · mayo 2026</p>
            <p className="text-xs text-fg-tertiary">{cliente}</p>
          </div>
          <button onClick={onClose} className="focus-ring rounded p-1 text-fg-tertiary transition-colors hover:text-fg-primary" aria-label="Cerrar">
            <IconX className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto bg-bg-tertiary p-5">
          <div data-theme="light" className="mx-auto max-w-xl overflow-hidden rounded-lg shadow-lg">
            <ReportePreview cliente={cliente} />
          </div>
        </div>
        <div className="flex items-center justify-end gap-2 border-t border-line px-5 py-4">
          <button
            onClick={() => window.print()}
            className="focus-ring rounded-md border border-line px-4 py-2 text-sm text-fg-secondary transition hover:bg-bg-secondary hover:text-fg-primary active:scale-[0.98]"
          >
            Descargar PDF
          </button>
          <button
            onClick={() => setEmail(true)}
            className="focus-ring rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-hover active:scale-[0.98]"
          >
            Enviar por correo
          </button>
        </div>
      </div>
      {email && <EmailModal cliente={cliente} onClose={() => setEmail(false)} />}
    </div>
  );
}

function EmailModal({ cliente, onClose }: { cliente: string; onClose: () => void }) {
  const [asunto, setAsunto] = useState(`Informe ejecutivo de mayo 2026 — ${cliente}`);
  const [cuerpo, setCuerpo] = useState(
    `Hola Pedro,\n\nTe comparto el informe ejecutivo de ${cliente} correspondiente a mayo. Las ventas crecieron 12% vs abril y el flujo de caja se mantuvo positivo. Hay 2 puntos de atención: la diferencia de Previred de Juan Pérez y la factura folio 4521.\n\nQuedo atento a cualquier consulta.\n\nSaludos,\nJun — WyA`,
  );
  const [enviado, setEnviado] = useState(false);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden />
      <div role="dialog" aria-modal="true" className="relative flex max-h-[85vh] w-full max-w-lg flex-col rounded-xl border border-line bg-bg-primary shadow-lg">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <p className="text-sm font-semibold text-fg-primary">Enviar reporte por correo</p>
          <button onClick={onClose} className="focus-ring rounded p-1 text-fg-tertiary transition-colors hover:text-fg-primary" aria-label="Cerrar">
            <IconX className="h-4 w-4" />
          </button>
        </div>

        {enviado ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success-soft">
              <IconCheck className="h-6 w-6 text-success-strong" />
            </div>
            <p className="text-sm font-medium text-fg-primary">Correo enviado</p>
            <p className="text-sm text-fg-secondary">El informe se envió a pedro@restaurantesabor.cl, con copia al analista.</p>
            <button onClick={onClose} className="focus-ring mt-2 rounded-md border border-line px-4 py-2 text-sm text-fg-secondary transition hover:bg-bg-secondary hover:text-fg-primary">
              Cerrar
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              <Campo label="Para">
                <span className="text-sm text-fg-primary">Pedro Soto &lt;pedro@restaurantesabor.cl&gt;</span>
              </Campo>
              <Campo label="Asunto">
                <input
                  value={asunto}
                  onChange={(e) => setAsunto(e.target.value)}
                  className="focus-ring w-full rounded-md border border-line bg-bg-secondary px-3 py-1.5 text-sm text-fg-primary"
                />
              </Campo>
              <Campo label="Mensaje">
                <textarea
                  value={cuerpo}
                  onChange={(e) => setCuerpo(e.target.value)}
                  rows={8}
                  className="focus-ring w-full resize-none rounded-md border border-line bg-bg-secondary px-3 py-2 text-sm leading-relaxed text-fg-primary"
                />
              </Campo>
              <p className="text-xs text-fg-tertiary">Adjunto: Informe-Ejecutivo-Mayo-2026.pdf</p>
            </div>
            <div className="flex items-center justify-end gap-2 border-t border-line px-5 py-4">
              <button onClick={onClose} className="focus-ring rounded-md border border-line px-4 py-2 text-sm text-fg-secondary transition hover:bg-bg-secondary hover:text-fg-primary active:scale-[0.98]">
                Cancelar
              </button>
              <button
                onClick={() => setEnviado(true)}
                className="focus-ring rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-hover active:scale-[0.98]"
              >
                Enviar
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Campo({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1 text-xs font-medium text-fg-tertiary">{label}</p>
      {children}
    </div>
  );
}
