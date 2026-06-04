"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const ACCENTS = [
  { key: "azul", label: "Azul", swatch: "linear-gradient(135deg,#3b82f6,#22d3ee)" },
  { key: "indigo", label: "Índigo", swatch: "linear-gradient(135deg,#4f46e5,#6366f1)" },
  { key: "cian", label: "Cian", swatch: "linear-gradient(135deg,#0e7490,#06b6d4)" },
  { key: "esmeralda", label: "Esmeralda", swatch: "linear-gradient(135deg,#047857,#10b981)" },
] as const;

export function AccentPicker() {
  const [accent, setAccent] = useState<string>("azul");

  useEffect(() => {
    setAccent(document.documentElement.getAttribute("data-accent") ?? "azul");
  }, []);

  function pick(key: string) {
    const root = document.documentElement;
    if (key === "azul") root.removeAttribute("data-accent");
    else root.setAttribute("data-accent", key);
    try {
      localStorage.setItem("accent", key);
    } catch {
      // sin localStorage: aplica en memoria.
    }
    setAccent(key);
  }

  return (
    <div className="hidden items-center gap-1.5 sm:flex" role="group" aria-label="Color de acento">
      {ACCENTS.map((a) => (
        <button
          key={a.key}
          type="button"
          onClick={() => pick(a.key)}
          aria-label={`Acento ${a.label}`}
          aria-pressed={accent === a.key}
          title={a.label}
          className={cn(
            "focus-ring h-5 w-5 rounded-full transition hover:scale-110 active:scale-95",
            accent === a.key
              ? "ring-2 ring-fg-primary ring-offset-2 ring-offset-bg-primary"
              : "ring-1 ring-line hover:ring-prominent",
          )}
          style={{ backgroundImage: a.swatch }}
        />
      ))}
    </div>
  );
}
