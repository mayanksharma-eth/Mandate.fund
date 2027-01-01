import type { Metadata } from "next";
import { Navigation, DocsLink, SandboxLink } from "../components/navigation";
import { Footer } from "../components/footer";
import { GITHUB_URL, MAINTAINER_URL } from "../lib/links";

export const metadata: Metadata = {
  title: "Developer quickstart & sandbox guide",
  description: "Test an isolated Mandate policy, build the local TypeScript SDK, and integrate with the existing fork sandbox API.",
  alternates: { canonical: "/docs" },
};
export default function DocsPage() {
  return <>
    <a href="#main-content" className="skip-link">Skip to content</a><Navigation />
    <main id="main-content" className="container document-main">
      <span className="eyebrow"><span />DOCUMENTATION / GETTING STARTED</span>
      <h1>Start with the boundary.</h1>
      <p className="document-lead">Bring your agent and wallet. Reuse Mandate’s policy engine, simulation and execution services through a versioned API.</p>
      <div className="notice"><p><strong>Fork sandbox:</strong> chain 31337, test funds only. The TypeScript SDK is published as mandate-fund-sdk. The API is live at demo.mandate.fund. Public onboarding needs no developer credential.</p></div>
      <nav className="doc-index" aria-label="Documentation contents"><a href="#quickstart">Quickstart</a><a href="#policy-model">Policies</a><a href="#execution-path">Authorization</a><a href="#security-model">Security</a><a href="#availability">Availability</a></nav>
      <h2 id="quickstart">A first policy decision</h2>
      <ol>
        <li>Set a WBNB cap and slippage limit in the <a href="/#policy-playground">policy playground</a>.</li>
        <li>Choose “Test this policy in the sandbox.” The backend validates and stores an isolated policy, then gives you a single-use five-minute link.</li>
        <li>The sandbox loads your configuration and evaluates an over-limit request. Inspect the actual rejection, edit the request, and open developer mode to copy the equivalent SDK call.</li>
        <li>For an external application, sign in with your external EOA on the <a href="https://demo.mandate.fund/developer.html" target="_blank" rel="noopener noreferrer">developer account page</a>, create a scoped key, build the SDK from the <a href="https://github.com/mayanksharma-eth/agent-wallet-bsc/tree/main/sdk" target="_blank" rel="noopener noreferrer">backend source</a>, and follow the <DocsLink href="/docs/api">API reference</DocsLink>.</li>
      </ol>
      <p>The imported session lasts one hour and its policy is locked. Connect an external wallet on chain 31337 to simulate, explicitly sign and execute once, then inspect its receipt. Create a disposable browser wallet or connect an external EOA, then request fork funds with an ownership proof. The browser wallet’s key stays in page memory and is lost on reload. The separate trading demo retains its shared fork environment.</p>
      <h2>Install the TypeScript SDK</h2>
      <pre><code>npm install mandate-fund-sdk</code></pre>
      <p>The package is available on <a href="https://www.npmjs.com/package/mandate-fund-sdk" target="_blank" rel="noopener noreferrer">npm</a>. See its <a href="https://github.com/mayanksharma-eth/agent-wallet-bsc/blob/main/sdk/README.md" target="_blank" rel="noopener noreferrer">runnable SDK examples</a>. Persistent application credentials require provisioning; the public playground instead creates a temporary policy-locked guest session.</p>
      <h2 id="policy-model">Policy configuration</h2>
      <pre><code>{`{
  "maxSlippageBps": 30,
  "perTradeCap": { "WBNB": "1" }
}`}</code></pre>
      <p>Amounts are decimal strings in the sold token’s units. A missing sell-token cap blocks that token. Output-token and router allowlists come from the backend. Thirty basis points equals 0.3%.</p>
      <p>Evaluation is a policy preflight. It does not fetch a market quote or grant wallet authority. Daily token budgets and output/provider restrictions are enforced at admission. USD input budgets require a fresh configured oracle price. Automatic approval thresholds and transfers are unavailable.</p>
      <p>Policy updates and revocations require the current version. Either invalidates pending intents tied to the old version. A transaction already admitted or sent cannot be revoked retroactively.</p>
      <h2 id="execution-path">From intent to authorized execution</h2>
      <p>Create a policy → evaluate a request → create an intent for your external wallet → simulate → prepare EIP-712 data → review and sign in your wallet → submit the signature → execute once → retrieve the record.</p>
      <p>SDK 0.3 exports createEip1193Adapter and createPrivyAdapter for an already-connected supplied provider. They bind an account on chain 31337 and check the account/network before and after signing. The Privy-compatible adapter uses your existing authenticated integration; it does not provision a hosted Privy account. The API verifies the named wallet’s signature; a developer credential cannot replace it. Raw signed amounts and nonces stay integer strings.</p>
      <p>Keep an idempotency key in your application’s request journal. The SDK never automatically retries mutations. If status is UNKNOWN or EXECUTING, inspect the intent and chain before any further action.</p>
      <h2 id="security-model">Enforcement and evidence</h2>
      <p>Swap policies are enforced at the backend’s signature, policy and nonce checkpoint. They do not restrict a wallet using unrelated software. Existing Permit2 orders independently enforce signed order terms, oracle triggers, router restrictions and minimum output in the order contract.</p>
      <p>Tenant records require scoped Bearer authentication and tenant ownership. Sandbox references are random, hashed server-side, short-lived and redeemed once; signing material and credentials are never placed in query parameters.</p>
      <p>Execution receipts are application records, with captured RPC transaction hashes, status, block metadata and gas where available. Incomplete receipt coverage has no gas total. These historical observations are not independently verified signed receipts. Simulation estimates can differ from settlement as chain state, gas, liquidity, token behavior or ordering changes.</p>
      <h2 id="availability">Supported integrations and limitations</h2>
      <table><thead><tr><th>Capability</th><th>Availability</th></tr></thead><tbody>
        <tr><td>Policies, evaluation, isolated sessions</td><td>Implemented backend API</td></tr>
        <tr><td>External-wallet swap/wrap, simulation, records</td><td>Fork-only developer API</td></tr>
        <tr><td>PancakeSwap / Uniswap V2 and V3</td><td>Existing BSC-fork routes</td></tr>
        <tr><td>Limit / stop-loss orders</td><td>Tenant HTTP API with external Permit2 signatures; fork only</td></tr>
        <tr><td>Supplied EIP-1193 / Privy-compatible provider</td><td>SDK 0.3 adapters; existing authenticated wallet required</td></tr>
        <tr><td>Safe, hosted Privy provisioning, CoW</td><td>Unavailable</td></tr>
        <tr><td>MCP</td><td>Existing shared-demo SSE tools; no tenant authentication</td></tr>
        <tr><td>Mainnet and independent audit</td><td>No production readiness or audit claimed</td></tr>
      </tbody></table>
      <p><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">View source</a> · <a href={MAINTAINER_URL} target="_blank" rel="noopener noreferrer">Request developer access or a private disclosure channel</a> · <SandboxLink>Open trading demo</SandboxLink></p>
    </main><Footer />
  </>;
}
