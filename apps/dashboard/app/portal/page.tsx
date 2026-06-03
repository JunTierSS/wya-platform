"use client";

import Link from "next/link";
import { useState } from "react";
import { IconCheck, IconUpload, IconArrowLeft } from "@/components/icons";

type Estado = "idle" | "procesando" | "ok";

const PENDIENTES = [
  {
    id: "p1",
    label: "Factura folio 4521",
    detalle: "Distribuidora Carnes Sur · aparece en el SII pero no nos llegó",
    reconocido: "Factura folio 4521 · $714.000",
  },
  {
    id: "p2",
    label: "Comprobante de pago de arriendo",
    detalle: "Mayo · para conciliar el cargo de $1.200.000",
    reconocido: "Comprobante de arriendo · $1.200.000",
  },
];

const ENTREGADOS = [
  { label: "Liquidaciones de mayo", detalle: "3 documentos · Talana" },
  { label: "Boletas de honorarios", detalle: "2 documentos · subidas con OCR" },
  { label: "Facturas de compra", detalle: "4 documentos · SII" },
];

export default function Portal() {
  const [estado, setEstado] = useState<Record<string, Estado>>({});

  function subir(id: string) {
    setEstado((s) => ({ ...s, [id]: "procesando" }));
    setTimeout(() => setEstado((s) => ({ ...s, [id]: "ok" })), 1600);
  }

  const faltan = PENDIENTES.filter((p) => (estado[p.id] ?? "idle") !== "ok").length;
  const firstPending = PENDIENTES.find((p) => (estado[p.id] ?? "idle") === "idle");

  return (
    <div className="min-h-screen bg-bg-secondary">
      <header className="border-b border-line bg-bg-primary">
        <div className="mx-auto flex max-w-lg items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-fg-primary text-[10px] font-bold text-bg-primary">
              W
            </div>
            <span className="text-sm font-medium text-fg-primary">Portal del cliente</span>
          </div>
          <Link
            href="/"
            className="focus-ring inline-flex items-center gap-1 rounded text-xs text-fg-tertiary transition-colors hover:text-fg-primary"
          >
            <IconArrowLeft className="h-3.5 w-3.5" /> Vista de analista
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-5 py-6">
        <h1 className="text-lg font-semibold text-fg-primary">Hola, Restaurante Sabor</h1>
        <p className="mt-1 text-sm text-fg-secondary">
          {faltan > 0
            ? `Para cerrar mayo te faltan ${faltan} documento${faltan === 1 ? "" : "s"}.`
            : "Listo: entregaste todos los documentos de mayo."}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-line bg-bg-primary p-4">
            <p className="text-xs text-fg-secondary">Ventas de mayo</p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-fg-primary">$18.450.000</p>
          </div>
          <div className="rounded-lg border border-line bg-bg-primary p-4">
            <p className="text-xs text-fg-secondary">Próximo vencimiento</p>
            <p className="mt-1 text-lg font-semibold text-fg-primary">F29 · en 3 días</p>
          </div>
        </div>

        <h2 className="mb-2 mt-7 text-sm font-medium text-fg-primary">Documentos pendientes</h2>
        <div className="space-y-2">
          {PENDIENTES.map((p) => {
            const st = estado[p.id] ?? "idle";
            return (
              <div key={p.id} className="rounded-lg border border-line bg-bg-primary p-4">
                {st === "ok" ? (
                  <div className="flex items-center gap-3">
                    <IconCheck className="h-5 w-5 shrink-0 text-success" />
                    <div>
                      <p className="text-sm font-medium text-fg-primary">Recibido</p>
                      <p className="text-xs text-fg-secondary">{p.reconocido}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-fg-primary">{p.label}</p>
                      <p className="mt-0.5 text-xs text-fg-tertiary">{p.detalle}</p>
                    </div>
                    <button
                      onClick={() => subir(p.id)}
                      disabled={st === "procesando"}
                      className="focus-ring shrink-0 rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-white transition hover:bg-accent-hover active:scale-[0.97] disabled:opacity-60"
                    >
                      {st === "procesando" ? "Procesando…" : "Subir"}
                    </button>
                  </div>
                )}
                {st === "procesando" && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-fg-tertiary">
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-accent" aria-hidden />
                    Procesando con OCR…
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => firstPending && subir(firstPending.id)}
          className="focus-ring mt-3 flex w-full flex-col items-center gap-2 rounded-lg border border-dashed border-line bg-bg-primary px-5 py-8 text-center transition-colors hover:border-prominent"
        >
          <IconUpload className="h-6 w-6 text-fg-tertiary" />
          <span className="text-sm text-fg-secondary">Arrastra un archivo o toca para subir una foto</span>
          <span className="text-xs text-fg-tertiary">PDF, foto o Excel · lo procesamos con OCR</span>
        </button>

        <h2 className="mb-2 mt-7 text-sm font-medium text-fg-primary">Ya entregados</h2>
        <div className="space-y-2">
          {ENTREGADOS.map((e) => (
            <div key={e.label} className="flex items-center gap-3 rounded-lg border border-line bg-bg-primary p-3">
              <IconCheck className="h-4 w-4 shrink-0 text-success" />
              <div>
                <p className="text-sm text-fg-primary">{e.label}</p>
                <p className="text-xs text-fg-tertiary">{e.detalle}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-fg-tertiary">Potenciado por WyA</p>
      </main>
    </div>
  );
}
