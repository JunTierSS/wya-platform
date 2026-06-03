"use client";

import { useEffect, useState } from "react";
import { precierreChecks, type PreCierreCheck } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { IconCheck, IconX, IconAlert } from "@/components/icons";

const checks = precierreChecks;

export function PrecierreModal({ cliente, periodo, onClose }: { cliente: string; periodo: string; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const done = step >= checks.length;

  useEffect(() => {
    if (done) return;
    const t = setTimeout(() => setStep((s) => s + 1), 600);
    return () => clearTimeout(t);
  }, [step, done]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const counts = {
    ok: checks.filter((c) => c.resultado === "ok").length,
    advertencia: checks.filter((c) => c.resultado === "advertencia").length,
    critico: checks.filter((c) => c.resultado === "critico").length,
  };
  const visible = done ? checks.length : Math.min(step + 1, checks.length);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden />
      <div role="dialog" aria-modal="true" className="relative flex max-h-[85vh] w-full max-w-2xl flex-col rounded-xl border border-line bg-bg-primary shadow-lg">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div>
            <p className="text-sm font-semibold text-fg-primary">Pre-cierre · {periodo}</p>
            <p className="text-xs text-fg-tertiary">{cliente}</p>
          </div>
          <button onClick={onClose} className="focus-ring rounded p-1 text-fg-tertiary transition-colors hover:text-fg-primary" aria-label="Cerrar">
            <IconX className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {done ? (
            <Summary counts={counts} />
          ) : (
            <p className="mb-4 text-sm text-fg-secondary">
              {step === 0 ? `Iniciando pre-cierre de ${periodo}…` : "Orquestando validaciones cruzadas…"}
            </p>
          )}

          <div className="space-y-1">
            {checks.slice(0, visible).map((c, i) => (
              <CheckRow key={c.id} check={c} running={!done && i === step} />
            ))}
          </div>
        </div>

        {done && (
          <div className="flex items-center justify-end gap-2 border-t border-line px-6 py-4">
            <button onClick={onClose} className="focus-ring rounded-md border border-line px-4 py-2 text-sm text-fg-secondary transition hover:bg-bg-secondary hover:text-fg-primary active:scale-[0.98]">
              Cerrar
            </button>
            <button onClick={onClose} className="focus-ring rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-hover active:scale-[0.98]">
              Marcar mes validado
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Summary({ counts }: { counts: { ok: number; advertencia: number; critico: number } }) {
  const tone = counts.critico > 0 ? "danger" : counts.advertencia > 0 ? "warning" : "success";
  const toneClass =
    tone === "danger"
      ? "bg-danger-soft text-danger-strong"
      : tone === "warning"
        ? "bg-warning-soft text-warning-strong"
        : "bg-success-soft text-success-strong";
  const label =
    tone === "danger"
      ? "Hay acciones críticas antes de cerrar"
      : tone === "warning"
        ? "Cierre con advertencias"
        : "Listo para cerrar";
  return (
    <div className={cn("mb-4 flex items-center justify-between rounded-lg px-4 py-3", toneClass)}>
      <span className="text-sm font-medium">{label}</span>
      <span className="text-sm tabular-nums">
        {counts.ok} OK · {counts.advertencia} adv · {counts.critico} críticas
      </span>
    </div>
  );
}

function CheckRow({ check, running }: { check: PreCierreCheck; running: boolean }) {
  if (running) {
    return (
      <div className="flex items-center gap-3 px-3 py-2">
        <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-line border-t-accent" aria-hidden />
        <span className="text-sm text-fg-tertiary">{check.label}</span>
      </div>
    );
  }
  const icon =
    check.resultado === "ok" ? (
      <IconCheck className="h-4 w-4 text-success" />
    ) : check.resultado === "advertencia" ? (
      <IconAlert className="h-4 w-4 text-warning" />
    ) : (
      <IconX className="h-4 w-4 text-danger" />
    );
  return (
    <div className="flex items-start gap-3 px-3 py-2">
      <span className="mt-0.5 shrink-0">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-fg-primary">{check.label}</p>
        {check.razon && <p className="mt-0.5 text-xs text-fg-secondary">{check.razon}</p>}
      </div>
      {check.accion && (
        <button className="focus-ring shrink-0 rounded-md border border-line px-2.5 py-1 text-xs text-fg-secondary transition hover:bg-bg-secondary hover:text-fg-primary active:scale-[0.97]">
          {check.accion}
        </button>
      )}
    </div>
  );
}
