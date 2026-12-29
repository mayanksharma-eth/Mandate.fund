import assert from "node:assert/strict";
import fs from "node:fs";

const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE_PATH ?? "playwright"
);
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROME_EXECUTABLE
    ? { executablePath: process.env.CHROME_EXECUTABLE }
    : {}),
});
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
  });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: 1_600_000 / 8,
    uploadThroughput: 750_000 / 8,
  });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.addInitScript(() => {
    window.__measure = { lcp: 0, cls: 0, longTaskBlocking: 0 };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        window.__measure.lcp = entry.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        if (!entry.hadRecentInput) window.__measure.cls += entry.value;
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        window.__measure.longTaskBlocking += Math.max(0, entry.duration - 50);
    }).observe({ type: "longtask", buffered: true });
  });
  await page.goto(process.env.QA_BASE_URL ?? "http://localhost:3000", {
    waitUntil: "networkidle",
  });
  const measured = await page.evaluate(() => ({
    ...window.__measure,
    fcp:
      performance.getEntriesByName("first-contentful-paint")[0]?.startTime ??
      null,
    sameOriginTransferBytes: performance
      .getEntriesByType("resource")
      .filter((entry) => entry.name.startsWith(location.origin))
      .reduce((sum, entry) => sum + entry.transferSize, 0),
    resources: performance.getEntriesByType("resource").length,
  }));
  const report = {
    profile: {
      width: 390,
      cpuSlowdown: 4,
      latencyMs: 150,
      downloadMbps: 1.6,
      cache: "disabled",
    },
    ...measured,
    note: "Local Chrome diagnostics, not a Lighthouse score or field Core Web Vitals. Long-task blocking includes all observed startup tasks.",
  };
  fs.mkdirSync(".qa", { recursive: true });
  fs.writeFileSync(
    ".qa/mobile-performance.json",
    JSON.stringify(report, null, 2),
  );
  console.log(JSON.stringify(report, null, 2));
  assert.ok(
    measured.lcp > 0 && measured.lcp < 2500,
    `Mobile LCP is ${measured.lcp}ms`,
  );
  assert.ok(measured.cls < 0.1, `Mobile CLS is ${measured.cls}`);
} finally {
  await browser.close();
}
