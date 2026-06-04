import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { getTenant, tenantADetail, tenantBDetail, tenantCDetail, TENANT_A_ID, TENANT_B_ID, TENANT_C_ID, type Alerta } from "@/lib/mock-data";
import { Card, KpiCard, SemaforoBadge, toneMap } from "@/components/ui";
import { IconArrowLeft, IconCheck } from "@/components/icons";
import { TenantTabs } from "@/components/tenant-tabs";
import { PrecierreButton } from "@/components/precierre-button";
import { cn } from "@/lib/utils";

export default async function Cliente({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const tenant = getTenant(id);
  if (!tenant) notFound();
  const detail =
    id === TENANT_A_ID ? tenantADetail : id === TENANT_B_ID ? tenantBDetail : id === TENANT_C_ID ? tenantCDetail : null;

  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      <Link href="/" className="focus-ring mb-4 inline-flex items-center gap-1.5 rounded text-sm text-fg-secondary transition-colors hover:text-fg-primary">
        <IconArrowLeft className="h-4 w-4" /> Cartera
      </Link>

      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-semibold text-fg-primary">{tenant.razonSocial}</h1>
            <SemaforoBadge tone={tenant.semaforo} />
          </div>
          <p className="mt-1 font-mono text-sm text-fg-tertiary">
            {tenant.rut} · {tenant.rubro}
          </p>
        </div>
        <PrecierreButton cliente={tenant.razonSocial} periodo="mayo 2026" />
      </div>

      {detail ? (
        <>
          <section className="mb-8 grid grid-cols-2 gap-4 2xl:grid-cols-4">
            {detail.kpis.map((k, i) => (
              <KpiCard key={k.label} {...k} className="animate-in-up" style={{ animationDelay: `${i * 60}ms` }} />
            ))}
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-sm font-medium text-fg-secondary">Puntos de atención</h2>
            {detail.alertas.length > 0 ? (
              <div className="space-y-2">
                {detail.alertas.map((a, i) => (
                  <AlertaRow key={i} a={a} className="animate-in-up" style={{ animationDelay: `${i * 60}ms` }} />
                ))}
              </div>
            ) : (
              <Card className="flex items-center gap-3 p-4 text-sm text-fg-secondary">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success-soft text-success-strong">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                Sin puntos de atención. Todo al día este mes.
              </Card>
            )}
          </section>

          <TenantTabs detail={detail} />
        </>
      ) : (
        <Card className="p-8 text-center text-sm text-fg-secondary">
          El detalle completo está disponible para Restaurante Sabor SpA en este demo.
        </Card>
      )}
    </div>
  );
}

function AlertaRow({ a, className, style }: { a: Alerta; className?: string; style?: CSSProperties }) {
  const tone = toneMap[a.severidad];
  return (
    <Card className={cn("flex items-start gap-3 p-4", className)} style={style}>
      <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", tone.dot)} aria-hidden />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-fg-primary">{a.titulo}</p>
          <span className="rounded-full bg-bg-tertiary px-1.5 py-0.5 text-xs text-fg-tertiary">{a.fuente}</span>
        </div>
        <p className="mt-1 text-sm text-fg-secondary">{a.detalle}</p>
      </div>
    </Card>
  );
}
