"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { documentos, tenants, TENANT_A_ID, type Documento, type DocTipo, type DocFuente } from "@/lib/mock-data";
import { cn, formatCLP } from "@/lib/utils";
import {
  IconReport,
  IconReceipt,
  IconTransfer,
  IconWallet,
  IconX,
  IconChevronRight,
  IconArrowLeft,
} from "@/components/icons";
import { FacturaPreview, LiquidacionPreview } from "@/components/doc-previews";

const TIPO_META: Record<DocTipo, { label: string; Icon: typeof IconReport }> = {
  factura: { label: "Factura", Icon: IconReport },
  nota_credito: { label: "Nota de crédito", Icon: IconReport },
  boleta_honorarios: { label: "Boleta honorarios", Icon: IconReceipt },
  liquidacion: { label: "Liquidación", Icon: IconReceipt },
  comprobante_transferencia: { label: "Transferencia", Icon: IconTransfer },
  cartola: { label: "Cartola", Icon: IconWallet },
};

const TIPOS: DocTipo[] = ["factura", "nota_credito", "boleta_honorarios", "liquidacion", "comprobante_transferencia", "cartola"];
const FUENTES: DocFuente[] = ["SII", "Talana", "Chipax", "Clay"];
const PREVIEWABLE: DocTipo[] = ["factura", "nota_credito", "liquidacion"];
const AGRUPACIONES = [
  { value: "lista", label: "Lista" },
  { value: "empresa", label: "Empresa" },
  { value: "contraparte", label: "Contraparte" },
] as const;
type Agrupar = (typeof AGRUPACIONES)[number]["value"];

const empresaIdOf = (d: Documento) => d.empresaId ?? TENANT_A_ID;
const empresaNombre = (id: string) => tenants.find((t) => t.id === id)?.razonSocial ?? "—";
const origenOf = (d: Documento) => d.origen ?? "api";
const totalEmpresas = new Set(documentos.map(empresaIdOf)).size;

