"use client";

import { useState } from "react";
import { chatDemo, quickPrompts, type ChatMessage, type ToolCallDemo } from "@/lib/mock-data";
import { IconSend, IconCheck } from "@/components/icons";

export function ChatSidebar() {
  const [messages, setMessages] = useState<ChatMessage[]>(chatDemo);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const userMsg: ChatMessage = { role: "user", content: trimmed };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map((m) => ({ role: m.role, content: m.content })) }),
      });
      if (!res.ok) throw new Error("sin agente en vivo");
      const reply = (await res.json()) as { content: string; toolCalls?: ToolCallDemo[] };
      setMessages((m) => [...m, { role: "assistant", content: reply.content, toolCalls: reply.toolCalls }]);
    } catch {
      // Sin ANTHROPIC_API_KEY o error del agente -> respuesta de demo (no rompe nada).
      setMessages((m) => [...m, cannedReply()]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside className="hidden w-[380px] shrink-0 flex-col border-l border-line bg-bg-primary xl:flex">
      <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-success" aria-hidden />
        <div>
          <p className="text-sm font-semibold text-fg-primary">Asistente</p>
          <p className="text-xs text-fg-tertiary">Restaurante Sabor SpA</p>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {messages.map((m, i) => (
          <ChatBubble key={i} message={m} />
        ))}
        {loading && <ThinkingBubble />}
      </div>

      <div className="border-t border-line p-3">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {quickPrompts.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => send(q)}
              className="focus-ring rounded-full border border-line px-2.5 py-1 text-xs text-fg-secondary transition hover:bg-bg-secondary hover:text-fg-primary active:scale-[0.97]"
            >
              {q}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 rounded-lg border border-line bg-bg-secondary px-3 py-2 transition focus-within:border-accent focus-within:ring-1 focus-within:ring-accent"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pregunta sobre este cliente..."
            disabled={loading}
            className="flex-1 bg-transparent text-sm text-fg-primary outline-none placeholder:text-fg-tertiary disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading}
            className="focus-ring rounded p-1 text-accent transition active:scale-95 disabled:opacity-40"
            aria-label="Enviar"
          >
            <IconSend className="h-4 w-4" />
          </button>
        </form>
      </div>
    </aside>
  );
}

function ChatBubble({ message }: { message: ChatMessage }) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-lg rounded-br-sm bg-accent px-3 py-2 text-sm text-white">
          {message.content}
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      {message.toolCalls?.map((tc, i) => (
        <div
          key={i}
          className="flex items-center gap-2 rounded-md border border-line bg-bg-secondary px-2.5 py-1.5 text-xs"
        >
          <IconCheck className="h-3.5 w-3.5 text-success" />
          <span className="font-mono text-fg-secondary">{tc.tool}</span>
          <span className="ml-auto text-fg-tertiary">{tc.ms != null ? `${tc.ms} ms` : "listo"}</span>
        </div>
      ))}
      <div className="max-w-[92%] rounded-lg rounded-bl-sm border border-line bg-bg-secondary px-3 py-2 text-sm text-fg-primary">
        <Rich content={message.content} />
      </div>
    </div>
  );
}

function Rich({ content }: { content: string }) {
  return (
    <>
      {content.split("\n").map((line, i) => (
        <p key={i} className={i > 0 ? "mt-2" : ""}>
          {line.split(/(\*\*[^*]+\*\*)/g).map((seg, j) =>
            seg.startsWith("**") && seg.endsWith("**") ? (
              <strong key={j} className="font-semibold">
                {seg.slice(2, -2)}
              </strong>
            ) : (
              <span key={j}>{seg}</span>
            ),
          )}
        </p>
      ))}
    </>
  );
}

function ThinkingBubble() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-1">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fg-tertiary" />
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fg-tertiary [animation-delay:150ms]" />
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fg-tertiary [animation-delay:300ms]" />
    </div>
  );
}

function cannedReply(): ChatMessage {
  return {
    role: "assistant",
    content:
      "Restaurante Sabor cerró mayo con **$18.450.000** en ingresos (+12% vs abril) y utilidad estimada de **$2.340.000**. El flujo se mantiene positivo en $4.2M. Hay 2 puntos a atender: la diferencia de Previred de Juan Pérez y la factura folio 4521 sin reflejar en Clay.",
    toolCalls: [
      { tool: "chipax_obtener_flujo_caja", label: "Flujo de caja", estado: "ok", ms: 380 },
      { tool: "clay_obtener_dtes", label: "DTEs", estado: "ok", ms: 510 },
    ],
  };
}
