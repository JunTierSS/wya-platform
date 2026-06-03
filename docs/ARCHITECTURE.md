# ARCHITECTURE.md

**Proyecto:** WyA Unified Operations Platform
**Versión:** 1.0
**Acompaña a:** PRD v0.2

---

## 1. Principios de arquitectura

Diseño guiado por 6 principios no negociables:

1. **Modular sobre monolítico.** Cada dominio (data sources, agente, dashboard, reportes) es un paquete independiente con boundaries explícitos.
2. **Multi-tenant desde el primer commit.** Ninguna tabla, ninguna query, ninguna feature sin `tenant_id`. RLS en Postgres como red de seguridad.
3. **Privacy by design.** Cada decisión técnica considera Ley 21.719 antes que conveniencia. Cifrado, audit, minimización, retención por defecto.
4. **Idempotente y reentable.** Cada operación (sync, query, action) puede ejecutarse N veces sin efectos colaterales. Errores se reintentan, nunca explotan silenciosos.
5. **Explícito sobre implícito.** Tipos estrictos. Configuraciones declarativas. Decisiones de diseño documentadas in-code, no en la cabeza del autor.
6. **Reversible cuando se pueda.** Acciones de write se confirman humanamente y se loggean para audit. Lo crítico tiene undo.

## 2. Estructura del monorepo

Stack: **pnpm workspaces** + **TypeScript** + **Turborepo** para builds incrementales.

```
wya-platform/
├── apps/
│   ├── dashboard/              # Next.js 15 frontend
│   ├── backend/                # Fastify API + orchestration
│   └── workers/                # BullMQ sync workers (proceso aparte)
├── packages/
│   ├── mcps/
│   │   ├── baseapi-mcp/        # MCP server: SII, Previred, Tesorería
│   │   ├── talana-mcp/         # MCP server: Talana
│   │   ├── chipax-mcp/         # MCP server: Chipax
│   │   ├── zoho-mcp/           # MCP server: Zoho CRM (read + actions)
│   │   ├── clay-mcp/           # MCP server: Clay (wrapper sobre oficial)
│   │   └── shared/             # Tipos compartidos entre MCPs
│   ├── domain/
│   │   ├── tenants/            # Lógica de negocio multi-tenant
│   │   ├── agents/             # System prompts, tool registry, evals
│   │   ├── reports/            # Generación de reportes (PDFs, emails)
│   │   ├── alerts/             # Detector de anomalías + calendario fiscal
│   │   └── audit/              # Audit log + ARCO endpoints
│   ├── data/
│   │   ├── db/                 # Drizzle schema + migrations + queries
│   │   ├── vault/              # Vault wrapper sobre AWS Secrets Manager
│   │   └── cache/              # Redis wrapper
│   ├── ui/                     # Design system: componentes React shadcn-based
│   └── lib/                    # Utilidades comunes (chilean-rut, fiscal-calendar, formatters)
├── tools/                      # Scripts de seed, evals, migrations
└── docs/                       # PRD, ARCHITECTURE, DESIGN-SYSTEM
```

## 3. Reglas de dependencia entre paquetes

Las dependencias fluyen de abajo hacia arriba, nunca al revés. Reglas estrictas (validadas por ESLint + dependency-cruiser):

```
apps     →  domain  →  data
              ↓          ↑
              mcps    ────┘
              ↓
              lib
              ↑
              ui  (sólo apps)
```

Lo que esto significa:

- `domain` no importa de `apps`. Si lo hace, el diseño está roto.
- `mcps` no conocen el dominio, solo exponen tools genéricas.
- `data` no conoce nada del negocio.
- `ui` solo lo consume `apps/dashboard`.

Cualquier import que cruce capas en sentido contrario falla el build.

## 4. Schema de la base de datos

PostgreSQL 16 con Row-Level Security. Schemas organizados por dominio.

### 4.1 Schema: `tenants` (multi-tenancy core)

