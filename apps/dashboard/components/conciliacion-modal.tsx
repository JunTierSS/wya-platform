"use client";

import { useEffect, useState } from "react";
import { conciliacion } from "@/lib/mock-data";
import { cn, formatCLP } from "@/lib/utils";
import { IconX, IconCheck, IconAlert } from "@/components/icons";

export function ConciliacionModal({ cliente, onClose }: { cliente: string; onClose: () => void }) {
  const [filtro, setFiltro] = useState<"todos" | "sin">("todos");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const sinConciliar = conciliacion.filter((m) => !m.conciliado).length;
  const conciliados = conciliacion.length - sinConciliar;
  const movs = filtro === "sin" ? conciliacion.filter((m) => !m.conciliado) : conciliacion;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden />
      <div role="dialog" aria-modal="true" className="relative flex max-h-[88vh] w-full max-w-3xl flex-col rounded-xl border border-line bg-bg-primary shadow-lg">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div>
            <p className="text-sm font-semibold text-fg-primary">Conciliación bancaria · mayo 2026</p>
            <p className="text-xs text-fg-tertiary">{cliente} · Banco de Chile</p>
          </div>
          <button onClick={onClose} className="focus-ring rounded p-1 text-fg-tertiary transition-colors hover:text-fg-primary" aria-label="Cerrar">
            <IconX className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-3">
          <div className="flex items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1.5 text-success-strong">
              <IconCheck className="h-4 w-4" />
              {conciliados} conciliados
            </span>
            <span className="text-fg-tertiary">·</span>
            <span className="inline-flex items-center gap-1.5 text-danger-strong">
              <IconAlert className="h-4 w-4" />
              {sinConciliar} sin conciliar
            </span>
          </div>
          <div className="flex items-center gap-0.5 rounded-md border border-line p-0.5 text-xs">
            <button
              onClick={() => setFiltro("todos")}
              className={cn("rounded px-2.5 py-1 transition-colors", filtro === "todos" ? "bg-bg-tertiary font-medium text-fg-primary" : "text-fg-secondary hover:text-fg-primary")}
            >
              Todos
            </button>
            <button
              onClick={() => setFiltro("sin")}
              className={cn("rounded px-2.5 py-1 transition-colors", filtro === "sin" ? "bg-bg-tertiary font-medium text-fg-primary" : "text-fg-secondary hover:text-fg-primary")}
            >
              Sin conciliar
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="space-y-1.5">
            {movs.map((m) => (
              <div
                key={m.id}
                className={cn("flex items-center gap-3 rounded-lg border border-line px-4 py-3", !m.conciliado && "bg-danger-soft")}
              >
                <span className="w-12 shrink-0 text-xs text-fg-tertiary">{m.fecha}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-fg-primary">{m.descripcion}</p>
                  <p className="truncate text-xs text-fg-tertiary">
                    {m.conciliado ? m.documento : "Sin documento de respaldo"}
                    {m.parte ? ` · pago ${m.parte}` : ""}
                  </p>
                </div>
                <span className={cn("shrink-0 tabular-nums text-sm", m.tipo === "abono" ? "text-success-strong" : "text-fg-primary")}>
                  {m.tipo === "abono" ? "+" : "-"}
                  {formatCLP(m.monto)}
                </span>
                {m.conciliado ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-xs text-success-strong">
                    <IconCheck className="h-3 w-3" />
                    Conciliado
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-danger-soft px-2 py-0.5 text-xs text-danger-strong">
                    <IconAlert className="h-3 w-3" />
                    Sin conciliar
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
