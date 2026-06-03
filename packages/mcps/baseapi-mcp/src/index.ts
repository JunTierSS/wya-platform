import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { db } from "@wya/data-db";
import { consultarContribuyente, obtenerRcvCompras } from "./handlers";

const server = new Server(
  { name: "baseapi-mcp", version: "0.1.0" },
  { capabilities: { tools: {} } },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "consultar_contribuyente",
      description:
        "Consulta los datos del contribuyente en el SII: razón social, giro, rubro y estado. Recibe el tenant_id del cliente activo.",
      inputSchema: {
        type: "object",
        properties: {
          tenant_id: { type: "string", description: "UUID del tenant (cliente)." },
          rut: { type: "string", description: "Opcional. RUT a consultar; por defecto el del propio tenant." },
        },
        required: ["tenant_id"],
      },
    },
    {
      name: "obtener_rcv_compras",
      description:
        "Obtiene el registro de compras (RCV) del SII para un periodo: facturas recibidas de proveedores, con totales de neto, IVA y total.",
      inputSchema: {
        type: "object",
        properties: {
          tenant_id: { type: "string", description: "UUID del tenant (cliente)." },
          periodo: { type: "string", description: "Periodo en formato YYYY-MM, por ejemplo 2026-05." },
        },
        required: ["tenant_id", "periodo"],
      },
    },
  ],
}));

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const { name, arguments: args } = req.params;
  try {
    if (name === "consultar_contribuyente") {
      const result = await consultarContribuyente(db, args ?? {});
      return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
    }
    if (name === "obtener_rcv_compras") {
      const result = await obtenerRcvCompras(db, args ?? {});
      return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
    }
    throw new Error(`Tool desconocida: ${name}`);
  } catch (err) {
    return {
      content: [{ type: "text", text: `Error: ${err instanceof Error ? err.message : String(err)}` }],
      isError: true,
    };
  }
});

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("baseapi-mcp escuchando por stdio");
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
