import type { Metadata } from "next";
import { DeveloperPlayground } from "../../components/developer-playground";
import { Footer } from "../../components/footer";
import { Navigation } from "../../components/navigation";
import { API_ROUTES } from "../../lib/api-reference";

export const metadata: Metadata = {
  title: "Sandbox developer API reference",
  description: "Implemented Mandate v1 policy and external-wallet swap endpoints, generated from the backend OpenAPI contract.",
  alternates: { canonical: "/docs/api" },
};
export default function ApiPage() {
  return <>
    <a href="#main-content" className="skip-link">Skip to content</a><Navigation />
    <main className="container document-main" id="main-content">
      <span className="eyebrow"><span />API REFERENCE / FORK SANDBOX</span>
      <h1>An explicit contract<br />for agent authority.</h1>
      <p className="document-lead">These routes use the backend policy engine and wallet services at demo.mandate.fund. Check capabilities before using an optional feature.</p>
      <div className="notice"><p>Published SDK: mandate-fund-sdk@0.3.0. Application credentials grant scoped API access. Financial execution also requires your external wallet’s signature on chain 31337. Tenant orders and Safe lifecycles use HTTP or MCP.</p></div>
      <DeveloperPlayground />
      <h2>Authentication</h2>
      <p>Send Authorization: Bearer with a provisioned developer credential. Scope and tenant ownership are checked separately. Guest session credentials can read/evaluate their locked policy and run the external-wallet lifecycle. They cannot create, modify or revoke policies, and every execution still requires the wallet signature.</p>
      <h2>Implemented endpoints</h2>
      <p>Generated from the backend OpenAPI specification. The configured backend serves its complete schemas at /v1/openapi.json.</p>
      <div className="security-table-wrap"><table className="security-table"><thead><tr><th>Method and path</th><th>Behavior</th><th>Access</th></tr></thead><tbody>{API_ROUTES.map(route => <tr key={route.method + route.path}><th scope="row"><code>{route.method} {route.path}</code></th><td>{route.summary}</td><td>{route.access}</td></tr>)}</tbody></table></div>
      <h2>Request semantics</h2>
      <p>Send JSON bodies. REST financial lifecycle mutations require an Idempotency-Key of 8–128 permitted characters. The SDK supplies one and lets you provide a journaled key. MCP tools require an explicit idempotencyKey argument and share the corresponding REST admission. A conflicting body returns 409. An unfinished request stays reserved for inspection. An expired retained response returns 410; its key remains reserved.</p>
      <p>Use decimal strings for token amounts and caps. Update a policy with its current version and complete replacement configuration. Unexpired drafts retain their nonce and signed terms across backend restarts. Execution listing supports offset and limit, capped at 100 items per page.</p>
      <h2>Errors and unknown settlement</h2>
      <pre><code>{`{
  "error": {
    "code": "POLICY_CHANGED",
    "message": "Policy was changed or revoked after drafting; create a new intent.",
    "requestId": "<server-generated request ID>"
  }
}`}</code></pre>
      <p>Errors use HTTP 400 for invalid input, 401 for authentication, 403 for scopes or CORS, 404 for missing/foreign resources, 409 for state/version/idempotency conflicts, 410 for consumed/expired handoffs, and 429 for rate limits. X-Request-ID supports correlation; Retry-After accompanies rate limits.</p>
      <p>Execution transitions from DRAFT to AUTHORIZED to EXECUTING, then FILLED, PARTIAL, BLOCKED or UNKNOWN. Never retry a financial mutation because a timeout hid its response. Retrieve the intent and inspect chain settlement first. Receipts preserve optional RPC evidence for observed transaction hashes, approval/execution status, block metadata and gas. A total is available only when all observed receipts are mined. These historical observations are not independently verified cryptographic proofs.</p>
      <h2>Capability discovery</h2>
      <p>GET /v1/capabilities reports actual tokens, routes and feature flags. Tenant LIMIT and STOP_LOSS orders require orders.enabled=true, Safe transactions require safe.enabled=true, and tenant MCP requires mcp.enabled=true. All execution remains on the private fork. CoW lists BNB mainnet, but no solver/orderbook is verified for this private fork, so no CoW execution adapter is exposed.</p>
      <h2>Tenant orders</h2>
      <p>The policy sandbox’s “Your session orders” UI drafts LIMIT/STOP_LOSS terms for the selected EOA, shows the exact witness for signing and requires a separate activation review. It supports disposable test wallets, an explicit immediate-trigger choice, active cancellation, history, receipts and read-only reconciliation. Financial operation keys survive reloads; the disposable key does not. Start a policy session directly at demo.mandate.fund, or use a policy playground handoff. The original shared demo is at /trading.html.</p>
      <p>Create immutable terms under an owned policy, prepare and review the Permit2 witness, sign in the named external EOA, submit the signature, then activate once. Activation reserves the shared token/USD budget before setting allowance. The solver checks the current policy, permitted routes, signed trigger and minimum output before filling.</p>
      <p>An active cancellation first prepares a fresh CancelOrder wallet proof, then submits its challengeId and signature. Budget is released only after confirmed nonce invalidation and settlement inspection. UNKNOWN and interrupted operations retain their holds; retrieve status before any further action. Orders from another tenant return 404 and never appear in shared-demo history.</p>
      <p>The published SDK 0.3 has no order methods. Use the HTTP endpoints above, the <a href="https://github.com/mayanksharma-eth/agent-wallet-bsc/blob/main/sdk/examples/orders-http.ts" target="_blank" rel="noopener noreferrer">typed HTTP companion example</a> and the <a href="https://github.com/mayanksharma-eth/agent-wallet-bsc/blob/main/docs/developer/TENANT_ORDERS.md" target="_blank" rel="noopener noreferrer">complete request and signature lifecycle</a>. The example never automatically signs, retries or activates an order.</p>
      <h2>Safe and ERC-1271</h2>
      <p>Use /v1/safe/intents to prepare pinned Safe/SafeL2 1.4.1 atomic full-fill transactions. Review the exact SafeTx, collect owner signatures outside the API, submit authorization and execute once. The Safe validates its real threshold. A fresh owner-signed cancellation permanently invalidates the checkpoint operation. Plain nonce advancement never establishes a refund. Generic ERC-1271 sign-in/funding proofs grant ownership access only. SDK 0.3 has no Safe lifecycle methods.</p>
      <h2>Scoped MCP and read-only reconciliation</h2>
      <p>POST /v1/mcp uses stateless Streamable HTTP and JSON-RPC 2.0. Send Accept: application/json, text/event-stream and, after initialize, MCP-Protocol-Version: 2025-06-18. Credentials need mcp:use plus each tool’s REST scopes. Tools never sign for a wallet and cannot access key management, funding or legacy demo tools.</p>
      <p>Use the execution, order or Safe reconcile endpoint to refresh canonical settlement evidence. Orders additionally require orders:read, and Safe reconciliation requires safe:read. These paths submit no transactions. Incomplete history and unknown outcomes retain conservative holds. Operator-only health/metrics and retention settings are documented in the <a href="https://github.com/mayanksharma-eth/agent-wallet-bsc/blob/main/docs/developer/OPERATIONS.md" target="_blank" rel="noopener noreferrer">operations guide</a>.</p>
    </main><Footer />
  </>;
}
