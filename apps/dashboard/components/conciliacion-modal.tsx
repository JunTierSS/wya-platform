"use client";

import { useEffect, useState } from "react";
import { conciliacion } from "@/lib/mock-data";
import { cn, formatCLP } from "@/lib/utils";
import { IconX, IconCheck, IconAlert, IconChevronRight } from "@/components/icons";

export function ConciliacionModal({ cliente, onClose }: { cliente: string; onClose: () => void }) {
  const [filtro, setFiltro] = useState<"todos" | "sin">("todos");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const toggle = (key: string) =>
    setExpanded((s) => {
      const n = new Set(s);
      if (n.has(key)) n.delete(key);
      else n.add(key);
      return n;
    });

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

  type Mov = (typeof conciliacion)[number];
  type Row = { kind: "single"; mov: Mov } | { kind: "group"; key: string; parts: Mov[] };
  const rows: Row[] = [];
  const groupAt = new Map<string, number>();
  for (const m of movs) {
    if (m.parte && m.documento) {
      const at = groupAt.get(m.documento);
      if (at === undefined) {
        groupAt.set(m.documento, rows.length);
        rows.push({ kind: "group", key: m.documento, parts: [m] });
      } else {
        (rows[at] as Extract<Row, { kind: "group" }>).parts.push(m);
      }
    } else {
      rows.push({ kind: "single", mov: m });
    }
  }

  const renderMov = (m: Mov) => (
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
  );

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
            {rows.map((row) => {
              if (row.kind === "single") return renderMov(row.mov);
              if (row.parts.length === 1) return renderMov(row.parts[0]);

              const parts = row.parts;
              const total = parts.reduce((s, p) => s + p.monto, 0);
              const allOk = parts.every((p) => p.conciliado);
              const isOpen = expanded.has(row.key);
              const head = parts[0];
              const refDoc = head.documento?.split(" · ")[0] ?? "el documento";

              return (
                <div key={row.key} className="overflow-hidden rounded-lg border border-line">
                  <button
                    type="button"
                    onClick={() => toggle(row.key)}
                    aria-expanded={isOpen}
                    className="focus-ring flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-bg-secondary"
                  >
                    <IconChevronRight className={cn("h-4 w-4 shrink-0 text-fg-tertiary transition-transform duration-200", isOpen && "rotate-90")} />
                    <span className="w-9 shrink-0 text-xs text-fg-tertiary">{head.fecha}</span>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-sm text-fg-primary">
                        <span className="truncate">{head.descripcion}</span>
                        <span className="shrink-0 rounded-full border border-line px-1.5 py-0.5 text-[10px] font-medium text-fg-tertiary">
                          {parts.length} transferencias
                        </span>
                      </p>
                      <p className="truncate text-xs text-fg-tertiary">{head.documento}</p>
                    </div>
                    <span className="shrink-0 tabular-nums text-sm text-fg-primary">-{formatCLP(total)}</span>
                    {allOk ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-xs text-success-strong">
                        <IconCheck className="h-3 w-3" />
                        Conciliado
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-warning-soft px-2 py-0.5 text-xs text-warning-strong">
                        <IconAlert className="h-3 w-3" />
                        Parcial
                      </span>
                    )}
                  </button>
                  <div className={cn("grid transition-all duration-200 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
                      <div className="space-y-1 border-t border-line bg-bg-secondary py-2 pl-11 pr-4">
                        {parts.map((p) => (
                          <div key={p.id} className="flex items-center gap-3">
                            <span className="w-9 shrink-0 text-xs text-fg-tertiary">{p.fecha}</span>
                            <span className="min-w-0 flex-1 truncate text-xs text-fg-secondary">Transferencia · pago {p.parte}</span>
                            <span className="shrink-0 tabular-nums text-xs text-fg-secondary">-{formatCLP(p.monto)}</span>
                          </div>
                        ))}
                        <div className="flex items-center gap-3 border-t border-line pt-1.5">
                          <span className="w-9 shrink-0" aria-hidden />
                          <span className="min-w-0 flex-1 truncate text-xs text-fg-tertiary">Suma conciliada con {refDoc}</span>
                          <span className="shrink-0 tabular-nums text-xs font-medium text-fg-primary">-{formatCLP(total)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
