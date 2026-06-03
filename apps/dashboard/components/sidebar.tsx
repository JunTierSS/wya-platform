"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconGrid, IconReport, IconBell, IconCalendar, IconSettings, IconShield, IconFolder, IconUpload } from "@/components/icons";
import { cn } from "@/lib/utils";
import { digestAlertas } from "@/lib/mock-data";

const nav = [
  { href: "/", label: "Cartera", icon: IconGrid },
  { href: "/documentos", label: "Documentos", icon: IconFolder },
  { href: "/reportes", label: "Reportes", icon: IconReport },
  { href: "/alertas", label: "Alertas", icon: IconBell, badge: digestAlertas.length },
  { href: "/calendario", label: "Calendario", icon: IconCalendar },
  { href: "/settings", label: "Ajustes", icon: IconSettings },
  { href: "/portal", label: "Portal cliente", icon: IconUpload },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-line bg-bg-primary p-3 md:flex">
      <nav className="flex flex-col gap-0.5">
        {nav.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/" || pathname.startsWith("/cliente")
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "focus-ring flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-bg-tertiary font-medium text-fg-primary"
                  : "text-fg-secondary hover:bg-bg-secondary hover:text-fg-primary",
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
              {item.badge ? (
                <span className="ml-auto rounded-full bg-danger-soft px-1.5 text-xs font-medium text-danger-strong">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-line pt-3">
        <div className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-fg-tertiary">
          <IconShield className="h-4 w-4" />
          <span>Panel DPO</span>
        </div>
      </div>
    </aside>
  );
}