```sql
-- Tabla raíz: cada cliente final de WyA es un tenant
CREATE TABLE tenants (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rut             VARCHAR(12) NOT NULL UNIQUE,
  razon_social    VARCHAR(255) NOT NULL,
  giro            VARCHAR(255),
  rubro           VARCHAR(100),         -- gastronomia, construccion, salud, etc
  fecha_inicio    DATE NOT NULL,
  status          VARCHAR(20) NOT NULL DEFAULT 'active',  -- active, paused, churned
  wya_pro_enabled BOOLEAN NOT NULL DEFAULT false,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Conexiones de cada tenant a cada plataforma externa
CREATE TABLE platform_connections (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
  platform        VARCHAR(50) NOT NULL,  -- clay, talana, chipax, zoho, baseapi
  vault_key       VARCHAR(255) NOT NULL,  -- referencia al secret en el vault
  status          VARCHAR(20) NOT NULL DEFAULT 'active',
  last_health_check TIMESTAMPTZ,
  config          JSONB,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(tenant_id, platform)
);

-- Asignación de analistas WyA a tenants
CREATE TABLE tenant_assignments (
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  user_id         UUID NOT NULL REFERENCES users(id),
  role            VARCHAR(20) NOT NULL DEFAULT 'analyst', -- analyst, lead, viewer
  assigned_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (tenant_id, user_id)
);
```

### 4.2 Schema: `users` (analistas WyA + clientes finales si tienen acceso)

```sql
CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email           VARCHAR(255) NOT NULL UNIQUE,
  full_name       VARCHAR(255) NOT NULL,
  user_type       VARCHAR(20) NOT NULL,  -- wya_analyst, wya_admin, client_user
  tenant_id       UUID REFERENCES tenants(id),  -- solo para client_user
  status          VARCHAR(20) NOT NULL DEFAULT 'active',
  last_login_at   TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### 4.3 Schema: `synced_data` (data extraída de plataformas externas)

Tablas con un patrón consistente: siempre `tenant_id`, siempre `external_id` (para upsert idempotente), siempre `source_platform`, siempre `synced_at`.

```sql
-- Empleados (de Talana)
CREATE TABLE empleados (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  external_id     VARCHAR(100) NOT NULL,
  source_platform VARCHAR(50) NOT NULL,
  rut             VARCHAR(12) NOT NULL,
  nombre          VARCHAR(255) NOT NULL,
  cargo           VARCHAR(100),
  sueldo_base     INTEGER,
  fecha_ingreso   DATE,
  fecha_termino   DATE,
  status          VARCHAR(20),
  raw_data        JSONB,         -- payload original por si necesitamos un campo no modelado
  synced_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(tenant_id, source_platform, external_id)
);
CREATE INDEX idx_empleados_tenant ON empleados(tenant_id);
CREATE INDEX idx_empleados_rut ON empleados(tenant_id, rut);

-- Liquidaciones (de Talana)
CREATE TABLE liquidaciones (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  external_id     VARCHAR(100) NOT NULL,
  source_platform VARCHAR(50) NOT NULL,
  empleado_rut    VARCHAR(12) NOT NULL,
  periodo         VARCHAR(7) NOT NULL,  -- YYYY-MM
  haberes         INTEGER NOT NULL,
  descuentos      INTEGER NOT NULL,
  liquido         INTEGER NOT NULL,
  detalle         JSONB,
  raw_data        JSONB,
  synced_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(tenant_id, source_platform, external_id)
);
CREATE INDEX idx_liquidaciones_periodo ON liquidaciones(tenant_id, periodo);

-- DTEs / Facturas (de Clay y SII via BaseAPI)
CREATE TABLE dtes (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  external_id     VARCHAR(100) NOT NULL,
  source_platform VARCHAR(50) NOT NULL,
  tipo_dte        INTEGER NOT NULL,  -- 33 factura, 34 exenta, 39 boleta, etc
  folio           BIGINT NOT NULL,
  fecha_emision   DATE NOT NULL,
  periodo         VARCHAR(7) NOT NULL,
  rut_emisor      VARCHAR(12) NOT NULL,
  rut_receptor    VARCHAR(12) NOT NULL,
  razon_social_contraparte VARCHAR(255),
  monto_neto      INTEGER NOT NULL,
  monto_iva       INTEGER NOT NULL,
  monto_total     INTEGER NOT NULL,
  direccion       VARCHAR(10) NOT NULL, -- 'emitido' o 'recibido'
  raw_data        JSONB,
  synced_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(tenant_id, source_platform, external_id)
);
CREATE INDEX idx_dtes_periodo ON dtes(tenant_id, periodo, direccion);

