import { anthropic } from "@ai-sdk/anthropic";
import { generateText, tool, type CoreMessage } from "ai";
import { z } from "zod";
import * as data from "@/lib/agent-tools";

export const runtime = "nodejs";
export const maxDuration = 30;

const SYSTEM = `Eres el asistente de WyA, una consultora contable chilena. Ayudas a un analista con el cliente activo: Restaurante Sabor SpA (RUT 77.111.111-4, rubro gastronomía), cerrando el período de mayo 2026.

Tienes tools para consultar datos del SII, Talana (RRHH/liquidaciones) y Previred. Úsalas para responder con datos concretos; nunca inventes cifras. Si detectas inconsistencias entre fuentes (por ejemplo, el sueldo en Talana vs la renta imponible declarada en Previred), dilo con claridad: nombra a la persona, los montos y la diferencia.

Responde conciso y en español chileno, citando la fuente. Si propones una acción (como enviar un correo al cliente), descríbela y pregunta si la confirma; no la ejecutes.`;

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ error: "no-key" }, { status: 503 });
  }

  let messages: CoreMessage[];
  try {
    const body = (await req.json()) as { messages?: CoreMessage[] };
    messages = body.messages ?? [];
  } catch {
    return Response.json({ error: "bad-request" }, { status: 400 });
  }

  try {
    const result = await generateText({
      model: anthropic(process.env.AGENT_MODEL ?? "claude-sonnet-4-6"),
      system: SYSTEM,
      messages,
      maxSteps: 5,
      tools: {
        consultar_contribuyente: tool({
          description: "Consulta los datos del contribuyente en el SII: razón social, giro, rubro y estado.",
          parameters: z.object({}),
          execute: async () => data.contribuyente(),
        }),
        obtener_rcv_compras: tool({
          description: "Registro de compras (RCV) del SII para un periodo (YYYY-MM): facturas recibidas y total.",
          parameters: z.object({ periodo: z.string().describe("Periodo YYYY-MM, por ejemplo 2026-05") }),
          execute: async ({ periodo }) => data.rcvCompras(periodo),
        }),
        obtener_liquidaciones: tool({
          description: "Liquidaciones de sueldo de Talana para un periodo (YYYY-MM): haberes y líquido por empleado.",
          parameters: z.object({ periodo: z.string() }),
          execute: async ({ periodo }) => data.liquidaciones(periodo),
        }),
        consultar_previred: tool({
          description: "Cotizaciones declaradas en Previred para un periodo (YYYY-MM): renta imponible por trabajador.",
          parameters: z.object({ periodo: z.string() }),
          execute: async ({ periodo }) => data.previred(periodo),
        }),
      },
    });

    const toolCalls = (result.steps ?? []).flatMap((s) =>
      (s.toolCalls ?? []).map((tc) => ({ tool: tc.toolName, label: tc.toolName, estado: "ok" as const })),
    );

    return Response.json({ content: result.text, toolCalls });
  } catch (err) {
    console.error("[/api/chat]", err);
    return Response.json(
      { error: "agent-error", detail: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
}
