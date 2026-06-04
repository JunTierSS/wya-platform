import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Semaforo } from "@/lib/mock-data";
import { IconArrowUp, IconArrowDown } from "@/components/icons";
import { AnimatedNumber } from "@/components/animated-number";

export const toneMap: Record<Semaforo, { dot: string; soft: string; text: string; label: string }> = {
  verde: { dot: "bg-success", soft: "bg-success-soft", text: "text-success-strong", label: "Al día" },
  amarillo: { dot: "bg-warning", soft: "bg-warning-soft", text: "text-warning-strong", label: "Atención" },
  rojo: { dot: "bg-danger", soft: "bg-danger-soft", text: "text-danger-strong", label: "Crítico" },
};

export function Card({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div style={style} className={cn("rounded-lg border border-line bg-bg-secondary", className)}>
      {children}
    </div>
  );
}

export function StatusDot({ tone }: { tone: Semaforo }) {
  return <span className={cn("inline-block h-2 w-2 rounded-full", toneMap[tone].dot)} aria-hidden />;
}

export function SemaforoBadge({ tone, label }: { tone: Semaforo; label?: string }) {
  const t = toneMap[tone];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium", t.soft, t.text)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", t.dot, tone === "rojo" && "pulse-danger")} aria-hidden />
      {label ?? t.label}
    </span>
  );
}

export function KpiCard({
  label,
  value,
  delta,
  deltaDir,
  hint,
  className,
  style,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaDir?: "up" | "down" | "neutral";
  hint?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const dirColor =
    deltaDir === "up" ? "text-success-strong" : deltaDir === "down" ? "text-danger-strong" : "text-fg-tertiary";
  return (
    <Card className={cn("p-5", className)} style={style}>
      <p className="text-sm text-fg-secondary">{label}</p>
      <p className="mt-2 text-xl font-semibold tracking-tight tabular-nums text-fg-primary">
        <AnimatedNumber value={value} />
      </p>
      <div className="mt-1.5 flex items-center gap-1.5 text-xs">
        {delta && (
          <span className={cn("inline-flex items-center gap-0.5 font-medium", dirColor)}>
            {deltaDir === "up" && <IconArrowUp className="h-3 w-3" />}
            {deltaDir === "down" && <IconArrowDown className="h-3 w-3" />}
            {delta}
          </span>
        )}
        {hint && <span className="text-fg-tertiary">{hint}</span>}
      </div>
    </Card>
  );
}
