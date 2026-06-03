export interface AuditEntry {
  action: string;
  tenant_id?: string;
  tool?: string;
  resource_type?: string;
  resource_id?: string;
  metadata?: Record<string, unknown>;
}

// MVP: audit log a stderr, no persistido (ver docs/MVP.md). Va a stderr y no a
// stdout a propósito: los servidores MCP usan stdout para el protocolo JSON-RPC,
// cualquier escritura a stdout lo corrompe. Sprint 5: persistir en audit_log.
export const audit = {
  log(entry: AuditEntry): void {
    console.error(`[audit] ${JSON.stringify({ ...entry, ts: new Date().toISOString() })}`);
  },
};
