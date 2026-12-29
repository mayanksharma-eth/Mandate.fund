import { Analytics } from "./components/analytics";
import { DeveloperPlayground } from "./components/developer-playground";
import { EarlyAccess } from "./components/early-access";
import { Footer } from "./components/footer";
import { HeroDemo } from "./components/hero-demo";
import { DocsLink, Navigation, SandboxLink } from "./components/navigation";
import { PolicyPlayground } from "./components/policy-playground";
import { RiskScenarios } from "./components/risk-scenarios";
import { Icon, SectionHeading } from "./components/ui";
import { MAINTAINER_URL } from "./lib/links";

const USE_CASES = [
  {
    icon: "agent",
    index: "01",
    audience: "FOR AGENT DEVELOPERS",
    title: "Autonomous trading agents",
    problem: "A good strategy still needs limits on its authority.",
    workflow:
      "Scope a trading agent to approved tokens and venues. Check each proposed swap against its trade and daily allocation limits.",
    benefit: "Give the agent room to act inside an explicit boundary.",
    cta: "Explore trading permissions",
    href: "#policy-playground",
  },
  {
    icon: "wallet",
    index: "02",
    audience: "FOR TREASURY & PROTOCOL TEAMS",
    title: "Treasury management",
    problem: "Automate routine actions without open-ended spending.",
    workflow:
      "Define an operating allocation, require review above a threshold, and retain an execution record for reconciliation.",
    benefit: "Make financial authority easier to review.",
    cta: "Explore treasury policies",
    href: "#policy-playground",
  },
  {
    icon: "layers",
    index: "03",
    audience: "FOR PORTFOLIO BUILDERS",
    title: "Automated portfolio management",
    problem: "Rebalancing should follow your risk settings.",
    workflow:
      "Have your agent propose allocation adjustments. Validate the instruments, amounts, venues and slippage before a swap.",
    benefit: "Keep allocation workflows within configured risk limits.",
    cta: "Test a rebalancing policy",
    href: "#policy-playground",
  },
  {
    icon: "code",
    index: "04",
    audience: "FOR INFRASTRUCTURE PROVIDERS",
    title: "Agent infrastructure providers",
    problem: "Third-party agents need scoped financial capabilities.",
    workflow:
      "Place an authorization boundary between an agent’s intent and your execution stack. Return structured decisions to the application.",
    benefit: "Build a clearer interface for delegated financial actions.",
    cta: "Explore developer preview",
    href: "#developers",
  },
];

