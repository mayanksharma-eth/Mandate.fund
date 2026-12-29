import type { Metadata } from "next";
import { Navigation, DocsLink, SandboxLink } from "../components/navigation";
import { Footer } from "../components/footer";
import { Icon } from "../components/ui";
import { GITHUB_URL, MAINTAINER_URL } from "../lib/links";

export const metadata: Metadata = {
  title: "Documentation & sandbox guide",
  description:
    "Understand Mandate’s illustrative policy playground, sandbox environment, developer preview and execution assumptions.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <main id="main-content" className="container document-main">
        <span className="eyebrow">
          <span />
          DOCUMENTATION / GETTING STARTED
        </span>
        <h1>Start with the boundary.</h1>
        <p className="document-lead">
          Mandate is a policy and execution infrastructure layer between an AI
          agent’s proposed action and blockchain settlement. Start by exploring
          what an agent should be allowed to do.
        </p>
        <div className="notice">
          <p>
            <strong>Current environment:</strong> the public demonstration uses
            an Anvil fork of BNB Smart Chain with test funds. This landing
            project includes an illustrative local policy evaluator, not a
            production execution engine.
          </p>
        </div>
        <nav className="doc-index" aria-label="Documentation contents">
          <a href="#quickstart">Quickstart</a>
          <a href="#policy-model">Policy model</a>
          <a href="#execution-path">Execution path</a>
          <a href="#security-model">Security model</a>
          <a href="#availability">Availability</a>
        </nav>
        <h2 id="quickstart">Test an agent’s permissions</h2>
        <ol>
          <li>
            Open the <a href="/#policy-playground">local policy playground</a>.
            Choose a trading, treasury or portfolio preset.
          </li>
          <li>
            Set a per-transaction limit, daily allocation, slippage cap and
            allowlists.
          </li>
          <li>
            Edit the sample request. Try a larger amount, an unauthorized venue
            or an external transfer.
          </li>
          <li>
            Read the decision and expand the checks. A rejected request is
            blocked; a manual approval decision is not permission to execute.
          </li>
          <li>
            Open the separate sandbox to explore the demo with test funds.
            Settings are not transferred; enter them again there.
          </li>
        </ol>
        <div className="doc-links">
          <SandboxLink>
            Open sandbox <Icon name="external" size={15} />
          </SandboxLink>
          <DocsLink href="/docs/api">
            Read API preview <Icon name="arrow" size={15} />
          </DocsLink>
        </div>
        <h2 id="policy-model">The local policy model</h2>
        <p>
          The playground recalculates a pure, deterministic decision each time
          you edit a field. It neither saves a policy nor authorizes an agent.
        </p>
        <dl>
          <dt>Maximum trade amount</dt>
          <dd>
            Caps a single action. The playground uses WBNB as its accounting
            unit and supports WBNB-input samples only.
          </dd>
          <dt>Daily spending limit</dt>
          <dd>
            Checks the sample amount plus the manually entered “already spent
            today” value. It does not maintain a real ledger or reset at a
            particular timezone boundary.
          </dd>
          <dt>Slippage cap</dt>
          <dd>
            Compares the requested tolerance with the configured percentage. No
            market quote or fill is being measured.
          </dd>
          <dt>Token and protocol allowlists</dt>
          <dd>
            Checks whether the sample input and output tokens, and the selected
            swap venue, are included. Named protocols are examples, not claims
            of active adapters or partnerships.
          </dd>
          <dt>Permission expiration</dt>
          <dd>
            Models a duration from a future authorization. The “Expired” option
            tests rejection; no live permission is created or timed in this
            page.
          </dd>
          <dt>External transfers</dt>
          <dd>
            Rejects a transfer action when disabled. Enabling it does not create
            an allowance or a recipient authorization.
          </dd>
          <dt>Manual approval threshold</dt>
          <dd>
            A policy-compliant action above the threshold requires human
            approval. It is not treated as automatically approved.
          </dd>
        </dl>
        <h2 id="execution-path">The intended execution path</h2>
        <p>
          Agent → intent → policy engine → authorization → routing → simulation
          → settlement → execution receipt.
        </p>
        <p>
          Policy evaluation, intent construction and route simulation are
          application-side steps. A deployed contract can independently check
          only the conditions explicitly implemented in its code. Before using
          any deployment, verify contract source, addresses, chain,
          authorization format, replay protection and exact enforced fields.
        </p>
        <h2 id="security-model">Security model and limitations</h2>
        <p>
          This landing page has no wallet connection, private-key input, signing
          flow, custody or transaction broadcast. A local approval only means
          that a sample passes the rules shown here.
        </p>
        <p>
          The intended authorization lifecycle is to define permissions,
          authorize a scoped action, validate it, execute it and record its
          outcome. Production revocation and nonce behavior are not verified by
          this repository. Resetting this page does not revoke permissions
          granted elsewhere.
        </p>
        <p>
          Simulations are estimates against a particular chain state. Prices,
          gas, liquidity, ordering, RPC responses and token behavior may change
          before settlement. Mandate cannot guarantee a fill, price, MEV
          protection, uninterrupted execution or investment returns.
        </p>
        <p>
          This repository contains no execution contracts, verified production
          deployment addresses or published independent audit. Do not interpret
          the developer examples as a security-reviewed SDK or usable mainnet
          interface.
        </p>
        <p>
          A dedicated private disclosure channel is not published here.{" "}
          <a href={MAINTAINER_URL} target="_blank" rel="noopener noreferrer">
            Contact the maintainer
          </a>{" "}
          to arrange a private channel before sharing sensitive findings.
        </p>
        <h2 id="availability">What is available</h2>
        <ul>
          <li>Public sandbox: Anvil BNB Smart Chain fork, test funds.</li>
          <li>Landing policy playground: functional client-side evaluation.</li>
          <li>
            SDK and REST execution API: proposed developer interface only.
          </li>
          <li>
            Production networks, contract deployments and audit: not verified in
            this project.
          </li>
          <li>Configuration import from the landing page: not implemented.</li>
        </ul>
        <p>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            View the public source repository ↗
          </a>
        </p>
      </main>
      <Footer />
    </>
  );
}
