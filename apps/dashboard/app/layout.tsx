import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Topbar } from "@/components/topbar";
import { Sidebar } from "@/components/sidebar";
import { ChatSidebar } from "@/components/chat-sidebar";

export const metadata: Metadata = {
  title: "WyA Unified Operations",
  description: "Dashboard AI-native para consultoras contables chilenas",
};

const themeInit = `(function(){try{var t=localStorage.getItem('theme')||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <div className="flex h-screen flex-col overflow-hidden">
          <Topbar />
          <div className="flex min-h-0 flex-1">
            <Sidebar />
            <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>
            <ChatSidebar />
          </div>
        </div>
      </body>
    </html>
  );
}