-- Movimientos bancarios (de Clay y Chipax)
CREATE TABLE movimientos_bancarios (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  external_id     VARCHAR(100) NOT NULL,
  source_platform VARCHAR(50) NOT NULL,
  banco           VARCHAR(50) NOT NULL,
  cuenta          VARCHAR(50) NOT NULL,
  fecha           DATE NOT NULL,
  descripcion     VARCHAR(500),
  monto           INTEGER NOT NULL,
  tipo            VARCHAR(20) NOT NULL,  -- credito, debito
  conciliado      BOOLEAN NOT NULL DEFAULT false,
  raw_data        JSONB,
  synced_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(tenant_id, source_platform, external_id)
);
CREATE INDEX idx_movimientos_fecha ON movimientos_bancarios(tenant_id, fecha);

-- Cuentas por pagar / cobrar (de Chipax)
CREATE TABLE cuentas_corrientes (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  external_id     VARCHAR(100) NOT NULL,
  source_platform VARCHAR(50) NOT NULL,
  tipo            VARCHAR(20) NOT NULL,  -- por_pagar, por_cobrar
  rut_contraparte VARCHAR(12) NOT NULL,
  razon_social    VARCHAR(255),
  fecha_emision   DATE NOT NULL,
  fecha_vencimiento DATE NOT NULL,
  monto_pendiente INTEGER NOT NULL,
  monto_original  INTEGER NOT NULL,
  status          VARCHAR(20),
  raw_data        JSONB,
  synced_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(tenant_id, source_platform, external_id)
);

-- CRM data (de Zoho)
CREATE TABLE crm_contactos (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  external_id     VARCHAR(100) NOT NULL,
  source_platform VARCHAR(50) NOT NULL DEFAULT 'zoho',
  nombre          VARCHAR(255),
  email           VARCHAR(255),
  telefono        VARCHAR(50),
  cargo           VARCHAR(100),
  rol_principal   BOOLEAN DEFAULT false,
  raw_data        JSONB,
  synced_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(tenant_id, source_platform, external_id)
);

-- Cotizaciones Previred (sensible - tratamiento separado)
CREATE TABLE previred_cotizaciones (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  empleado_rut    VARCHAR(12) NOT NULL,
  periodo         VARCHAR(7) NOT NULL,
  institucion     VARCHAR(100),  -- AFP, Isapre, AFC, Mutual
  monto_cotizado  INTEGER NOT NULL,
  dias_trabajados INTEGER,
  renta_imponible INTEGER,
  raw_data        JSONB,
  synced_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(tenant_id, empleado_rut, periodo, institucion)
);
```

### 4.4 Schema: `operations` (estado del trabajo del analista)

```sql
-- Estado de sincronización por (tenant, platform, recurso)
CREATE TABLE sync_status (
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  source          VARCHAR(100) NOT NULL,  -- ej: clay.movimientos
  last_sync_at    TIMESTAMPTZ,
  next_sync_at    TIMESTAMPTZ,
  status          VARCHAR(20) NOT NULL,   -- success, failed, in_progress, paused
  records_synced INTEGER,
  error_message   TEXT,
  retry_count     INTEGER DEFAULT 0,
  PRIMARY KEY (tenant_id, source)
);

-- Estado de cierre por (tenant, periodo)
CREATE TABLE cierres_mensuales (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  periodo         VARCHAR(7) NOT NULL,
  status          VARCHAR(20) NOT NULL,  -- pendiente, validado, cerrado
  validated_at    TIMESTAMPTZ,
  validated_by    UUID REFERENCES users(id),
  notas           TEXT,
  UNIQUE(tenant_id, periodo)
);

-- Anomalías detectadas
CREATE TABLE anomalias (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  tipo            VARCHAR(50) NOT NULL,
  severidad       VARCHAR(20) NOT NULL,  -- critica, media, menor
  descripcion     TEXT NOT NULL,
  contexto        JSONB,
  detected_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  resolved_at     TIMESTAMPTZ,
  resolved_by     UUID REFERENCES users(id),
  resolution_notes TEXT
);
CREATE INDEX idx_anomalias_pending ON anomalias(tenant_id, resolved_at) WHERE resolved_at IS NULL;

