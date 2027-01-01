// Generated from Wallet-Guard developer-openapi.json. Run scripts/sync-api-reference.mjs.
export const API_ROUTES = [
  {
    "method": "POST",
    "path": "/v1/analytics/events",
    "summary": "Optional name-only aggregate event; disabled by default",
    "access": "Public sandbox endpoint"
  },
  {
    "method": "GET",
    "path": "/v1/health",
    "summary": "Application liveness; does not assert RPC readiness",
    "access": "Public sandbox endpoint"
  },
  {
    "method": "GET",
    "path": "/v1/networks",
    "summary": "Configured sandbox chain",
    "access": "Public sandbox endpoint"
  },
  {
    "method": "GET",
    "path": "/v1/capabilities",
    "summary": "Implemented capabilities and unavailable features",
    "access": "Public sandbox endpoint"
  },
  {
    "method": "GET",
    "path": "/v1/openapi.json",
    "summary": "This API specification",
    "access": "Public sandbox endpoint"
  },
  {
    "method": "POST",
    "path": "/v1/sandbox/sessions",
    "summary": "Create an isolated policy-locked fork session",
    "access": "Public sandbox endpoint"
  },
  {
    "method": "POST",
    "path": "/v1/sandbox/sessions/claim",
    "summary": "Redeem a reference once; reference expires in five minutes",
    "access": "Public sandbox endpoint"
  },
  {
    "method": "POST",
    "path": "/v1/policies",
    "summary": "Create tenant policy",
    "access": "Requires scope `policies:write`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/policies/{id}",
    "summary": "Read a tenant policy",
    "access": "Requires scope `policies:read`. Tenant ownership is checked independently."
  },
  {
    "method": "PATCH",
    "path": "/v1/policies/{id}",
    "summary": "Replace policy configuration using optimistic concurrency",
    "access": "Requires scope `policies:write`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/policies/{id}/revoke",
    "summary": "Revoke policy and invalidate future intent admission",
    "access": "Requires scope `policies:write`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/policies/{id}/evaluate",
    "summary": "Read-only policy preflight; no market quote or wallet authorization",
    "access": "Requires scope `policies:evaluate`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/intents",
    "summary": "Draft an external-wallet swap or wrap on the fork",
    "access": "Requires scope `intents:write`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/intents/{id}",
    "summary": "Read intent and execution status",
    "access": "Requires scope `intents:read`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/intents/{id}/simulate",
    "summary": "Dry run the original draft through WalletService",
    "access": "Requires scope `intents:simulate`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/intents/{id}/authorize",
    "summary": "Prepare EIP-712 payload or submit the named wallet signature",
    "access": "Requires scope `intents:authorize`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/intents/{id}/execute",
    "summary": "Execute once; never blindly retry a financial mutation",
    "access": "Requires scope `intents:execute`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/executions",
    "summary": "List tenant application execution records",
    "access": "Requires scope `executions:read`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/executions/{id}",
    "summary": "Read tenant application record and captured RPC transaction evidence",
    "access": "Requires scope `executions:read`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/executions/{id}/receipt",
    "summary": "Read tenant application record and captured RPC transaction evidence",
    "access": "Requires scope `executions:read`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/auth/challenge",
    "summary": "Create a five-minute domain/chain-bound EOA or ERC-1271 ownership challenge",
    "access": "Public sandbox endpoint"
  },
  {
    "method": "POST",
    "path": "/v1/auth/verify",
    "summary": "Consume an EOA/ERC-1271 ownership proof once; return a one-hour management session",
    "access": "Public sandbox endpoint"
  },
  {
    "method": "POST",
    "path": "/v1/auth/logout",
    "summary": "Revoke the current management session",
    "access": "Requires scope `keys:manage`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/keys",
    "summary": "List own application key metadata without secrets",
    "access": "Requires scope `keys:manage`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/keys",
    "summary": "Create a scoped 1–90 day application key; secret shown once",
    "access": "Requires keys:manage. Application keys cannot receive this scope. Reusing the creation key returns 409, never a cached secret. If the original response was lost, list and revoke that credential before creating another."
  },
  {
    "method": "POST",
    "path": "/v1/keys/{id}/revoke",
    "summary": "Immediately revoke an own application key",
    "access": "Requires scope `keys:manage`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/sandbox/funding/challenge",
    "summary": "Challenge ownership of an external EOA for disposable fork funds",
    "access": "Requires scope `sandbox:fund`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/sandbox/funding",
    "summary": "Fund the proven external wallet from a separate disposable fork account",
    "access": "Requires scope `sandbox:fund`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/sandbox/funding",
    "summary": "Retrieve this guest session funding admission/status",
    "access": "Requires scope `sandbox:fund`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/policies/{id}/constraints",
    "summary": "Read optional daily token/output/protocol constraints",
    "access": "Requires scope `policies:read`. Tenant ownership is checked independently."
  },
  {
    "method": "PATCH",
    "path": "/v1/policies/{id}/constraints",
    "summary": "Replace optional constraints and increment policy version; existing basic updates preserve them",
    "access": "Requires scope `policies:write`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/policies/{id}/spending",
    "summary": "Read conservative authorized-input accounting; not actual spend or balances",
    "access": "Requires scope `policies:read`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/orders",
    "summary": "Draft an externally authorized tenant LIMIT or STOP_LOSS order",
    "access": "Requires scope `orders:write`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/orders",
    "summary": "List own orders without signatures",
    "access": "Requires scope `orders:read`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/orders/oracles",
    "summary": "Read exact verified TWAPs; unavailable pools have available=false and no prices",
    "access": "Requires scope `orders:read`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/orders/{id}",
    "summary": "Read own order, spending admission and RPC observations",
    "access": "Requires scope `orders:read`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/orders/{id}/authorize",
    "summary": "Prepare Permit2 witness or submit the named EOA signature",
    "access": "Requires scope `orders:authorize`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/orders/{id}/activate",
    "summary": "Reserve shared token/USD budget and activate once",
    "access": "Requires scope `orders:execute`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/orders/{id}/cancel",
    "summary": "Discard inactive draft, prepare wallet cancellation proof, or invalidate nonce once",
    "access": "Requires scope `orders:cancel`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/executions/{id}/reconcile",
    "summary": "Read canonical receipts for an unresolved EOA execution; never resubmit or infer a refund from absent evidence",
    "access": "Requires scope `executions:reconcile`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/executions/{id}/reconciliation",
    "summary": "Read this tenant resource reconciliation status",
    "access": "Requires scope `executions:read`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/orders/{id}/reconcile",
    "summary": "Resolve canonical full-fill evidence or confirmed expiry using reads only",
    "access": "Requires scope `executions:reconcile`. Tenant ownership is checked independently. Also requires orders:read. Ambiguous activation/cancellation stays held until conclusive settlement or expiry. No allowance cleanup is submitted."
  },
  {
    "method": "POST",
    "path": "/v1/safe/intents",
    "summary": "Prepare a pinned Safe 1.4.1 or SafeL2 1.4.1 atomic full-fill batch on the private fork",
    "access": "Requires scope `safe:write`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/safe/intents",
    "summary": "List this tenant Safe records without signatures",
    "access": "Requires scope `safe:read`. Tenant ownership is checked independently."
  },
  {
    "method": "GET",
    "path": "/v1/safe/intents/{id}",
    "summary": "Review exact owned Safe terms and receipt evidence",
    "access": "Requires scope `safe:read`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/safe/intents/{id}/authorize",
    "summary": "Prepare SafeTx or submit signatures from the required real Safe owners",
    "access": "Requires scope `safe:authorize`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/safe/intents/{id}/execute",
    "summary": "Submit the owner-authorized Safe.execTransaction once after budget admission",
    "access": "Requires scope `safe:execute`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/safe/intents/{id}/cancel",
    "summary": "Prepare or submit a fresh owner-signed permanent checkpoint revocation",
    "access": "Requires scope `safe:cancel`. Tenant ownership is checked independently."
  },
  {
    "method": "POST",
    "path": "/v1/safe/intents/{id}/reconcile",
    "summary": "Read exact Safe/checkpoint history; no transaction submission",
    "access": "Requires scope `executions:reconcile`. Tenant ownership is checked independently. Also requires safe:read. Reservations remain held when receipt or history evidence is incomplete."
  },
  {
    "method": "POST",
    "path": "/v1/mcp",
    "summary": "Stateless Streamable HTTP MCP, negotiated protocol 2025-06-18; fixed tenant tools reuse REST authorization and idempotency",
    "access": "Requires scope `mcp:use`. Tenant ownership is checked independently."
  }
] as const;
