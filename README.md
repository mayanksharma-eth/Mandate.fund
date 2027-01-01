# Mandate.fund

The Next.js landing site for Mandate: policy and execution infrastructure for AI agents operating on-chain. The public demonstration uses an Anvil fork of BNB Smart Chain with test funds. This repository does not contain the demo application, execution contracts, the backend SDK source. It connects to the live versioned sandbox API in the backend repository.

## Run

With Node.js 20+ and the existing dependencies available:

```sh
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npm run start
```

No new dependencies were added for the redesign. The page uses Next.js, React, TypeScript and native browser animation; the earlier Three.js scroll scene and raw HTML injection have been replaced with reusable React components. Existing unused visual-effect dependencies are left in the package manifest to avoid unrelated dependency churn.

`npm run lint` is a dependency-free repository check using the installed TypeScript parser and compiler. It checks unused declarations, JSX button types, placeholder navigation, external link attributes, raw HTML injection and source hygiene. This project does not have ESLint installed.

## Structure

- `app/page.tsx`: landing composition, architecture, ecosystem, use cases, security and availability.
- `app/components/`: navigation, interactive hero, risk scenarios, policy editor, code viewer, email form, footer and analytics hook.
- `app/lib/policy.ts`: pure client-side evaluation with typed policies, requests and three presets.
- `app/lib/examples.ts`: implemented SDK / REST contracts and clearly labeled sample receipts.
- `app/lib/waitlist.ts`: form parsing, input validation and escaped confirmation email markup.
- `app/api/waitlist/route.ts`: existing Resend confirmation flow, retaining email-only request compatibility.
- `app/docs/`, `app/privacy/`, `app/terms/`: real local destinations for documentation and implementation-specific notices.
- `app/robots.ts`, `app/sitemap.ts`, `app/opengraph-image.tsx`: indexability and social preview metadata.
- `tests/`: policy edge cases and mocked email endpoint tests; no real emails are sent.
- `scripts/browser-check.mjs`: optional browser integration checks using an already installed Playwright and Chrome.

## Browser verification

The integration check requires an existing Playwright runtime and browser. It never downloads packages or browser binaries. Set `PLAYWRIGHT_MODULE_PATH` to an existing Playwright module entry point when it is outside this project's dependencies, and `CHROME_EXECUTABLE` to an existing Chrome binary if needed. Run a production server, then:

```sh
node scripts/browser-check.mjs
node scripts/performance-check.mjs
```

Optional `QA_BASE_URL` defaults to `http://localhost:3000`. Screenshots and the verification report go to ignored `.qa/`. The script checks the hero, all risk scenarios, policy edits, presets, code tabs, clipboard, mocked email form states, local links, metadata routes, mobile navigation, reduced motion and layout overflow between 320px and 2560px. Email submission responses are mocked to avoid transmitting user data or invoking Resend.

A real Lighthouse mobile score requires Lighthouse to be available in the review environment. No score is fabricated. The performance check uses 4× CPU slowdown, 150ms latency and 1.6Mbps download throughput with caching disabled, and records local LCP, CLS and startup long tasks. These are diagnostics, not a Lighthouse score or field data.

## Email configuration and limitations

The existing endpoint uses server-only `RESEND_API` and optional `RESEND_FROM_EMAIL`. Keep these outside client code. The project can render without them; form submission returns an explicit unavailable state when unconfigured. Provider failures and timeouts return generic messages, never raw provider responses.

The form sends an email confirmation to the submitted address with an optional escaped project summary. **It does not persist leads or automatically notify the founders.** A production early-access workflow still needs a lead store or CRM, delivery / team notification policy, an owner-approved contact channel and retention details. The UI, privacy notice and confirmation disclose the current behavior. No test invokes the real provider.

## Product truth and integration dependencies

- The hero and risk scenarios are illustrative. The policy playground creates a real, isolated backend session and displays actual decisions after handoff.
- Caps use sold-token units; no pricing feed, rolling daily ledger or USD valuation is connected.
- SDK and REST examples match the implemented v1 API. The TypeScript package is published on npm as `mandate-fund-sdk`.
- Contract source, addresses, independently enforced fields, deployment networks, revocation behavior and independent audit must be supplied and verified before production claims are made.
- The architecture distinguishes application-side checks from potential contract checks. No mainnet, guaranteed-price, guaranteed-execution or MEV-protection claim is made.
- The system status section is availability information, not a live uptime monitor.
- The public GitHub repository is linked; founder contact opens the verified public maintainer profile. No official X account, dedicated responsible-disclosure address or founder inbox is published in this project, so none is invented.
- The privacy and terms pages describe this implementation and evaluation scope. Production service terms and operational retention policies need owner review.

## Analytics

No external analytics provider is connected. `track()` dispatches a name-only `mandate:analytics` browser `CustomEvent`, sets no identifiers and respects Do Not Track / Global Privacy Control. Optional fixed-name backend counters require `NEXT_PUBLIC_MANDATE_ANALYTICS_ENABLED=true` and backend `MANDATE_ANALYTICS_ENABLED=true`; both are disabled on the public deployment. Events include:

- `landing_page_view`
- `hero_sandbox_click`
- `policy_playground_started`
- `policy_playground_completed` (after editing and choosing the playground sandbox CTA)
- `demo_opened`
- `documentation_opened`
- `developer_example_copied`
- `early_access_submitted` (only after confirmation delivery is accepted)

No event includes policy values, agent requests, email, project text, wallet identifiers or financial instructions. The examples themselves remain in React state and reset on reload.

## Design and accessibility

The premium dark design retains Mandate's angular mark, Instrument Sans / Geist Mono typography and an emerald accent. Functional feedback uses semantic green, restrained red and amber. Native controls, visible focus rings, a skip link, live decision announcements, arrow-key code tabs, accessible numeric labels, explicit new-tab cues and reduced-motion behavior are included. The hero's result uses a short sampled damped-spring animation rather than a continuous render loop. Google Fonts remains an external connection and is disclosed on the privacy page.

## Connected policy sandbox

`MANDATE_API_BASE_URL` overrides the server-side origin of the Wallet-Guard backend
(default `https://demo.mandate.fund`)
(e.g. `http://127.0.0.1:8080` locally). Its `/v1/sandbox/sessions` endpoint validates
and persists isolated locked policies. `MANDATE_SANDBOX_ORIGIN` defaults to
`https://demo.mandate.fund`; set the local backend origin for local testing.
No developer API credential is needed or forwarded by this proxy.

The CTA creates an actual backend session, then follows a five-minute single-use
fragment reference. The sandbox redeems it for a one-hour policy-locked credential for evaluation and the explicitly
signed external-wallet fork lifecycle.
No policy is applied to the original shared demo wallet. Unconfigured/unavailable
backends produce an actionable error, never a fabricated session.

The developer API reference is generated from the backend OpenAPI contract:
`node scripts/sync-api-reference.mjs ../Wallet-Guard/src/main/resources/static/developer-openapi.json`.
The SDK source is in `../Wallet-Guard/sdk`; install the published package with `npm install mandate-fund-sdk`.


## Public deployment verification

Deployed through the existing GitHub/Vercel integration on 2026-12-30. The public
landing-to-sandbox handoff and actual backend rejection were verified in Chrome.
A public API/SDK integration test also settled a signed 0.02 BNB wrap and a
0.01 WBNB→USDT swap on chain 31337, comparing receipt hashes and gas to private
fork RPC. The first real policy decision took 3.9 seconds in that run. Full mobile
visual review and extension-wallet signing were not performed.

The backend's `docs/developer/LIVE_DEPLOYMENT.md` records tests and limitations.
