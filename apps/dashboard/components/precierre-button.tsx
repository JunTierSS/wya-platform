"use client";

import { useState } from "react";
import { PrecierreModal } from "@/components/precierre-modal";

export function PrecierreButton({ cliente, periodo }: { cliente: string; periodo: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="focus-ring shrink-0 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-hover active:scale-[0.98]"
      >
        Pre-cierre mayo
      </button>
      {open && <PrecierreModal cliente={cliente} periodo={periodo} onClose={() => setOpen(false)} />}
    </>
  );
}
