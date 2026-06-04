"use client";

import { useEffect, useLayoutEffect, useState } from "react";

// useLayoutEffect en cliente (arranca el conteo antes del paint, sin flash
// final->0); useEffect en server para no romper SSR.
const useIsomorphic = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const fmt = (n: number) => new Intl.NumberFormat("es-CL").format(Math.round(n));

// Anima de 0 al valor, SOLO para montos en pesos ("$18.450.000", "-$5.600.000").
// Cualquier otro string (o tab oculto / reduced-motion) se muestra tal cual:
// el estado en reposo siempre es el valor real, nunca un "$0" colgado.
export function AnimatedNumber({ value }: { value: string }) {
  const [display, setDisplay] = useState(value);

  useIsomorphic(() => {
    const m = value.match(/^(-?\$)([\d.]+)(.*)$/);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!m || reduce || document.hidden) {
      setDisplay(value);
      return;
    }
    const prefix = m[1];
    const suffix = m[3] ?? "";
    const target = parseInt(m[2].replace(/\./g, ""), 10);
    if (!Number.isFinite(target)) {
      setDisplay(value);
      return;
    }

    setDisplay(`${prefix}0${suffix}`);
    let raf = 0;
    let start: number | null = null;
    const tick = (t: number) => {
      if (start === null) start = t;
      const p = Math.min(1, (t - start) / 650);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(`${prefix}${fmt(target * eased)}${suffix}`);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <span>{display}</span>;
}
