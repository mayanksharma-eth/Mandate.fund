import assert from "node:assert/strict";
import fs from "node:fs";

// Uses an already installed Playwright runtime. Never downloads a browser or package.
const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE_PATH ?? "playwright"
);
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROME_EXECUTABLE
    ? { executablePath: process.env.CHROME_EXECUTABLE }
    : {}),
});
const baseURL = process.env.QA_BASE_URL ?? "http://localhost:3000";
const output = ".qa";
fs.mkdirSync(output, { recursive: true });
const errors = [];
const results = [];
function recordResult(message) {
  results.push(message);
  console.log(message);
}
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
  });
  page.on("pageerror", (error) => errors.push(error.message));
  const events = [];
  await page.exposeFunction("recordAnalytics", (name) => events.push(name));
  await page.addInitScript(() => {
    window.addEventListener("mandate:analytics", (event) =>
      window.recordAnalytics(event.detail.name),
    );
    window.__vitals = { lcp: 0, cls: 0 };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        window.__vitals.lcp = entry.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        if (!entry.hadRecentInput) window.__vitals.cls += entry.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto(baseURL, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${output}/desktop.png`, fullPage: true });
  await page.screenshot({ path: `${output}/desktop-hero.png` });
  assert.equal(
    await page.title(),
    "Mandate — Your AI agent can trade. You decide its limits.",
  );
  assert.equal(await page.locator("h1").count(), 1);
  await page
    .getByRole("button", { name: "Try an allowed transaction" })
    .click();
  await page.getByText("Transaction allowed.", { exact: true }).waitFor();
  assert.equal(
    await page.locator(".execution-progress li.complete").count(),
    7,
  );
  await page.getByRole("button", { name: "Try a blocked transaction" }).click();
  await page.getByText("Transaction blocked.", { exact: true }).waitFor();
  recordResult(
    "Hero: blocked and allowed sequences, all seven execution stages.",
  );

  for (const title of [
    "Oversized trade",
    "Unapproved protocol",
    "External transfer",
    "Excessive slippage",
  ]) {
    await page.getByRole("button", { name: new RegExp(title) }).click();
    assert.equal(
      await page.locator(".scenario-decision .badge").innerText(),
      "Blocked by example policy",
    );
  }
  recordResult("All four supported interactive risk scenarios.");

  const policy = page.locator(".policy-editor");
  const request = page.locator(".request-editor");
  await request.getByLabel("Request amount", { exact: true }).fill("5");
  await page.getByText("Preview: request exceeds a token budget", { exact: true }).waitFor();
  await policy.getByLabel("Maximum trade amount", { exact: true }).fill("6");
  await page.getByText("Preview: request is within token budgets", { exact: true }).waitFor();
  await policy.getByText("Enable daily token budgets", { exact: true }).click();
  await page.getByText("Preview: request exceeds a token budget", { exact: true }).waitFor();
  await policy.getByLabel("Daily WBNB budget", { exact: true }).fill("6");
  await page.getByText("Preview: request is within token budgets", { exact: true }).waitFor();
  await policy.getByText("Enable USD input budgets", { exact: true }).click();
  await policy.getByLabel("Maximum trade USD", { exact: true }).fill("10");
  await policy.getByLabel("Daily USD budget", { exact: true }).fill("20");
  await policy.getByLabel("Permitted output tokens", { exact: true }).selectOption("WBNB,USDT");
  await policy.getByLabel("Permitted swap provider", { exact: true }).selectOption("PancakeSwap V2");
  await request.getByLabel("Request amount", { exact: true }).fill("");
  await page.getByText("Check your inputs", { exact: true }).waitFor();
  assert.equal(await page.getByRole("button", { name: "Test this policy in the sandbox" }).isDisabled(), true);
  await policy.getByLabel("Maximum trade amount", { exact: true }).fill("1");
  await request.getByLabel("Request amount", { exact: true }).fill("2");
  await page.getByText("Preview: request exceeds a token budget", { exact: true }).waitFor();
  recordResult("Playground: exact token caps, daily budgets, USD controls, output/provider restrictions and invalid-input refusal.");

  await page.getByRole("tab", { name: "TypeScript", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(
    await page
      .getByRole("tab", { name: "REST API", exact: true })
      .getAttribute("aria-selected"),
    "true",
  );
  await page.getByRole("tab", { name: "Policy JSON", exact: true }).click();
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy Policy JSON example" }).click();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  assert.equal(JSON.parse(clipboard).maxSlippageBps, 30);
  assert.equal(JSON.parse(clipboard).perTradeCap.WBNB, "1");
  await page
    .getByRole("tab", { name: "Execution receipt", exact: true })
    .click();
  assert.ok(
    (await page.locator("#code-panel").innerText()).includes(
      "mandate.executions.receipt",
    ),
  );
  recordResult(
    "Code tabs: arrow-key navigation, valid JSON, clipboard and receipt.",
  );

  const form = page.locator("#early-access");
  await page.route("**/api/waitlist", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: '{"error":"Waitlist is not configured"}',
    }),
  );
  await form.getByLabel("Work email").fill("test@example.com");
  await form.getByRole("button", { name: "Request early access" }).click();
  await form.getByRole("alert").waitFor();
  assert.ok(
    (await form.getByRole("alert").innerText()).includes("unavailable"),
  );
  await page.route("**/api/waitlist", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: '{"ok":true}',
    }),
  );
  await form.getByRole("button", { name: "Request early access" }).click();
  await form.getByRole("heading", { name: "Check your inbox." }).waitFor();
  recordResult(
    "Early-access form: mocked unavailable and successful states. No email transmitted.",
  );

  const links = await page
    .locator("a[href]")
    .evaluateAll((anchors) => anchors.map((a) => a.getAttribute("href")));
  const localLinks = [
    ...new Set(
      links.filter((href) => href.startsWith("/") || href.startsWith("#")),
    ),
  ];
  for (const href of localLinks) {
    const url = new URL(href, baseURL);
    const response = await page.request.get(url.origin + url.pathname);
    assert.equal(response.status(), 200, href);
    if (url.hash) {
      const text = await response.text();
      assert.ok(
        text.includes(`id="${url.hash.slice(1)}"`),
        `Missing anchor: ${href}`,
      );
    }
  }
  for (const route of [
    "/docs",
    "/docs/api",
    "/privacy",
    "/terms",
    "/robots.txt",
    "/sitemap.xml",
    "/opengraph-image",
  ])
    assert.equal(
      (await page.request.get(baseURL + route)).status(),
      200,
      route,
    );
  assert.equal(
    (await page.request.get(baseURL + "/not-a-real-page")).status(),
    404,
  );
  assert.equal(await page.locator('a[href="#"]').count(), 0);
  const sandboxLinks = await page
    .locator('a[href="https://demo.mandate.fund"]')
    .count();
  assert.ok(sandboxLinks >= 5);
  assert.ok(events.includes("landing_page_view"));
  assert.ok(events.includes("policy_playground_started"));
  assert.ok(events.includes("developer_example_copied"));
  assert.ok(events.includes("early_access_submitted"));
  recordResult(
    `${localLinks.length} unique local navigation targets, metadata endpoints and 404 checked; all sandbox CTAs point to demo.mandate.fund.`,
  );

  await page.context().route(/^https:\/\/demo\.mandate\.fund/, (route) =>
    route.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<title>Mock sandbox</title>",
    }),
  );
  const popupPromise = page.waitForEvent("popup");
  await page.locator(".hero-actions").first().getByRole("link", { name: /Try the sandbox/ }).click();
  await (await popupPromise).close();
  let imported;
  await page.route("**/api/sandbox/sessions", route => {
    imported = route.request().postDataJSON();
    return route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({redirectUrl:"https://demo.mandate.fund/sandbox.html#session=mock-browser-handoff"})});
  });
  await page.getByRole("button", { name: "Test this policy in the sandbox" }).click();
  await page.waitForURL("https://demo.mandate.fund/sandbox.html*");
  assert.equal(imported.policy.perTradeCap.WBNB,"1");
  assert.equal(imported.constraints.dailyTokenCap.WBNB,"6");
  assert.equal(imported.constraints.maxTradeUSD,"10");
  assert.deepEqual(imported.constraints.allowedProtocols,["PancakeSwap V2","WBNB.deposit"]);
  await page.goBack({waitUntil:"networkidle"});
  await page
    .locator(".hero-actions")
    .first()
    .getByRole("link", { name: /Read the docs/ })
    .click();
  await page.waitForURL("**/docs");
  await page.goBack({ waitUntil: "networkidle" });
  for (const event of [
    "hero_sandbox_click",
    "demo_opened",
    "policy_playground_completed",
    "documentation_opened",
  ])
    assert.ok(events.includes(event), event);
  recordResult(
    "Name-only analytics events observed; sandbox navigation mocked to avoid external execution.",
  );

  const layout = [];
  for (const width of [320, 375, 390, 650, 768, 1024, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: width < 650 ? 844 : 1000 });
    await page.goto(baseURL, { waitUntil: "networkidle" });
    const measure = await page.evaluate(() => ({
      viewport: innerWidth,
      document: document.documentElement.scrollWidth,
      overflow: [...document.querySelectorAll("main *")]
        .filter(
          (e) =>
            e.getBoundingClientRect().right > innerWidth + 1 &&
            getComputedStyle(e).position !== "absolute",
        )
        .slice(0, 5)
        .map((e) => e.className),
    }));
    assert.ok(
      measure.document <= width,
      `Overflow at ${width}: ${JSON.stringify(measure)}`,
    );
    layout.push({ width, ...measure });
    if ([320, 390, 768, 1440, 2560].includes(width))
      await page.screenshot({
        path: `${output}/layout-${width}.png`,
        fullPage: true,
      });
    if (width === 390) {
      await page.screenshot({ path: `${output}/mobile-hero.png` });
      await page
        .getByRole("button", { name: "Open navigation", exact: true })
        .click();
      assert.equal(
        await page
          .getByRole("button", { name: "Close navigation", exact: true })
          .getAttribute("aria-expanded"),
        "true",
      );
      await page.keyboard.press("Escape");
      assert.equal(
        await page
          .getByRole("button", { name: "Open navigation", exact: true })
          .getAttribute("aria-expanded"),
        "false",
      );
      await page
        .getByRole("button", { name: "Open navigation", exact: true })
        .click();
      await page
        .getByRole("navigation", { name: "Main navigation" })
        .getByRole("link", { name: "Security", exact: true })
        .click();
      assert.equal(
        await page
          .getByRole("button", { name: "Open navigation", exact: true })
          .getAttribute("aria-expanded"),
        "false",
      );
    }
  }
  for (const pathname of ["/docs", "/docs/api", "/privacy", "/terms"]) {
    await page.goto(baseURL + pathname, { waitUntil: "networkidle" });
    assert.equal(
      await page.locator('link[rel="canonical"]').getAttribute("href"),
      "https://mandate.fund" + pathname,
    );
    const anchors = await page
      .locator("a[href]")
      .evaluateAll((items) => items.map((item) => item.getAttribute("href")));
    for (const href of [
      ...new Set(
        anchors.filter((href) => href.startsWith("/") || href.startsWith("#")),
      ),
    ]) {
      const url = new URL(href, baseURL + pathname);
      const response = await page.request.get(url.origin + url.pathname);
      assert.equal(response.status(), 200, pathname + " → " + href);
      if (url.hash)
        assert.ok(
          (await response.text()).includes(`id="${url.hash.slice(1)}"`),
          pathname + " → " + href,
        );
    }
  }
  recordResult(
    "Documentation, API preview, privacy and terms: all internal links, anchors and canonical metadata checked.",
  );

  const reduced = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await reduced.goto(baseURL, { waitUntil: "networkidle" });
  await reduced
    .getByRole("button", { name: "Try an allowed transaction" })
    .click();
  await reduced
    .getByText("Transaction allowed.", { exact: true })
    .waitFor({ timeout: 500 });
  recordResult(
    "Responsive layouts 320–2560px, mobile navigation and reduced-motion execution.",
  );
  assert.deepEqual(errors, []);
  const report = {
    results,
    layout,
    events: [...new Set(events)],
    errors,
    vitals: await page.evaluate(() => window.__vitals),
  };
  fs.writeFileSync(
    `${output}/browser-report.json`,
    JSON.stringify(report, null, 2),
  );
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
