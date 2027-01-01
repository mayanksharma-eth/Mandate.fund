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
      "Scope a trading agent to approved tokens and venues. Check each proposed swap against its token-unit cap and slippage limit.",
    benefit: "Give the agent room to act inside an explicit boundary.",
    cta: "Explore trading permissions",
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
              Let your agent draft a swap. Set token-unit limits, inspect
              simulations, and authorize each execution with your own wallet.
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
                description="Set a token-unit cap. Import your policy into an isolated sandbox and inspect the backend decision."
              />
              <span className="section-side-note">
                <span className="status-dot" /> Isolated backend sessions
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
                text: "Set token-unit caps and slippage limits.",
              },
              {
                icon: "code",
                title: "Validate execution",
                text: "Evaluate the request, then simulate its actual route.",
              },
              {
                icon: "check",
                title: "Execute and inspect",
                text: "Sign explicitly, execute once, inspect the receipt.",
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
                  ON-CHAIN / EXISTING ORDER CONTRACT
                </span>
                <ol>
                  <li>
                    Settlement <Icon name="arrow" size={12} />
                  </li>
                  <li>Execution receipt</li>
                </ol>
                <p>
                  MandateOrders checks Permit2 order signatures, oracle triggers,
                  routers and minimum output on the fork. Swap token caps and
                  slippage policies are enforced by the backend; they are not
                  independent on-chain wallet restrictions.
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
                <Icon name="code" size={14} /> Sandbox developer API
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
              description="Reuse your agent and external wallet with the supported BSC-fork execution routes."
            />
            <p className="fine-print">
              Compatibility is adapter-specific; no partnership is implied.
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
          <div className="integration-status" id="status">
            <div>
              <span className="badge badge-green">Available today</span>
              <h3>Public sandbox</h3>
              <p>
                Isolated policy sessions and the original trading demo on an
                Anvil fork of BNB Smart Chain, chain 31337.
              </p>
            </div>
            <div>
              <span className="badge badge-amber">
                In development / preview
              </span>
              <h3>Developer interface</h3>
              <p>
                Versioned policy and external-wallet swap endpoints in the
                existing backend. Published TypeScript SDK: mandate-fund-sdk.
              </p>
            </div>
            <div>
              <span className="badge badge-neutral">Fork integrations</span>
              <h3>Composable integrations</h3>
              <p>
                PancakeSwap and Uniswap routes in the BSC fork. SDK 0.3 supports
                supplied EIP-1193 and Privy-compatible providers. Real Safe owner
                authorization and tenant MCP use the fork API. Tenant LIMIT and
                STOP_LOSS orders require external signatures. Hosted Privy and a
                private-fork CoW solver remain unavailable.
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
                  <p>{item.workflow}</p>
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
                    the fork sandbox
                  </th>
                  <td>
                    Token-unit trade caps, slippage, token/router allowlists,
                    signature ownership, deadlines and nonce replay protection.
                  </td>
                  <td>
                    Backend policy tests and existing contract tests. Session policies
                    stay locked; external-wallet signatures authorize fork swaps.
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
                "Policy enforcement & revocation",
                "Developer intents are bound to a tenant and policy version. Changing or revoking the policy prevents future execution admission. Transactions already admitted or sent cannot be undone. Swap policies are application-enforced; existing order constraints are contract-enforced.",
              ],
              [
                "Contracts, networks & audit status",
                "Test funds on chain 31337 only. Contract source and deployment logic live in the backend repository. No independent audit or production deployment is claimed. Runtime fork addresses can change; inspect the active backend before signing.",
              ],
              [
                "Known limitations & responsible disclosure",
                "Tenant stop-loss/limit orders run on the private fork with external wallet signatures. Production execution is unavailable. Request a private channel from the maintainer before sharing sensitive findings.",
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
