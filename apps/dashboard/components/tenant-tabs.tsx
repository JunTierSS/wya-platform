"use client";

import { useEffect, useState } from "react";
import { documentos, type TenantDetail } from "@/lib/mock-data";
import { cn, formatCLP } from "@/lib/utils";
import { Card } from "@/components/ui";
import { LiquidacionPreview, ContratoPreview } from "@/components/doc-previews";
import { ConciliacionModal } from "@/components/conciliacion-modal";
import { IconX, IconArrowLeft, IconChevronRight } from "@/components/icons";

type Empleado = TenantDetail["rrhh"]["empleados"][number];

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
  const [concil, setConcil] = useState(false);
  const cc = detail.conciliacionResumen;
  return (
    <>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="flex items-center justify-between p-5 lg:col-span-2">
          <div>
            <h3 className="text-sm font-medium text-fg-primary">Conciliación bancaria · mayo</h3>
            <p className="mt-1 text-sm text-fg-secondary">
              {cc.conciliados} conciliados ·{" "}
              {cc.sinConciliar > 0 ? (
                <span className="font-medium text-danger-strong">{cc.sinConciliar} sin conciliar</span>
              ) : (
                <span className="font-medium text-success-strong">todo conciliado</span>
              )}
            </p>
          </div>
          {cc.detalle ? (
            <button
              onClick={() => setConcil(true)}
              className="focus-ring shrink-0 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-hover active:scale-[0.98]"
            >
              Ver conciliación
            </button>
          ) : (
            <span
              className={
                cc.sinConciliar > 0
                  ? "shrink-0 rounded-full bg-danger-soft px-2.5 py-1 text-xs font-medium text-danger-strong"
                  : "shrink-0 rounded-full bg-success-soft px-2.5 py-1 text-xs font-medium text-success-strong"
              }
            >
              {cc.sinConciliar > 0 ? "Por conciliar" : "Al día"}
            </span>
          )}
        </Card>

        <Card className="p-5 lg:col-span-2">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-medium text-fg-primary">Flujo de caja · mayo</h3>
          <div className="flex gap-4 text-xs text-fg-tertiary">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-sm bg-accent-gradient" />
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
                <div className="w-4 rounded-t bg-accent-gradient" style={{ height: `${(d.ingresos / max) * 100}%` }} />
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
      {concil && <ConciliacionModal cliente={detail.razonSocial} onClose={() => setConcil(false)} />}
    </>
  );
}

function Rrhh({ detail }: { detail: TenantDetail }) {
  const r = detail.rrhh;
  const [sel, setSel] = useState<Empleado | null>(null);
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
        <div className="mb-3 flex items-baseline justify-between gap-2">
          <h3 className="text-sm font-medium text-fg-primary">Empleados</h3>
          <span className="text-xs text-fg-tertiary">Toca un empleado para ver su ficha</span>
        </div>
        <div className="space-y-2">
          {r.empleados.map((e) => (
            <button
              key={e.rut}
              onClick={() => setSel(e)}
              className="focus-ring group flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg border border-line bg-bg-secondary px-4 py-3 text-left text-sm transition-all hover:border-prominent hover:bg-bg-tertiary hover:shadow-sm"
            >
              <div className="min-w-0">
                <span className="font-medium text-fg-primary transition-colors group-hover:text-accent">{e.nombre}</span>
                <span className="ml-2 font-mono text-xs text-fg-tertiary">{e.rut}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden text-fg-secondary sm:block">{e.cargo}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs",
                    e.atrasos > 3 ? "bg-warning-soft text-warning-strong" : "bg-bg-tertiary text-fg-tertiary",
                  )}
                >
                  {e.atrasos} atrasos
                </span>
                <span className="flex items-center gap-1 text-xs font-medium text-accent">
                  <span className="hidden sm:inline">Ver ficha</span>
                  <IconChevronRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </Card>
      {sel && <EmployeeDrawer emp={sel} empresa={detail.razonSocial} onClose={() => setSel(null)} />}
    </div>
  );
}

function EmployeeDrawer({ emp, empresa, onClose }: { emp: Empleado; empresa: string; onClose: () => void }) {
  const [vista, setVista] = useState<"detalle" | "liquidacion" | "contrato">("detalle");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const liqDoc = documentos.find((d) => d.tipo === "liquidacion" && d.contraparte === emp.nombre);
  const rows: [string, string][] = [
    ["RUT", emp.rut],
    ["Cargo", emp.cargo],
    ["Fecha de ingreso", emp.fechaIngreso],
    ["Sueldo base", formatCLP(emp.sueldoBase)],
    ["Líquido (mayo)", formatCLP(emp.liquido)],
    ["AFP", emp.afp],
    ["Salud / seguro", emp.salud],
    ["Atrasos (mayo)", String(emp.atrasos)],
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden />
      <div role="dialog" aria-modal="true" className="relative flex h-full w-full max-w-lg flex-col border-l border-line bg-bg-primary shadow-lg">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-fg-primary">{emp.nombre}</p>
            <p className="text-xs text-fg-tertiary">
              {emp.cargo} · {empresa}
            </p>
          </div>
          <button onClick={onClose} className="focus-ring rounded p-1 text-fg-tertiary transition-colors hover:text-fg-primary" aria-label="Cerrar">
            <IconX className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {vista === "detalle" ? (
            <dl className="space-y-2.5 text-sm">
              {rows.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="shrink-0 text-fg-tertiary">{k}</dt>
                  <dd className="text-right text-fg-primary">{v}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <div>
              <button
                onClick={() => setVista("detalle")}
                className="focus-ring mb-3 inline-flex items-center gap-1.5 rounded text-sm text-fg-secondary transition-colors hover:text-fg-primary"
              >
                <IconArrowLeft className="h-4 w-4" /> Volver
              </button>
              <div data-theme="light" className="overflow-hidden rounded-lg shadow-lg">
                {vista === "liquidacion" && liqDoc ? (
                  <LiquidacionPreview doc={liqDoc} />
                ) : vista === "contrato" ? (
                  <ContratoPreview emp={emp} empresa={empresa} />
                ) : null}
              </div>
            </div>
          )}
        </div>

        {vista === "detalle" && (
          <div className="flex items-center gap-2 border-t border-line p-4">
            {liqDoc && (
              <button
                onClick={() => setVista("liquidacion")}
                className="focus-ring flex-1 rounded-md border border-line px-4 py-2 text-sm text-fg-secondary transition hover:bg-bg-secondary hover:text-fg-primary active:scale-[0.98]"
              >
                Ver liquidación
              </button>
            )}
            <button
              onClick={() => setVista("contrato")}
              className="focus-ring flex-1 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-hover active:scale-[0.98]"
            >
              Ver contrato
            </button>
          </div>
        )}
      </div>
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
