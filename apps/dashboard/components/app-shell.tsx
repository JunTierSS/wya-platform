"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Topbar } from "@/components/topbar";
import { Sidebar } from "@/components/sidebar";
import { ChatSidebar } from "@/components/chat-sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // El portal del cliente es otra superficie: sin chrome de analista.
  if (pathname.startsWith("/portal")) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <Topbar />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>
        <ChatSidebar />
      </div>
    </div>
  );
}