-- Conversaciones del chat con Claude
CREATE TABLE chat_sessions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  user_id         UUID NOT NULL REFERENCES users(id),
  started_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_message_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE chat_messages (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id      UUID NOT NULL REFERENCES chat_sessions(id),
  tenant_id       UUID NOT NULL,
  role            VARCHAR(20) NOT NULL,  -- user, assistant, tool
  content         TEXT NOT NULL,
  tool_calls      JSONB,
  tokens_input    INTEGER,
  tokens_output   INTEGER,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### 4.5 Schema: `audit` (compliance Ley 21.719)

```sql
-- Audit log inmutable: append-only, retención 5 años
CREATE TABLE audit_log (
  id              BIGSERIAL PRIMARY KEY,
  timestamp       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  tenant_id       UUID,
  user_id         UUID,
  action          VARCHAR(100) NOT NULL,
  resource_type   VARCHAR(50),
  resource_id     VARCHAR(100),
  metadata        JSONB,
  ip_address      INET,
  user_agent      TEXT,
  result          VARCHAR(20) NOT NULL  -- success, failure, denied
);
CREATE INDEX idx_audit_tenant_time ON audit_log(tenant_id, timestamp DESC);
CREATE INDEX idx_audit_user_time ON audit_log(user_id, timestamp DESC);

-- Reglas de retención por tabla
CREATE TABLE retention_policies (
  table_name      VARCHAR(100) PRIMARY KEY,
  retention_days  INTEGER NOT NULL,
  legal_basis     TEXT,
  last_purge_at   TIMESTAMPTZ
);

-- Solicitudes ARCO de titulares
CREATE TABLE arco_requests (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID REFERENCES tenants(id),
  titular_rut     VARCHAR(12) NOT NULL,
  titular_email   VARCHAR(255),
  request_type    VARCHAR(50) NOT NULL,  -- acceso, rectificacion, cancelacion, oposicion, portabilidad
  status          VARCHAR(20) NOT NULL DEFAULT 'received',
  description     TEXT,
  received_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  resolved_at     TIMESTAMPTZ,
  resolution      TEXT
);

-- Consentimientos otorgados por cada tenant
CREATE TABLE consentimientos (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id       UUID NOT NULL REFERENCES tenants(id),
  tipo_tratamiento VARCHAR(100) NOT NULL,
  consentido      BOOLEAN NOT NULL,
  fecha_consentimiento TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  fecha_revocacion TIMESTAMPTZ,
  evidencia_url   TEXT,
  version_politica VARCHAR(20)
);

-- Brechas de seguridad (notificación 72h obligatoria)
CREATE TABLE security_incidents (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  detected_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  severity        VARCHAR(20) NOT NULL,
  description     TEXT NOT NULL,
  tenants_affected UUID[],
  data_categories TEXT[],
  notified_apdp_at TIMESTAMPTZ,
  notified_titulares_at TIMESTAMPTZ,
  resolved_at     TIMESTAMPTZ
);
```

## 5. Row-Level Security policies

Toda tabla con `tenant_id` lleva RLS activado. Las policies se aplican según contexto de sesión.

```sql
-- Pattern aplicado a TODA tabla con tenant_id
ALTER TABLE dtes ENABLE ROW LEVEL SECURITY;

-- El usuario solo ve filas de tenants donde está asignado
CREATE POLICY tenant_isolation_select ON dtes
  FOR SELECT
  USING (
    tenant_id IN (
      SELECT tenant_id FROM tenant_assignments
      WHERE user_id = current_setting('app.current_user_id')::UUID
    )
  );

-- Para writes, validar rol
CREATE POLICY tenant_isolation_insert ON dtes
  FOR INSERT
  WITH CHECK (
    tenant_id IN (
      SELECT tenant_id FROM tenant_assignments
      WHERE user_id = current_setting('app.current_user_id')::UUID
        AND role IN ('analyst', 'lead', 'admin')
    )
  );
```

El contexto se setea al inicio de cada request:

```typescript
// middleware en cada request
await db.execute(sql`SET LOCAL app.current_user_id = ${user.id}`);
await db.execute(sql`SET LOCAL app.current_tenant_id = ${activeTenantId}`);
```

Si por error se ejecuta query sin contexto, retorna 0 filas. Defensa en profundidad.

## 6. Vault de credenciales

Diseño con AWS Secrets Manager + key derivation por tenant.

### Estructura jerárquica de secrets

```
/wya-platform/
  /master-key                              # Master key, en KMS, jamás sale
  /tenants/
    /{tenant_id}/
      /platforms/
        /clay         → { token, last_rotated }
        /talana       → { api_key, refresh_token }
        /chipax       → { token }
        /zoho         → { access_token, refresh_token, expires_at }
        /baseapi      → { api_key }
      /previred-credentials/             # Más sensible aún
        /{empleado_rut} → { username, password_encrypted, last_validated }
```

### Flujo de uso

```typescript
async function getCredentials(tenantId: string, platform: string) {
  // 1. Recuperar del vault con el path explícito (incluye tenant_id)
  const secret = await vault.getSecret(
    `/wya-platform/tenants/${tenantId}/platforms/${platform}`
  );

  // 2. Loggear el acceso (audit)
  await audit.log({
    action: 'vault_access',
    tenant_id: tenantId,
    resource_type: 'credential',
    resource_id: platform,
  });

  // 3. Retornar solo en memoria; el caller debe limpiar
  return secret;
}
```

### Rotación de credenciales

- **Tokens de plataforma:** rotación trimestral automática (forzar nuevo token desde la plataforma).
- **Master key:** rotación anual con re-cifrado de todos los secrets.
- **Credenciales Previred:** validación mensual de que aún funcionan; si fallan, alerta al analista para que el cliente las renueve.

## 7. Patrón del audit log

Toda operación con datos personales o sensibles pasa por `audit.log()`. El registro es **append-only** (sin UPDATE, sin DELETE durante 5 años).

### Eventos a registrar

- **Read de datos personales:** cada vez que un MCP retorna data con info de personas.
- **Write a sistemas externos:** envío de email, creación de actividad en Zoho, generación de F29.
- **Acceso al vault:** cada lectura de credencial.
- **Decisiones del agente:** propuestas de Claude (aunque no se ejecuten).
- **Confirmaciones humanas:** clicks de "Sí ejecutar".
- **Cambios de configuración:** alta/baja de tenants, cambios de permisos.
- **ARCO requests:** solicitudes ejercidas y resoluciones.
- **Errores de seguridad:** intentos de acceso no autorizados, RLS violations.

### Acceso al audit log

- Solo el DPO designado puede consultarlo (rol `dpo` en la app).
- Exportable como CSV para auditorías externas.
- Búsqueda por tenant, usuario, rango temporal, tipo de acción.
- Reportes pre-armados: "Quién accedió al tenant X el mes pasado", "Qué acciones tomó el usuario Y", etc.

## 8. Sync workers

Workers separados de la app principal, corriendo como procesos independientes con BullMQ.

```typescript
// packages/workers/src/sync-talana.ts
const queue = new Queue('sync-talana-liquidaciones', { connection: redis });

// Scheduler
queue.add('daily', null, {
  repeat: { cron: '0 2 * * *' },  // 02:00 AM diario
  jobId: 'daily-talana-liquidaciones'
});

// Worker
new Worker('sync-talana-liquidaciones', async (job) => {
  const tenants = await db.tenants.findWithPlatform('talana');

  for (const tenant of tenants) {
    try {
      await syncTalanaLiquidaciones(tenant);
    } catch (err) {
      await retryQueue.add(tenant.id, { delay: exponentialBackoff(job.attempts) });
    }
  }
}, { connection: redis, concurrency: 5 });
```

### Patrones críticos

- **Incremental sync** con `updated_after` cuando la API lo permite.
- **Idempotent upsert** usando `(tenant_id, source_platform, external_id)` como conflict key.
- **Exponential backoff** en retries: 1min, 5min, 30min, dead letter queue después de 3 fallos.
- **Bulkhead**: cada sync corre en su propia cola; uno lento no bloquea a otro.
- **Stale-while-revalidate**: si sync falla pero hay data previa, se sirve la previa marcada como `is_stale: true`.

## 9. MCPs internos

Cada MCP es un paquete independiente con esta estructura:

```
packages/mcps/talana-mcp/
├── src/
│   ├── index.ts              # Entry point: levanta el server
│   ├── tools/
│   │   ├── obtener-empleados.ts
│   │   ├── obtener-liquidaciones.ts
│   │   └── ...
│   ├── client.ts             # Wrapper sobre Talana API REST
│   ├── transform.ts          # Mapeo Talana response → tipos compartidos
│   └── types.ts
├── tests/
└── package.json
```

### Tool típica

```typescript
// packages/mcps/talana-mcp/src/tools/obtener-liquidaciones.ts
export const obtenerLiquidaciones: Tool = {
  name: 'talana_obtener_liquidaciones',
  description: 'Obtiene las liquidaciones de sueldo de los empleados en un periodo determinado.',
  inputSchema: {
    type: 'object',
    properties: {
      tenant_id: { type: 'string', format: 'uuid' },
      periodo:   { type: 'string', pattern: '^\\d{4}-\\d{2}$' },
      rut_empleado: { type: 'string', description: 'Opcional: filtrar por empleado' }
    },
    required: ['tenant_id', 'periodo']
  },
  handler: async (args, context) => {
    // 1. Audit log
    await audit.log({ action: 'tool_call', tool: 'talana_obtener_liquidaciones', ...args });

    // 2. Intentar primero desde DB local (fast path)
    const local = await db.liquidaciones.findByPeriodo(args.tenant_id, args.periodo);

    const status = await db.syncStatus.get(args.tenant_id, 'talana.liquidaciones');
    const isStale = Date.now() - status.last_sync_at.getTime() > 24 * 3600 * 1000;

    if (!isStale && local.length > 0) {
      return { source: 'cache', data: local };
    }

    // 3. Si stale o vacío, refrescar
    await syncTalanaLiquidaciones(args.tenant_id);
    const fresh = await db.liquidaciones.findByPeriodo(args.tenant_id, args.periodo);

    return { source: 'live', data: fresh };
  }
};
```

## 10. Autenticación y autorización

### Autenticación

- **Clerk** maneja login/registro/2FA.
- Soporta passwordless (magic link), TOTP, Passkey.
- 2FA obligatorio para usuarios `wya_analyst`, `wya_admin`, `dpo`.
- Sesiones JWT con expiración corta (1h), refresh token de 7 días.

### Autorización (RBAC)

Roles definidos:

| Rol | Acceso |
|---|---|
| `wya_analyst` | Lee y opera sobre tenants asignados |
| `wya_lead` | wya_analyst + reasigna analistas + ve agregados |
| `wya_admin` | wya_lead + alta/baja de tenants + configuración |
| `dpo` | Audit log + ARCO + reportes de compliance + sin acceso a datos operacionales |
| `client_user` | Solo su tenant; vista read-only (cuando habilitado WyA Pro) |

### Authorization checks

- Cada endpoint usa middleware que valida rol + asignación a tenant.
- En el frontend, se duplica la validación (defense in depth) pero no se confía en ella.

## 11. Cifrado y seguridad

### En reposo

- **PostgreSQL:** disk encryption (AES-256) a nivel de instancia (AWS RDS / Supabase).
- **Vault:** AWS Secrets Manager con KMS key específica del proyecto.
- **S3 (archivos):** SSE-KMS para PDFs de reportes mensuales.
- **Backups:** cifrados con la misma KMS key.

### En tránsito

- **TLS 1.3** obligatorio entre todos los componentes.
- **mTLS** opcional entre backend ↔ MCPs (recomendado para producción).
- **HSTS** en frontend (Strict-Transport-Security max-age=31536000).

### Otros controles

- **Rate limiting:** 100 req/min por usuario, 1000 req/min por IP.
- **CORS:** whitelist explícita; nunca `*`.
- **CSP:** Content-Security-Policy estricto, sin `unsafe-inline`.
- **Dependency scanning:** Dependabot + Snyk en cada PR.
- **SAST:** CodeQL en GitHub Actions.
- **DAST:** OWASP ZAP en ambiente staging mensual.

## 12. Implementación de Ley 21.719

Mapeo punto por punto de obligaciones a implementación técnica.

### Consentimiento expreso (Art. 12-13)

- **Implementación:** tabla `consentimientos` con timestamp + evidencia.
- **UX:** flujo de onboarding pide consentimiento por tipo de tratamiento (operacional vs benchmark anonimizado).
- **Reversibilidad:** botón "revocar consentimiento" disponible al cliente; ejecutar implica detener tratamientos relacionados.

### Derechos ARCO (Art. 5-9)

- **Endpoint:** `POST /api/arco/request` recibe solicitudes (acceso/rectificación/cancelación/oposición/portabilidad).
- **Plazo:** respuesta en 30 días naturales.
- **Acceso:** exporta JSON estructurado con todos los datos del titular.
- **Portabilidad:** export en formato CSV interoperable.
- **Cancelación:** soft delete + purge físico tras 30 días.

### Registro de Actividades de Tratamiento (RAT) (Art. 22)

- **Implementación:** archivo `docs/RAT.md` versionado en Git con:
  - Tipos de datos tratados.
  - Finalidades.
  - Categorías de titulares.
  - Plazos de conservación.
  - Medidas de seguridad.
- Se actualiza con cada nueva feature.

### DPIA (Art. 26)

- **Cuándo:** antes de desplegar features que combinen fuentes, traten datos sensibles, o impliquen perfilamiento.
- **Plantilla:** `docs/templates/DPIA-template.md` con secciones obligatorias.
- **Aprobación:** firmada por el DPO antes del deploy.

### Notificación de brechas (Art. 23)

- **Detección automática:** monitoring activa alerta ante violaciones de RLS, accesos masivos anómalos, errores de auth, exfiltraciones.
- **Plazo:** 72 horas a APDP + titulares afectados.
- **Runbook:** `docs/runbooks/INCIDENT-RESPONSE.md` con escalation y plantillas de notificación.
- **Tabla:** `security_incidents` con tracking completo.

### Minimización (Art. 4 letra c)

- **Implementación:** cada MCP retorna solo los campos necesarios para el caso de uso.
- **Validación:** schemas Zod estrictos en outputs; campos no declarados se filtran.
- **No se hace "scan completo" de plataformas externas:** solo sync de lo que se usa.

### Retención (Art. 4 letra d)

| Tipo de dato | Retención | Fundamento |
|---|---|---|
| DTEs (facturas) | 6 años | Código Tributario art. 17 |
| Liquidaciones | 5 años | Código del Trabajo art. 31 |
| Cotizaciones Previred | 5 años | Plazos previsionales |
| Movimientos bancarios | 6 años | Mismo plazo tributario |
| Chat conversations | 1 año | Necesidad operacional |
| Audit log | 5 años | Compliance |
| Datos sensibles (licencias médicas) | 3 años post-término relación laboral | Minimización |

Job nocturno `retention-enforcer` ejecuta purge según política.

### DPO designado

- Rol `dpo` en sistema con accesos específicos.
- Notificaciones automáticas para eventos clave.
- Dashboard exclusivo con métricas de cumplimiento.

## 13. Backups y disaster recovery

- **Backup automático diario** de PostgreSQL via servicio managed (Supabase / AWS RDS).
- **Retención:** 30 días.
- **Backup encriptado** con la misma KMS key.
- **Test de restore:** mensual, ejecutado por staging.
- **RTO** (Recovery Time Objective): 4 horas.
- **RPO** (Recovery Point Objective): 24 horas.
- **Multi-region:** secondary read replica en región distinta para failover (Horizonte 2+).

## 14. Observabilidad

### Logs

- **Estructurados JSON** con `pino` (Node).
- **Niveles:** debug (dev), info (default), warn, error, fatal.
- **Contexto obligatorio:** `tenant_id`, `user_id`, `request_id`, `session_id`.
- **Destino:** Better Stack o Axiom (alternativas a Datadog para presupuesto razonable).

### Métricas

- **Operacionales:** latencia, throughput, error rate por endpoint.
- **LLM-específicas:** tokens/request, costo/request, latencia, modelo usado (todo segregado por tenant).
- **Negocio:** tenants activos, queries/día, acciones ejecutadas, anomalías detectadas.

### Trazas

- **OpenTelemetry** instrumentando: HTTP requests, DB queries, llamadas a APIs externas, invocaciones LLM.
- **Visualización:** Honeycomb o Grafana Tempo.

### Alertas

- **Slack:** alertas críticas (errores, brechas, deadlines incumplidos).
- **PagerDuty:** solo para eventos que requieren respuesta humana inmediata (security incidents).

### LLM-específico

- **Langfuse** o **Helicone** para tracing de prompts, evaluación, debugging.
- **Promptfoo / Braintrust** para evals de regresión antes de cada deploy.

## 15. Testing strategy

| Tipo | Cobertura objetivo | Tool |
|---|---|---|
| Unit | 80%+ en `domain` y `lib` | Vitest |
| Integration | Cada MCP tool con sandbox real | Vitest + sandbox APIs |
| E2E | 10 flows críticos del dashboard | Playwright |
| LLM Evals | Cada prompt crítico con dataset de regresión | Promptfoo |
| Security | Pen test mensual en staging | OWASP ZAP |
| Load | 100 usuarios concurrentes, 1000 RPS | k6 |

## 16. CI/CD

- **GitHub Actions** con jobs paralelos:
  - Lint (ESLint, Prettier).
  - Type check (tsc --noEmit).
  - Unit tests.
  - Integration tests.
  - Security scan (CodeQL, Snyk).
  - LLM evals (Promptfoo).
- **Preview deploys** automáticos en cada PR (Vercel).
- **Production deploy** requiere: green CI + 1 approval + manual trigger.
- **Rollback:** un click a deploy previo.

## 17. Deployment

| Componente | Hosting |
|---|---|
| Frontend (Next.js) | Vercel |
| Backend (Fastify) | Railway o Fly.io |
| Workers | Railway con cron |
| PostgreSQL | Supabase managed |
| Redis | Upstash managed |
| Vault | AWS Secrets Manager |
| File storage | AWS S3 o R2 |
| Email | Resend |

## 18. Estimación de costos operacionales

Por mes, asumiendo 10 tenants activos con uso moderado:

| Servicio | Costo aprox |
|---|---|
| Vercel Pro | USD 20 |
| Railway (backend + workers) | USD 30 |
| Supabase (Pro) | USD 25 |
| Upstash Redis | USD 10 |
| AWS Secrets Manager | USD 5 |
| AWS S3 / R2 | USD 5 |
| Resend | USD 20 |
| Anthropic API (Claude) | USD 200-400 (variable por uso) |
| Langfuse / Helicone | USD 25 |
| Sentry | USD 26 |
| Better Stack | USD 30 |
| **Total estimado** | **USD 400-600 / mes** |

Escala razonable: cada tenant adicional cuesta ~USD 20-40 marginal.

## 19. Decisiones técnicas registradas (ADRs)

Esta sección lista decisiones de arquitectura significativas y su justificación. Cada nueva decisión se documenta como un ADR (Architecture Decision Record) en `docs/adrs/`.

| # | Decisión | Justificación |
|---|---|---|
| 001 | Multi-tenant single DB con RLS | Balance entre aislamiento y costo operacional |
| 002 | Drizzle ORM sobre Prisma | Más performante, menos abstracción mágica |
| 003 | Vercel AI SDK para streaming | Maduro, optimizado para tool calling con Claude |
| 004 | BullMQ sobre Inngest | Más control y autohospedable; Inngest tiene costo creciente |
| 005 | Cifrado por tenant con KMS derive | Aísla blast radius en caso de brecha |
| 006 | Vault separado de DB (AWS Secrets Manager) | Separación de competencias |
| 007 | Append-only audit log | Compliance + forense |
| 008 | RBAC simple con 5 roles | Cobertura suficiente sin sobre-engineering |
| 009 | Anthropic Claude Opus 4.x | Mejor reasoning para orchestración de tools |
| 010 | Frontend SSR (Next.js App Router) | SEO + performance + streaming + tool UI nativa |
