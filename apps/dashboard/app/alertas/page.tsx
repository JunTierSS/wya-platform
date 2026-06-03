import Link from "next/link";
import type { ReactNode } from "react";
import { digestAlertas, type DigestAlerta } from "@/lib/mock-data";
import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";
import { IconChevronRight } from "@/components/icons";

export default function Alertas() {
  const criticas = digestAlertas.filter((a) => a.severidad === "rojo");
  const medias = digestAlertas.filter((a) => a.severidad === "amarillo");

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-fg-primary">Alertas</h1>
        <p className="mt-1 text-sm text-fg-secondary">
          Digest de hoy — <span className="font-medium text-danger-strong">{criticas.length} críticas</span> ·{" "}
          {medias.length} medias
        </p>
      </div>

      {criticas.length > 0 && (
        <Section title="Críticas">
          {criticas.map((a, i) => (
            <AlertaItem key={i} a={a} />
          ))}
        </Section>
      )}
      {medias.length > 0 && (
        <Section title="Medias">
          {medias.map((a, i) => (
            <AlertaItem key={i} a={a} />
          ))}
        </Section>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-sm font-medium text-fg-secondary">{title}</h2>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

function AlertaItem({ a }: { a: DigestAlerta }) {
  return (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <span
          className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", a.severidad === "rojo" ? "bg-danger" : "bg-warning")}
          aria-hidden
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-medium text-fg-primary">{a.titulo}</p>
            <span className="rounded-full bg-bg-tertiary px-1.5 py-0.5 text-xs text-fg-tertiary">{a.tenant}</span>
          </div>
          <p className="mt-1 text-sm text-fg-secondary">{a.detalle}</p>
          <p className="mt-2 text-sm text-fg-primary">
            <span className="text-fg-tertiary">Acción sugerida:</span> {a.accion}
          </p>
        </div>
        <Link
          href={`/cliente/${a.tenantId}`}
          className="focus-ring shrink-0 rounded p-1 text-fg-tertiary transition-colors hover:text-accent"
          aria-label="Ver cliente"
        >
          <IconChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </Card>
  );
}
