import type { Documento } from "@/lib/mock-data";
import { formatCLP } from "@/lib/utils";

export function FacturaPreview({ doc }: { doc: Documento }) {
  const d = doc.detalle ?? {};
  const esNC = doc.tipo === "nota_credito";
  return (
    <div className="rounded-lg border border-line bg-bg-primary p-6 text-fg-primary">
      <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="text-sm font-semibold">{d.razonEmisor}</p>
          <p className="text-xs text-fg-tertiary">RUT {d.rutEmisor}</p>
          <p className="mt-1 text-xs text-fg-tertiary">Giro: comercio y servicios</p>
        </div>
        <div className="rounded-md border-2 border-danger px-4 py-2 text-center text-danger-strong">
          <p className="text-[10px] font-semibold tracking-wide">R.U.T. {d.rutEmisor}</p>
          <p className="text-sm font-bold">{esNC ? "NOTA DE CRÉDITO" : "FACTURA ELECTRÓNICA"}</p>
          <p className="text-sm font-bold">N° {doc.folio}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2 border-b border-line py-4 text-xs">
        <div>
          <span className="text-fg-tertiary">Señor(es): </span>
          {d.razonReceptor}
        </div>
        <div>
          <span className="text-fg-tertiary">RUT: </span>
          {d.rutReceptor}
        </div>
        <div>
          <span className="text-fg-tertiary">Fecha emisión: </span>
          {doc.fecha}
        </div>
        {d.referencia && (
          <div>
            <span className="text-fg-tertiary">Referencia: </span>
            {d.referencia}
          </div>
        )}
      </div>

      <table className="w-full text-xs">
        <thead>
          <tr className="text-left text-fg-tertiary">
            <th className="py-2 font-medium">Detalle</th>
            <th className="py-2 text-right font-medium">Cant.</th>
            <th className="py-2 text-right font-medium">Precio</th>
            <th className="py-2 text-right font-medium">Total</th>
          </tr>
        </thead>
        <tbody>
          {(d.items ?? []).map((it, i) => (
            <tr key={i} className="border-t border-line">
              <td className="py-2">{it.glosa}</td>
              <td className="py-2 text-right tabular-nums">{it.cantidad ?? ""}</td>
              <td className="py-2 text-right tabular-nums">{it.precio != null ? formatCLP(it.precio) : ""}</td>
              <td className="py-2 text-right tabular-nums">{formatCLP(it.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="ml-auto mt-4 w-56 space-y-1 text-sm">
        <TotalRow label="Neto" value={d.neto} />
        <TotalRow label="IVA 19%" value={d.iva} />
        <div className="flex justify-between border-t border-line pt-1 font-semibold">
          <span>Total</span>
          <span className="tabular-nums">{formatCLP(doc.monto)}</span>
        </div>
      </div>
    </div>
  );
}

function TotalRow({ label, value }: { label: string; value?: number }) {
  return (
    <div className="flex justify-between text-fg-secondary">
      <span>{label}</span>
      <span className="tabular-nums">{value != null ? formatCLP(value) : "-"}</span>
    </div>
  );
}

export function LiquidacionPreview({ doc }: { doc: Documento }) {
  const d = doc.detalle ?? {};
  const totalHaberes = (d.haberes ?? []).reduce((s, h) => s + h.monto, 0);
  const totalDesc = (d.descuentos ?? []).reduce((s, h) => s + h.monto, 0);
  return (
    <div className="rounded-lg border border-line bg-bg-primary p-6 text-fg-primary">
      <div className="border-b border-line pb-4">
        <p className="text-sm font-semibold">Liquidación de sueldo</p>
        <p className="text-xs text-fg-tertiary">Restaurante Sabor SpA · Período {doc.periodo}</p>
      </div>

      <div className="grid grid-cols-2 gap-2 border-b border-line py-4 text-xs">
        <div>
          <span className="text-fg-tertiary">Trabajador: </span>
          {d.empleado}
        </div>
        <div>
          <span className="text-fg-tertiary">RUT: </span>
          {d.rutEmpleado}
        </div>
        <div>
          <span className="text-fg-tertiary">Cargo: </span>
          {d.cargo}
        </div>
        <div>
          <span className="text-fg-tertiary">Folio: </span>
          {doc.folio}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 py-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-wide text-fg-tertiary">HABERES</p>
          <div className="space-y-1 text-sm">
            {(d.haberes ?? []).map((h, i) => (
              <Line key={i} label={h.glosa} value={h.monto} />
            ))}
            <div className="flex justify-between border-t border-line pt-1 font-medium">
              <span>Total haberes</span>
              <span className="tabular-nums">{formatCLP(totalHaberes)}</span>
            </div>
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold tracking-wide text-fg-tertiary">DESCUENTOS</p>
          <div className="space-y-1 text-sm">
            {(d.descuentos ?? []).map((h, i) => (
              <Line key={i} label={h.glosa} value={h.monto} />
            ))}
            <div className="flex justify-between border-t border-line pt-1 font-medium">
              <span>Total descuentos</span>
              <span className="tabular-nums">{formatCLP(totalDesc)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-md bg-bg-secondary px-4 py-3">
        <span className="text-sm font-semibold">Líquido a pagar</span>
        <span className="text-lg font-semibold tabular-nums text-success-strong">{formatCLP(d.liquido ?? doc.monto)}</span>
      </div>
    </div>
  );
}

function Line({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between text-fg-secondary">
      <span>{label}</span>
      <span className="tabular-nums">{formatCLP(value)}</span>
    </div>
  );
}

export function ContratoPreview({
  emp,
  empresa,
}: {
  emp: { nombre: string; rut: string; cargo: string; fechaIngreso: string; sueldoBase: number };
  empresa: string;
}) {
  return (
    <div className="rounded-lg border border-line bg-bg-primary p-6 text-fg-primary">
      <p className="text-center text-sm font-semibold tracking-wide">CONTRATO DE TRABAJO</p>
      <p className="mt-1 text-center text-xs text-fg-tertiary">Contrato indefinido</p>

      <p className="mt-5 text-sm leading-relaxed text-fg-secondary">
        En Santiago de Chile, entre <span className="font-medium text-fg-primary">{empresa}</span> (el empleador) y{" "}
        <span className="font-medium text-fg-primary">{emp.nombre}</span>, RUT {emp.rut} (el trabajador), se conviene el
        siguiente contrato de trabajo:
      </p>

      <div className="mt-4 space-y-2 text-sm">
        <ContratoRow label="Cargo" value={emp.cargo} />
        <ContratoRow label="Fecha de ingreso" value={emp.fechaIngreso} />
        <ContratoRow label="Jornada" value="45 horas semanales" />
        <ContratoRow label="Tipo de contrato" value="Indefinido" />
        <ContratoRow label="Remuneración bruta" value={`${formatCLP(emp.sueldoBase)} (sueldo base)`} />
      </div>

      <div className="mt-10 flex justify-between gap-6 text-center text-xs text-fg-tertiary">
        <div className="flex-1">
          <div className="mb-1 border-t border-line pt-1">Empleador</div>
        </div>
        <div className="flex-1">
          <div className="mb-1 border-t border-line pt-1">Trabajador</div>
        </div>
      </div>
    </div>
  );
}

function ContratoRow({ label, value }: { label: string; value: string }) {
  return (
    <p>
      <span className="text-fg-tertiary">{label}:</span> <span className="text-fg-primary">{value}</span>
    </p>
  );
}