export function DocumentosView() {
  const [empresa, setEmpresa] = useState<string>("todas");
  const [agrupar, setAgrupar] = useState<Agrupar>("lista");
  const [tipo, setTipo] = useState<DocTipo | "todos">("todos");
  const [fuente, setFuente] = useState<DocFuente | "todas">("todas");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<Documento | null>(null);

  const filtered = documentos.filter((d) => {
    if (empresa !== "todas" && empresaIdOf(d) !== empresa) return false;
    if (tipo !== "todos" && d.tipo !== tipo) return false;
    if (fuente !== "todas" && d.fuente !== fuente) return false;
    if (q && !`${d.folio} ${d.contraparte}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  const grupos = buildGrupos(filtered, agrupar);

  return (
    <div className="mx-auto max-w-5xl px-8 py-8">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-fg-primary">Documentos</h1>
        <p className="mt-1 text-sm text-fg-secondary">
          Mayo 2026 · {totalEmpresas} empresas · {documentos.length} documentos
        </p>
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <select
          value={empresa}
          onChange={(e) => setEmpresa(e.target.value)}
          className="focus-ring rounded-md border border-line bg-bg-secondary px-2.5 py-1.5 text-sm text-fg-primary"
        >
          <option value="todas">Todas las empresas</option>
          {tenants.map((t) => (
            <option key={t.id} value={t.id}>
              {t.razonSocial}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2 text-xs text-fg-tertiary">
          <span>Agrupar:</span>
          <div className="flex items-center gap-0.5 rounded-md border border-line p-0.5">
            {AGRUPACIONES.map((a) => (
              <button
                key={a.value}
                onClick={() => setAgrupar(a.value)}
                className={cn(
                  "focus-ring rounded px-2.5 py-1 text-xs transition-colors",
                  agrupar === a.value ? "bg-bg-tertiary font-medium text-fg-primary" : "text-fg-secondary hover:text-fg-primary",
                )}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Chip active={tipo === "todos"} onClick={() => setTipo("todos")}>
          Todos
        </Chip>
        {TIPOS.map((t) => (
          <Chip key={t} active={tipo === t} onClick={() => setTipo(t)}>
            {TIPO_META[t].label}
          </Chip>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <select
            value={fuente}
            onChange={(e) => setFuente(e.target.value as DocFuente | "todas")}
            className="focus-ring rounded-md border border-line bg-bg-secondary px-2.5 py-1.5 text-sm text-fg-secondary"
          >
            <option value="todas">Todas las fuentes</option>
            {FUENTES.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar folio o contraparte"
            className="focus-ring w-52 rounded-md border border-line bg-bg-secondary px-3 py-1.5 text-sm text-fg-primary placeholder:text-fg-tertiary"
          />
        </div>
      </div>

      <p className="mb-2 text-xs text-fg-tertiary">
        {filtered.length} resultado{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-line p-8 text-center text-sm text-fg-secondary">
          No hay documentos con esos filtros.
        </div>
      ) : (
        <div className="space-y-5">
          {grupos.map((g) => (
            <div key={g.key}>
              {g.label && (
                <div className="mb-2 flex items-center gap-2">
                  <h3 className="text-sm font-medium text-fg-primary">{g.label}</h3>
                  <span className="text-xs text-fg-tertiary">{g.docs.length}</span>
                </div>
              )}
              <div className="overflow-hidden rounded-lg border border-line">
                {g.docs.map((d, i) => (
                  <Row key={d.id} d={d} first={i === 0} onSelect={setSel} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {sel && <Drawer doc={sel} onClose={() => setSel(null)} />}
    </div>
  );
}

function buildGrupos(docs: Documento[], agrupar: Agrupar): { key: string; label: string; docs: Documento[] }[] {
  if (agrupar === "lista") return [{ key: "all", label: "", docs }];
  const map = new Map<string, Documento[]>();
  for (const d of docs) {
    const k = agrupar === "empresa" ? empresaIdOf(d) : d.contraparte;
    const arr = map.get(k);
    if (arr) arr.push(d);
    else map.set(k, [d]);
  }
  return [...map.entries()].map(([key, gdocs]) => ({
    key,
    label: agrupar === "empresa" ? empresaNombre(key) : key,
    docs: gdocs,
  }));
}

function Row({ d, first, onSelect }: { d: Documento; first: boolean; onSelect: (d: Documento) => void }) {
  const meta = TIPO_META[d.tipo];
  return (
    <button
      onClick={() => onSelect(d)}
      className={cn(
        "focus-ring flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-bg-secondary",
        !first && "border-t border-line",
      )}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-bg-tertiary text-fg-secondary">
        <meta.Icon className="h-4 w-4" />
      </div>
      <div className="w-40 shrink-0">
        <p className="truncate text-sm font-medium text-fg-primary">{meta.label}</p>
        <p className="text-xs text-fg-tertiary">
          N° {d.folio} · {d.fuente}
        </p>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm text-fg-secondary">{d.contraparte}</p>
        <p className="text-xs text-fg-tertiary">{d.fecha}</p>
      </div>
      {origenOf(d) === "manual" && (
        <span className="hidden shrink-0 rounded-full bg-info-soft px-2 py-0.5 text-xs text-info-strong sm:block">OCR</span>
      )}
      <span className="shrink-0 tabular-nums text-sm text-fg-primary">{formatCLP(d.monto)}</span>
      {d.estado && (
        <span className="hidden shrink-0 rounded-full bg-bg-tertiary px-2 py-0.5 text-xs text-fg-tertiary lg:block">
          {d.estado}
        </span>
      )}
      <IconChevronRight className="h-4 w-4 shrink-0 text-fg-tertiary" />
    </button>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "focus-ring rounded-full px-3 py-1 text-sm transition-colors",
        active ? "bg-bg-tertiary font-medium text-fg-primary" : "text-fg-secondary hover:bg-bg-secondary hover:text-fg-primary",
      )}
    >
      {children}
    </button>
  );
}

function Drawer({ doc, onClose }: { doc: Documento; onClose: () => void }) {
  const [preview, setPreview] = useState(false);
  const [escaneo, setEscaneo] = useState(false);
  const meta = TIPO_META[doc.tipo];
  const canPreview = PREVIEWABLE.includes(doc.tipo);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden />
      <div role="dialog" aria-modal="true" className="relative flex h-full w-full max-w-lg flex-col border-l border-line bg-bg-primary shadow-lg">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2.5">
            <meta.Icon className="h-4 w-4 text-fg-secondary" />
            <div>
              <p className="text-sm font-semibold text-fg-primary">
                {meta.label} N° {doc.folio}
              </p>
              <p className="text-xs text-fg-tertiary">
                {doc.fuente} · {doc.fecha}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="focus-ring rounded p-1 text-fg-tertiary transition-colors hover:text-fg-primary" aria-label="Cerrar">
            <IconX className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {preview ? (
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setPreview(false);
                    setEscaneo(false);
                  }}
                  className="focus-ring inline-flex items-center gap-1.5 rounded text-sm text-fg-secondary transition-colors hover:text-fg-primary"
                >
                  <IconArrowLeft className="h-4 w-4" /> Volver al detalle
                </button>
                <div className="flex items-center gap-2">
                  {origenOf(doc) === "manual" && (
                    <div className="flex items-center gap-0.5 rounded-md border border-line p-0.5">
                      <button
                        onClick={() => setEscaneo(false)}
                        className={cn("rounded px-2 py-0.5 text-xs transition-colors", !escaneo ? "bg-bg-tertiary font-medium text-fg-primary" : "text-fg-secondary hover:text-fg-primary")}
                      >
                        Documento
                      </button>
                      <button
                        onClick={() => setEscaneo(true)}
                        className={cn("rounded px-2 py-0.5 text-xs transition-colors", escaneo ? "bg-bg-tertiary font-medium text-fg-primary" : "text-fg-secondary hover:text-fg-primary")}
                      >
                        Escaneo
                      </button>
                    </div>
                  )}
                  <button
                    onClick={() => window.print()}
                    className="focus-ring rounded-md border border-line px-2.5 py-1 text-xs text-fg-secondary transition-colors hover:bg-bg-secondary hover:text-fg-primary"
                  >
                    Descargar PDF
                  </button>
                </div>
              </div>

              <div className="relative">
                <div data-theme="light" className={cn("overflow-hidden rounded-lg shadow-lg", escaneo && "rotate-[-0.6deg]")}>
                  {doc.tipo === "liquidacion" ? <LiquidacionPreview doc={doc} /> : <FacturaPreview doc={doc} />}
                  {escaneo && <div className="pointer-events-none absolute inset-0 bg-amber-100/25 mix-blend-multiply" aria-hidden />}
                </div>
                {escaneo && (
                  <span className="pointer-events-none absolute right-4 top-4 rotate-6 rounded border-2 border-red-400/70 px-2 py-0.5 text-xs font-bold tracking-wider text-red-500/70">
                    ESCANEADO · OCR
                  </span>
                )}
              </div>
            </div>
          ) : (
            <DetalleEstructurado doc={doc} />
          )}
        </div>

        {canPreview && !preview && (
          <div className="border-t border-line p-4">
            <button
              onClick={() => setPreview(true)}
              className="focus-ring w-full rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-hover active:scale-[0.99]"
            >
              Ver documento
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function DetalleEstructurado({ doc }: { doc: Documento }) {
  const d = doc.detalle ?? {};
  const origen =
    origenOf(doc) === "manual" ? "Subido · OCR (Claude vision)" : `Sincronizado · API (${doc.fuente})`;
  const rows: [string, string][] = [
    ["Empresa", empresaNombre(empresaIdOf(doc))],
    ["Tipo", TIPO_META[doc.tipo].label],
    ["Origen", origen],
    ["Folio", doc.folio],
    ["Fecha", doc.fecha],
    ["Período", doc.periodo],
    ["Contraparte", doc.contraparte],
    ["Monto", formatCLP(doc.monto)],
  ];
  if (doc.estado) rows.push(["Estado", doc.estado]);
  if (d.rutEmisor) rows.push(["RUT emisor", d.rutEmisor]);
  if (d.rutReceptor) rows.push(["RUT receptor", d.rutReceptor]);
  if (d.neto != null) rows.push(["Neto", formatCLP(d.neto)]);
  if (d.iva != null) rows.push(["IVA", formatCLP(d.iva)]);
  if (d.empleado) rows.push(["Empleado", d.empleado]);
  if (d.cargo) rows.push(["Cargo", d.cargo]);
  if (d.liquido != null) rows.push(["Líquido", formatCLP(d.liquido)]);
  if (d.banco) rows.push(["Banco", d.banco]);
  if (d.glosa) rows.push(["Glosa", d.glosa]);
  if (d.referencia) rows.push(["Referencia", d.referencia]);

  return (
    <dl className="space-y-2.5 text-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4">
          <dt className="shrink-0 text-fg-tertiary">{k}</dt>
          <dd className="text-right text-fg-primary">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
