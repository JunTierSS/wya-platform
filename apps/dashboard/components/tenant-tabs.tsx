"use client";

import { useState } from "react";
import type { TenantDetail } from "@/lib/mock-data";
import { cn, formatCLP } from "@/lib/utils";
import { Card } from "@/components/ui";

const TABS = ["Conta", "RRHH", "Finanzas", "Comercial", "Tributario"] as const;
type Tab = (typeof TABS)[number];

export function TenantTabs({ detail }: { detail: TenantDetail }) {
  const [tab, setTab] = useState<Tab>("Finanzas");

  return (
    <div>
      <div className="mb-5 flex gap-1 border-b border-line">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              "-mb-px rounded-sm border-b-2 px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
              tab === t
                ? "border-accent font-medium text-fg-primary"
                : "border-transparent text-fg-secondary hover:text-fg-primary",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Conta" && <Conta detail={detail} />}
      {tab === "RRHH" && <Rrhh detail={detail} />}
      {tab === "Finanzas" && <Finanzas detail={detail} />}
      {tab === "Comercial" && <Comercial detail={detail} />}
      {tab === "Tributario" && <Tributario detail={detail} />}
    </div>
  );
}

function Row({ cols }: { cols: [string, string, string?] }) {
  return (
    <div className="flex items-center justify-between gap-2 text-sm">
      <span className="truncate text-fg-secondary">{cols[0]}</span>
      <span className="shrink-0 tabular-nums text-fg-primary">{cols[1]}</span>
      {cols[2] && <span className="w-16 shrink-0 text-right text-xs text-fg-tertiary">{cols[2]}</span>}
    </div>
  );
}

