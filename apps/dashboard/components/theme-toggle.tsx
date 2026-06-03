"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "dark" : "light");
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // localStorage no disponible: el toggle sigue funcionando en memoria.
    }
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="focus-ring rounded-md border border-line px-3 py-2 text-sm font-medium text-fg-primary transition hover:bg-bg-tertiary active:scale-[0.98]"
    >
      {theme === "dark" ? "Modo claro" : "Modo oscuro"}
    </button>
  );
}