export default function Home() {
  return (
    <>
      <Analytics />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <main id="main-content">
        <section className="hero container">
          <div className="hero-copy">
            <a className="announcement" href="#status">
              <span className="status-dot" />
              <span>THE SANDBOX IS OPEN</span>
              <span className="announcement-divider" />
              Test funds. Real boundaries.
              <Icon name="arrow" size={13} />
            </a>
            <h1>
              Your AI agent
              <br />
              can trade.
              <br />
              <span>
                You decide
                <br className="desktop-break" /> its limits.
              </span>
            </h1>
            <p className="hero-description">
              Give AI agents scoped access to on-chain capital. Set spending
              limits, restrict protocols, simulate transactions and verify every
              execution while retaining control of your wallet.
            </p>
            <div className="hero-actions">
              <SandboxLink hero>
                Try the sandbox <Icon name="arrow" size={16} />
              </SandboxLink>
              <DocsLink />
            </div>
            <p className="hero-assurance">
              <Icon name="shield" size={14} /> Explore with test funds. No real
              capital required.
            </p>
          </div>
          <div className="hero-product">
            <div className="product-frame-label">
              <span className="micro-label">
                INTELLIGENCE IS OPEN-ENDED. AUTHORITY SHOULDN’T BE.
              </span>
              <span className="frame-cross">+</span>
            </div>
            <HeroDemo />
            <div className="product-underlabel">
              <span>
                AGENT → <strong>MANDATE</strong> → CHAIN
              </span>
              <span>BNB SMART CHAIN FORK</span>
            </div>
          </div>
        </section>
        <div className="hero-proof container">
          <span className="micro-label">
            THE EXECUTION LAYER FOR AGENTIC FINANCE
          </span>
          <div>
            <span>
              <Icon name="shield" size={16} /> Scoped permissions
            </span>
            <span>
              <Icon name="code" size={16} /> Pre-execution checks
            </span>
            <span>
              <Icon name="layers" size={16} /> Transparent outcomes
            </span>
          </div>
        </div>
        <section className="section container" id="product">
          <div className="problem-intro">
            <SectionHeading
              eyebrow="INTELLIGENCE NEEDS BOUNDARIES"
              title={
                <>
                  AI agents make decisions.
                  <br />
                  <span className="text-muted">
                    Who controls what they can execute?
                  </span>
                </>
              }
            />
            <p>
              Your agent can choose the next move.
              <br />
              You should choose the rules it plays by.
              <br />
              <span>Explore what happens when a request crosses the line.</span>
            </p>
          </div>
          <RiskScenarios />
        </section>
        <section className="section section-tinted" id="policy-playground">
          <div className="container">
            <div className="heading-with-note">
              <SectionHeading
                eyebrow="YOUR PERMISSIONS, MADE EXPLICIT"
                title={
                  <>
                    Write the rules.
                    <br />
                    <span className="text-muted">Watch the boundary hold.</span>
                  </>
                }
                description="Change a policy. Edit the agent’s request. See exactly why it passes, needs approval, or gets rejected."
              />
              <span className="section-side-note">
                <span className="status-dot" /> Interactive, entirely in your
                browser
              </span>
            </div>
            <PolicyPlayground />
          </div>
        </section>
        <section className="section container" id="how-it-works">
          <SectionHeading
            eyebrow="FROM INTENT TO OUTCOME"
            title={
              <>
                Three stages.
                <br />
                <span className="text-muted">
                  One controlled execution path.
                </span>
              </>
            }
          />
          <div className="steps-grid">
            {[
              {
                icon: "shield",
                title: "Define permissions",
                text: "Choose what the agent can spend, where it can trade and under what conditions.",
              },
              {
                icon: "code",
                title: "Validate execution",
                text: "Check each proposed transaction against the authorized policy and simulate the expected outcome.",
              },
              {
                icon: "check",
                title: "Execute and verify",
                text: "Submit authorized transactions and provide a transparent record of the outcome.",
              },
            ].map((step, i) => (
              <article key={step.title}>
                <div className="step-top">
                  <span className="step-number">0{i + 1}</span>
                  <Icon name={step.icon} size={22} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <details className="architecture">
            <summary>
              <span>
                <Icon name="layers" size={17} /> Under the hood{" "}
                <span className="text-muted">/ Technical architecture</span>
              </span>
              <span className="expand-icon">+</span>
            </summary>
            <div className="architecture-content">
              <p className="fine-print">
                Reference architecture · integration and contract enforcement
                must be verified for each deployment.
              </p>
              <div className="architecture-lane">
                <span className="micro-label">
                  OFF-CHAIN / APPLICATION & EXECUTION SERVICE
                </span>
                <ol>
                  {[
                    "Agent",
                    "Intent",
                    "Policy engine",
                    "Authorization",
                    "Routing",
                    "Simulation",
                  ].map((stage) => (
                    <li key={stage}>
                      {stage}
                      <Icon name="arrow" size={12} />
                    </li>
                  ))}
                </ol>
                <p>
                  Parse intent, evaluate limits and allowlists, request scoped
                  authorization, select supported liquidity and simulate against
                  available chain state.
                </p>
              </div>
              <div className="architecture-lane onchain">
                <span className="micro-label">
                  ON-CHAIN / SETTLEMENT CONTRACT, WHEN DEPLOYED
                </span>
                <ol>
                  <li>
                    Settlement <Icon name="arrow" size={12} />
                  </li>
                  <li>Execution receipt</li>
                </ol>
                <p>
                  Contracts can independently check the authorization, deadline
                  and output constraints encoded in them. This repository
                  contains no contract source or deployment addresses;
                  contract-enforced checks are not verified here.
                  Application-side policies alone are not on-chain guarantees.
                </p>
              </div>
            </div>
          </details>
        </section>
        <section className="section developer-section" id="developers">
          <div className="container">
            <div className="heading-with-note">
              <SectionHeading
                eyebrow="BUILT FOR THE WAY YOU BUILD"
                title={
                  <>
                    Add controlled execution
                    <br />
                    <span className="text-muted">to your agent.</span>
                  </>
                }
                description="A policy in. A decision out. Explore an explicit interface for agent authority, with readable reasons when a request is rejected."
              />
              <span className="badge badge-neutral">
                <Icon name="code" size={14} /> Developer preview
              </span>
            </div>
            <DeveloperPlayground />
          </div>
        </section>
        <section className="section container ecosystem" id="ecosystem">
          <div>
            <SectionHeading
              eyebrow="A LAYER, NOT A REPLACEMENT"
              title={
                <>
                  Works with your existing
                  <br />
                  <span className="text-muted">execution stack.</span>
                </>
              }
              description="Keep your agent’s decision logic. Add an explicit policy boundary before execution. Retain your wallets and liquidity infrastructure where a supported adapter exists."
            />
            <p className="fine-print">
              This is the intended architecture. Compatibility is
              adapter-specific, and no third-party partnership is implied.
            </p>
          </div>
          <div
            className="stack-diagram"
            aria-label="Agent stack with Mandate between applications and execution infrastructure"
          >
            <div className="stack-top">
              <span className="micro-label">YOUR APPLICATION LAYER</span>
              <span>
                <Icon name="agent" /> AI agents & applications
              </span>
            </div>
            <div className="stack-arrows">
              ↓<span>PROPOSED INTENT</span>↓
            </div>
            <div className="stack-mandate">
              <span className="micro-label">MANDATE</span>
              <strong>
                <Icon name="shield" size={20} /> Authorization & execution
                policies
              </strong>
              <span>Define · validate · execute · verify</span>
            </div>
            <div className="stack-arrows">
              ↓<span>AUTHORIZED EXECUTION</span>↓
            </div>
            <div className="stack-bottom">
              {["Wallets", "Liquidity providers", "Solvers", "Blockchains"].map(
                (name) => (
                  <span key={name}>{name}</span>
                ),
              )}
            </div>
          </div>
          <div className="integration-status">
            <div>
              <span className="badge badge-green">Available today</span>
              <h3>Public sandbox</h3>
              <p>
                Anvil fork of BNB Smart Chain using test funds. Local
                landing-page policy playground.
              </p>
            </div>
            <div>
              <span className="badge badge-amber">
                In development / preview
              </span>
              <h3>Developer interface</h3>
              <p>
                Proposed SDK and REST contracts shown here. A published
                execution API is not included in this repository.
              </p>
            </div>
            <div>
              <span className="badge badge-neutral">Planned architecture</span>
              <h3>Composable integrations</h3>
              <p>
                Wallet, venue, solver and account abstraction adapters.
                Availability and network support are not committed.
              </p>
            </div>
          </div>
        </section>
        <section className="section section-tinted" id="use-cases">
          <div className="container">
            <SectionHeading
              eyebrow="PURPOSE-BUILT AUTHORITY"
              title={
                <>
                  Different agents.
                  <br />
                  <span className="text-muted">Explicit boundaries.</span>
                </>
              }
              description="Example workflows for teams building financial automation. Production integration requires separately verified access and capabilities."
            />
            <div className="use-cases-grid">
              {USE_CASES.map((item) => (
                <article className="use-case" key={item.index}>
                  <div className="use-case-top">
                    <span className="icon-square">
                      <Icon name={item.icon} size={22} />
                    </span>
                    <span className="micro-label">{item.index}</span>
                  </div>
                  <span className="micro-label audience-label">
                    {item.audience}
                  </span>
                  <h3>{item.title}</h3>
                  <p className="use-case-problem">{item.problem}</p>
                  <p>{item.workflow}</p>
                  <div className="use-case-benefit">
                    <Icon name="check" size={14} />
                    {item.benefit}
                  </div>
                  <a className="text-link" href={item.href}>
                    {item.cta}
                    <Icon name="arrow" size={14} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section container" id="security">
          <div className="heading-with-note">
            <SectionHeading
              eyebrow="CONTROL STARTS WITH CLARITY"
              title={
                <>
                  Know exactly
                  <br />
                  <span className="text-muted">what you authorize.</span>
                </>
              }
              description="Understand the boundary, the assumptions, and what still needs independent verification before using real capital."
            />
            <a className="text-link" href="/docs#security-model">
              Read the security model <Icon name="arrow" size={14} />
            </a>
          </div>
          <div className="security-summary">
            <div>
              <Icon name="lock" size={20} />
              <h3>No wallet required here</h3>
              <p>
                This landing page never connects to a wallet, asks for keys,
                signs a message or broadcasts a transaction. All examples run
                locally.
              </p>
            </div>
            <div>
              <Icon name="shield" size={20} />
              <h3>Explicit authorization</h3>
              <p>
                The intended model uses scoped, time-limited permissions.
                Sandbox custody, signing and revocation behavior must be checked
                in the demo.
              </p>
            </div>
            <div>
              <Icon name="globe" size={20} />
              <h3>Sandbox, not mainnet</h3>
              <p>
                The public demo uses test funds on an Anvil BNB Smart Chain
                fork. No production deployment or independent audit is verified
                here.
              </p>
            </div>
          </div>
          <div className="security-table-wrap">
            <table className="security-table">
              <caption className="sr-only">
                What is enforced, optimized, and not guaranteed
              </caption>
              <thead>
                <tr>
                  <th scope="col">Boundary</th>
                  <th scope="col">What it covers</th>
                  <th scope="col">Current evidence</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    <span className="table-marker marker-green" /> Enforces in
                    this example
                  </th>
                  <td>
                    Trade limits, allocation, allowlists, slippage settings,
                    expiration and transfer permission. Manual review above a
                    threshold.
                  </td>
                  <td>
                    Client-side evaluation only. No real transaction authority.
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <span className="table-marker marker-blue" /> Attempts to
                    optimize
                  </th>
                  <td>
                    Supported routing and simulation can inform execution
                    choices and estimate outcomes.
                  </td>
                  <td>
                    No measured latency, best-price claim or verified private
                    relay.
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <span className="table-marker marker-red" /> Cannot
                    guarantee
                  </th>
                  <td>
                    Execution, price, MEV protection, market liquidity, future
                    chain state or investment returns.
                  </td>
                  <td>
                    Simulation may differ from settlement. Test results are not
                    production guarantees.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="security-details">
            {[
              [
                "Custody & authorization lifecycle",
                "No funds are held by this landing page. The intended flow is define → authorize → validate → execute → record. Review the actual spender, allowances, signer and chain in the sandbox before authorizing anything.",
              ],
              [
                "Policy enforcement & revocation",
                "The playground evaluates rules in your browser and grants no permissions. Resetting it does not revoke any external permission. A production deployment must document its revocation mechanism, nonce handling, expiry and which constraints are contract-enforced; these are not verified here.",
              ],
              [
                "Simulation & execution assumptions",
                "Simulation is a point-in-time estimate. Chain state, gas, liquidity, token behavior and transaction ordering can change. Availability also depends on RPC providers, routes and network conditions. Never treat a simulated output as a guaranteed fill.",
              ],
              [
                "Contracts, networks & audit status",
                "Demonstration network: Anvil fork of BNB Smart Chain, with test funds. This repository publishes no execution contract addresses, deployment manifests, verified source, audit reports or supported production networks. Production readiness is unverified.",
              ],
              [
                "Known limitations & responsible disclosure",
                "The landing playground is illustrative; USD pricing, rolling spend accounting, signature checks, routing and settlement are not connected. A dedicated private disclosure address is not published in this repository. Use the maintainer profile to request a private channel before sharing sensitive findings.",
              ],
            ].map(([title, body]) => (
              <details key={title}>
                <summary>
                  {title}
                  <span className="expand-icon">+</span>
                </summary>
                <p>
                  {body}
                  {title.includes("disclosure") && (
                    <>
                      {" "}
                      <a
                        href={MAINTAINER_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Contact maintainer ↗
                      </a>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>
        <section className="status-section" id="status">
          <div className="container status-layout">
            <div>
              <span className="eyebrow">
                <span />
                PRODUCT STATUS
              </span>
              <h2>
                A working sandbox.
                <br />
                <span className="text-muted">A clear view of what’s next.</span>
              </h2>
              <p>
                Availability information, not a live uptime monitor.
                <br />
                No adoption or performance metrics are published.
              </p>
            </div>
            <dl className="status-list">
              <div>
                <dt>Sandbox</dt>
                <dd>
                  <span className="status-dot" /> Available to explore
                </dd>
              </div>
              <div>
                <dt>Network</dt>
                <dd>BNB Smart Chain · Anvil fork</dd>
              </div>
              <div>
                <dt>Funds</dt>
                <dd>Test funds only</dd>
              </div>
              <div>
                <dt>Production access</dt>
                <dd className="text-muted">
                  Not verified · request information
                </dd>
              </div>
              <div>
                <dt>Independent audit</dt>
                <dd className="text-muted">
                  No report published in this repository
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="section container final-cta" id="contact">
          <div>
            <span className="eyebrow">
              <span />
              LET YOUR AGENT ACT. KEEP THE AUTHORITY.
            </span>
            <h2>
              Build an agent
              <br />
              you can trust with
              <br />
              <span className="text-accent">defined permissions.</span>
            </h2>
            <p>
              The next generation of financial automation
              <br className="desktop-break" /> needs a better boundary. Start
              testing yours.
            </p>
            <div className="hero-actions">
              <SandboxLink>
                Try the sandbox <Icon name="arrow" size={16} />
              </SandboxLink>
              <a
                className="button button-secondary"
                href={MAINTAINER_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Talk to the founders <Icon name="external" size={15} />
              </a>
            </div>
            <span className="fine-print">
              Test funds only. No real capital required.
              <br />
              Founder contact opens the public maintainer profile.
            </span>
          </div>
          <EarlyAccess />
        </section>
      </main>
      <Footer />
    </>
  );
}
