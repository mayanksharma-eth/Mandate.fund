import type { Metadata } from "next";
import { DeveloperPlayground } from "../../components/developer-playground";
import { Footer } from "../../components/footer";
import { Navigation } from "../../components/navigation";

export const metadata: Metadata = {
  title: "API reference — developer preview",
  description:
    "Proposed Mandate policy and execution API shapes. Not a published SDK or live execution API.",
  alternates: { canonical: "/docs/api" },
};

export default function ApiPage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <main className="container document-main" id="main-content">
        <span className="eyebrow">
          <span />
          API REFERENCE / DEVELOPER PREVIEW
        </span>
        <h1>
          An explicit contract
          <br />
          for agent authority.
        </h1>
        <p className="document-lead">
          These are proposed interfaces for discussion and integration planning.
          This repository has no published SDK, live execution REST endpoint,
          authentication contract or production SLA.
        </p>
        <div className="notice">
          <p>
            <strong>Do not send funds or credentials.</strong> The code tabs
            below are illustrative; they do not make API calls. The sample USD
            fields would require a trustworthy valuation source that is not
            connected here. The landing playground separately uses WBNB units.
          </p>
        </div>
        <DeveloperPlayground />
        <h2>Proposed policy fields</h2>
        <dl>
          <dt>maxTradeUSD / dailyLimitUSD</dt>
          <dd>
            Non-negative amounts representing a per-action limit and daily
            allocation. Pricing and time-window semantics still need a
            production implementation.
          </dd>
          <dt>maxSlippageBps</dt>
          <dd>
            Non-negative basis points. 30 basis points corresponds to 0.3%.
          </dd>
          <dt>allowedTokens / allowedProtocols</dt>
          <dd>
            Readable symbols for the example. A real deployment must identify
            assets and protocols by chain and verified addresses rather than
            trusting a symbol.
          </dd>
          <dt>allowTransfers</dt>
          <dd>
            Whether the policy permits external transfer requests. A complete
            production interface also needs recipient constraints and
            authorization semantics.
          </dd>
        </dl>
        <h2>Proposed decision response</h2>
        <p>
          The rejection example returns a machine-readable reason, requested
          amount and authorized limit. A rejection has no transaction hash. A
          receipt in this page is sample JSON, not a cryptographic proof or a
          chain event.
        </p>
        <h2>The existing landing endpoint</h2>
        <p>
          <code>POST /api/waitlist</code> is the only API route implemented in
          this repository. It sends an email confirmation through Resend when
          the server is configured. It accepts a work email and optional short
          project summary and use-case category. It does not execute
          transactions, grant production access or maintain a persistent lead
          database.
        </p>
        <p>
          Responses: <code>200</code> confirmation sent; <code>400</code>{" "}
          invalid form; <code>503</code> email service unconfigured;{" "}
          <code>502</code> delivery failed. This endpoint is for the
          early-access form, not agent execution.
        </p>
        <p>
          <a href="/docs">← Return to the sandbox guide</a>
        </p>
      </main>
      <Footer />
    </>
  );
}