function Finanzas({ detail }: { detail: TenantDetail }) {
  const f = detail.finanzas;
  const max = Math.max(...f.flujo.flatMap((d) => [d.ingresos, d.egresos]));
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card className="p-5 lg:col-span-2">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-medium text-fg-primary">Flujo de caja · mayo</h3>
          <div className="flex gap-4 text-xs text-fg-tertiary">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-sm bg-accent" />
              Ingresos
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-sm bg-fg-tertiary" />
              Egresos
            </span>
          </div>
        </div>
        <div className="flex items-end justify-between gap-6">
          {f.flujo.map((d) => (
            <div key={d.dia} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-32 w-full items-end justify-center gap-1.5">
                <div className="w-4 rounded-t bg-accent" style={{ height: `${(d.ingresos / max) * 100}%` }} />
                <div className="w-4 rounded-t bg-fg-tertiary" style={{ height: `${(d.egresos / max) * 100}%` }} />
              </div>
              <span className="text-xs text-fg-tertiary">{d.dia}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="mb-3 text-sm font-medium text-fg-primary">Cuentas por cobrar</h3>
        <div className="space-y-2">
          {f.cuentasPorCobrar.map((c) => (
            <Row key={c.cliente} cols={[c.cliente, formatCLP(c.monto), `${c.dias} días`]} />
          ))}
        </div>
        <p className="mt-3 border-t border-line pt-3 text-xs text-fg-tertiary">
          DSO: <span className="font-medium text-fg-secondary">{f.dso} días</span>
        </p>
      </Card>

      <Card className="p-5">
        <h3 className="mb-3 text-sm font-medium text-fg-primary">Cuentas por pagar</h3>
        <div className="space-y-2">
          {f.cuentasPorPagar.map((c) => (
            <Row key={c.proveedor} cols={[c.proveedor, formatCLP(c.monto), c.vence]} />
          ))}
        </div>
      </Card>
    </div>
  );
}

function Rrhh({ detail }: { detail: TenantDetail }) {
  const r = detail.rrhh;
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <Card className="p-5">
        <p className="text-sm text-fg-secondary">Dotación</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-fg-primary">{r.dotacion}</p>
      </Card>
      <Card className="p-5 lg:col-span-2">
        <p className="text-sm text-fg-secondary">Costo remuneraciones · mayo</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-fg-primary">{formatCLP(r.costoRemuneraciones)}</p>
      </Card>
      <Card className="p-5 lg:col-span-3">
        <h3 className="mb-3 text-sm font-medium text-fg-primary">Empleados</h3>
        <div className="space-y-2">
          {r.empleados.map((e) => (
            <div key={e.rut} className="flex items-center justify-between border-b border-line pb-2 text-sm last:border-0 last:pb-0">
              <div>
                <span className="text-fg-primary">{e.nombre}</span>
                <span className="ml-2 font-mono text-xs text-fg-tertiary">{e.rut}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-fg-secondary">{e.cargo}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs",
                    e.atrasos > 3 ? "bg-warning-soft text-warning-strong" : "bg-bg-tertiary text-fg-tertiary",
                  )}
                >
                  {e.atrasos} atrasos
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Conta({ detail }: { detail: TenantDetail }) {
  const c = detail.conta;
  const items: [string, number][] = [
    ["Ingresos", c.ingresos],
    ["Costos", -c.costos],
    ["Gastos", -c.gastos],
    ["Utilidad neta", c.utilidad],
  ];
  return (
    <Card className="max-w-xl p-5">
      <h3 className="mb-4 text-sm font-medium text-fg-primary">Estado de resultado · mayo</h3>
      <div className="space-y-3">
        {items.map(([label, val]) => {
          const isTotal = label === "Utilidad neta";
          return (
            <div
              key={label}
              className={cn("flex items-center justify-between pb-3", isTotal ? "border-t border-line pt-3" : "border-b border-line")}
            >
              <span className={cn("text-sm", isTotal ? "font-semibold text-fg-primary" : "text-fg-secondary")}>{label}</span>
              <span
                className={cn(
                  "tabular-nums",
                  isTotal ? "text-lg font-semibold text-success-strong" : "text-fg-primary",
                )}
              >
                {formatCLP(val)}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function Comercial({ detail }: { detail: TenantDetail }) {
  const c = detail.comercial;
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card className="p-5">
        <h3 className="mb-3 text-sm font-medium text-fg-primary">Pipeline</h3>
        <div className="space-y-3">
          {c.pipeline.map((p) => (
            <div key={p.cliente} className="border-b border-line pb-3 last:border-0 last:pb-0">
              <div className="flex items-center justify-between text-sm">
                <span className="text-fg-primary">{p.cliente}</span>
                <span className="tabular-nums text-fg-primary">{formatCLP(p.monto)}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-bg-tertiary px-2 py-0.5 text-xs text-fg-tertiary">{p.etapa}</span>
                {p.riesgo && (
                  <span className="rounded-full bg-danger-soft px-2 py-0.5 text-xs text-danger-strong">{p.riesgo}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card className="p-5">
        <h3 className="mb-3 text-sm font-medium text-fg-primary">Top clientes · mayo</h3>
        <div className="space-y-3">
          {c.topClientes.map((t) => (
            <div key={t.cliente}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-fg-secondary">{t.cliente}</span>
                <span className="tabular-nums text-fg-primary">{formatCLP(t.monto)}</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-bg-tertiary">
                <div className="h-1.5 rounded-full bg-accent" style={{ width: `${t.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Tributario({ detail }: { detail: TenantDetail }) {
  const t = detail.tributario;
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <Card className="p-5">
        <p className="text-sm text-fg-secondary">F29 mayo</p>
        <p className="mt-1 text-lg font-semibold text-warning-strong">{t.f29Estado}</p>
        <p className="mt-1 text-xs text-fg-tertiary">Vence {t.f29Vence}</p>
      </Card>
      <Card className="p-5 lg:col-span-2">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-medium text-fg-primary">RCV compras · mayo</h3>
          <span className="text-sm tabular-nums text-fg-secondary">{formatCLP(t.rcvTotal)}</span>
        </div>
        <div className="space-y-2.5">
          {t.rcvCompras.map((f) => (
            <div key={f.folio} className="flex items-center justify-between gap-2 text-sm">
              <div className="flex min-w-0 items-center gap-2">
                <span className="font-mono text-xs text-fg-tertiary">#{f.folio}</span>
                <span className="truncate text-fg-secondary">{f.proveedor}</span>
                {f.folio === 4521 && (
                  <span className="shrink-0 rounded-full bg-warning-soft px-2 py-0.5 text-xs text-warning-strong">
                    No está en Clay
                  </span>
                )}
              </div>
              <span className="shrink-0 tabular-nums text-fg-primary">{formatCLP(f.total)}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
