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
      <p className="document-lead">These routes wrap the existing backend policy engine and wallet services. Use your configured backend origin; the new routes require deployment before public use.</p>
      <div className="notice"><p>Local SDK build, unpublished package. Application credentials grant scoped API access. Executing an intent also requires your external wallet’s EIP-712 signature on chain 31337.</p></div>
      <DeveloperPlayground />
      <h2>Authentication</h2>
      <p>Send Authorization: Bearer with a provisioned developer credential. Scope and tenant ownership are checked separately. Guest session credentials can read/evaluate their locked policy and run the external-wallet lifecycle. They cannot create, modify or revoke policies, and every execution still requires the wallet signature.</p>
      <h2>Implemented endpoints</h2>
      <p>Generated from the backend OpenAPI specification. The configured backend serves its complete schemas at /v1/openapi.json.</p>
      <div className="security-table-wrap"><table className="security-table"><thead><tr><th>Method and path</th><th>Behavior</th><th>Access</th></tr></thead><tbody>{API_ROUTES.map(route => <tr key={route.method + route.path}><th scope="row"><code>{route.method} {route.path}</code></th><td>{route.summary}</td><td>{route.access}</td></tr>)}</tbody></table></div>
      <h2>Request semantics</h2>
      <p>Send JSON bodies. All authenticated mutations except evaluation require an Idempotency-Key of 8–128 permitted characters. The SDK supplies one and lets you provide a journaled key. A conflicting body returns 409. An unfinished request stays reserved for inspection.</p>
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
      <p>GET /v1/capabilities reports actual tokens, routes and unavailable features. There are no tenant order endpoints, daily/USD limits, third-party wallet adapters or production execution endpoints in this release. Existing shared-demo MCP tools are documented separately from the scoped API.</p>
    </main><Footer />
  </>;
}
