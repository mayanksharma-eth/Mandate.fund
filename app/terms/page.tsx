import type { Metadata } from "next";
import { Footer } from "../components/footer";
import { Navigation } from "../components/navigation";

export const metadata: Metadata = {
  title: "Terms of use — evaluation scope",
  description:
    "The scope and limitations of Mandate’s illustrative landing examples and test-fund sandbox.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <main id="main-content" className="container document-main">
        <span className="eyebrow">
          <span />
          TERMS / EVALUATION SCOPE
        </span>
        <h1>Explore with test funds.</h1>
        <p className="document-lead">
          This page explains the evaluation scope of the current landing
          experience. It is not a production service agreement, an offer of
          investment services or a commitment to provide access.
        </p>
        <h2>Illustrative functionality</h2>
        <p>
          The policy playground, animated transaction, code snippets and
          execution receipts are educational examples. A positive local decision
          does not authorize or execute an on-chain action. The developer API is
          a proposed interface, not a published service.
        </p>
        <h2>Sandbox use</h2>
        <p>
          The linked public demo uses an Anvil fork of BNB Smart Chain with test
          funds. Do not send real capital on the basis of this page. Inspect the
          environment, chain and authorization prompts in the separate sandbox
          before interacting with it.
        </p>
        <h2>No promised financial outcome</h2>
        <p>
          No execution, price, liquidity, latency, MEV protection, future
          availability or investment outcome is guaranteed by these examples.
          Simulations can differ from actual settlement. This page does not
          provide a verified production deployment or independent audit.
        </p>
        <h2>Early access and external services</h2>
        <p>
          The early-access form requests an email confirmation. It does not
          grant production access or promise a response time. External services,
          including the separate sandbox and GitHub, operate independently of
          this landing page.
        </p>
        <h2>Before production use</h2>
        <p>
          A production integration needs separately verified deployment
          information, technical documentation, security review and applicable
          service terms. Those dependencies are not supplied by this repository.{" "}
          <a href="/docs#security-model">
            Review the current security limitations
          </a>{" "}
          and contact the maintainer through the{" "}
          <a
            href="https://github.com/mayanksharma-eth"
            target="_blank"
            rel="noopener noreferrer"
          >
            public profile
          </a>{" "}
          with questions.
        </p>
      </main>
      <Footer />
    </>
  );
}
