import type { Metadata } from "next";
import { Footer } from "../components/footer";
import { Navigation } from "../components/navigation";

export const metadata: Metadata = {
  title: "Privacy — landing page data practices",
  description:
    "How this Mandate landing page handles local examples, analytics events and email confirmation requests.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navigation />
      <main id="main-content" className="container document-main">
        <span className="eyebrow">
          <span />
          PRIVACY / THIS LANDING PAGE
        </span>
        <h1>Your policy. Clear data boundaries.</h1>
        <p className="document-lead">
          This notice describes the behavior implemented in this landing
          repository. The separate sandbox and external services have their own
          data practices.
        </p>
        <h2>Interactive examples</h2>
        <p>
          The local preview stays in browser memory until you choose to test
          your policy in the sandbox. That action sends the configured token cap
          and slippage limit to the backend, which stores them in a unique
          policy-locked session for one hour. The link expires after five minutes
          and can be redeemed once. The sandbox keeps its policy-locked session credential
          in tab-scoped sessionStorage. If you connect an external wallet, the backend
          stores its intent, explicit signature until execution, and execution
          record under your session. External wallet keys never leave that wallet.
          The optional disposable wallet generates a test key in page memory,
          never sends it to the server, and loses it on reload. Ownership-proven
          fork funding records the receiving address, admission status and
          transaction evidence separately from analytics.
        </p>
        <h2>Developer sign-in and application keys</h2>
        <p>
          Developer sign-in uses a five-minute wallet ownership challenge and a
          one-hour management session. The backend stores wallet-bound ownership
          challenges, hashed credentials, key names, scopes, expiry and revocation
          metadata. Application secrets are shown once and never retained in key
          listings or the page’s browser storage. Signing in or creating a key
          grants no independent permission to spend from a wallet.
        </p>
        <h2>Analytics events</h2>
        <p>
          No third-party analytics provider is required. Name-only browser
          events are always available locally. When aggregate measurement is
          explicitly enabled by the deployment, selected event names are sent
          to Mandate’s backend. It counts UTC-day totals and actual API
          activation milestones, respecting Do Not Track and Global Privacy
          Control. There are no tracking cookies or cross-device identifiers.
        </p>
        <p>
          Events contain no email address, project summary, policy configuration,
          API credential, wallet details, signature or financial instructions.
          Developer activation uses a hash of the existing tenant identifier for
          milestone deduplication. Aggregate counters and tenant pseudonyms are
          retained for 30 days. Expired sandbox policies and credentials are
          deleted automatically; versioned API execution records have separate
          retention and are not analytics data.
        </p>
        <h2>Early-access form</h2>
        <p>
          Submitting the form sends your email and optional project description
          and use-case category to the landing server and the configured Resend
          email service. The server uses those details to send a confirmation
          and request summary to your address. This implementation does not save
          the form to a persistent lead database or notify the founders
          automatically. Never include secrets, wallet details or sensitive
          instructions.
        </p>
        <h2>Third-party connections</h2>
        <p>
          The page requests Instrument Sans and Geist Mono from Google Fonts;
          those requests expose normal connection information such as your IP
          address to that service. Opening the sandbox, GitHub or the maintainer
          profile navigates to a separate service. The hosting platform and
          email provider may retain operational logs under their own policies;
          this repository does not configure their retention.
        </p>
        <h2>Questions and requests</h2>
        <p>
          Use the{" "}
          <a
            href="https://github.com/mayanksharma-eth"
            target="_blank"
            rel="noopener noreferrer"
          >
            public maintainer profile
          </a>{" "}
          to find a contact channel. A dedicated privacy mailbox and
          data-retention schedule are not published in this repository. Do not
          post personal information in public issues.
        </p>
      </main>
      <Footer />
    </>
  );
}
