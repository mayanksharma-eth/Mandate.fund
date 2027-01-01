import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./load-typescript.mjs";
const next = { NextResponse: { json: (body, options) => Response.json(body, options) } };
const valid = { policy: { maxSlippageBps: 30, perTradeCap: { WBNB: "1" } } };
const request = (body, origin) => new Request("https://www.mandate.fund/api/sandbox/sessions", { method: "POST", headers: { "Content-Type": "application/json", ...(origin ? { Origin: origin } : {}) }, body: JSON.stringify(body) });
function route(fetch, env = {}) { return loadTypeScript("app/api/sandbox/sessions/route.ts", { "next/server": next }, { fetch, process: { env } }); }

test("missing configuration and invalid input never produce sandbox success", async () => {
  let calls = 0;
  const { POST } = route(async () => { calls++; }, { MANDATE_API_BASE_URL: "" });
  assert.equal((await POST(request(valid))).status, 503);
  assert.equal((await POST(request({}))).status, 400);
  assert.equal((await POST(request(valid, "https://evil.example"))).status, 403);
  assert.equal((await POST(request({ policy: "x".repeat(5000) }))).status, 413);
  assert.equal(calls, 0);
});
test("forwards only public policy creation and accepts only the configured opaque handoff", async () => {
  let options;
  const redirectUrl = "https://demo.mandate.fund/sandbox.html#session=" + "a".repeat(64);
  const { POST } = route(async (url, init) => { assert.equal(url, "https://demo.mandate.fund/v1/sandbox/sessions"); options = init; return Response.json({ redirectUrl, mode: "policy_locked" }); }, { MANDATE_API_BASE_URL: "https://demo.mandate.fund" });
  const response = await POST(request(valid, "https://www.mandate.fund"));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).redirectUrl, redirectUrl);
  assert.deepEqual(JSON.parse(options.body), valid);
  assert.equal(options.headers.Authorization, undefined);
  assert.equal(options.redirect, "error");
  assert.equal(response.headers.get("cache-control"), "no-store");
});
test("same-origin checks preserve the public host behind Next's internal URL", async () => {
  const redirectUrl = "https://demo.mandate.fund/sandbox.html#session=" + "a".repeat(64);
  const { POST } = route(async () => Response.json({ redirectUrl, mode: "policy_locked" }), { MANDATE_API_BASE_URL: "https://demo.mandate.fund" });
  const incoming = new Request("http://localhost:13000/api/sandbox/sessions", { method: "POST", headers: { "Content-Type": "application/json", Host: "127.0.0.1:13000", Origin: "http://127.0.0.1:13000" }, body: JSON.stringify(valid) });
  assert.equal((await POST(incoming)).status, 200);
});

test("provider errors and untrusted redirect destinations are not leaked or followed", async () => {
  for (const redirectUrl of ["https://evil.example/sandbox.html#session=" + "a".repeat(64), "https://demo.mandate.fund/?token=secret", "javascript:alert(1)"]) {
    const { POST } = route(async () => Response.json({ redirectUrl, mode: "policy_locked" }), { MANDATE_API_BASE_URL: "https://demo.mandate.fund" });
    assert.equal((await POST(request(valid))).status, 502);
  }
  const { POST } = route(async () => Response.json({ error: { message: "internal credentials" } }, { status: 503 }), { MANDATE_API_BASE_URL: "https://demo.mandate.fund" });
  const response = await POST(request(valid));
  assert.equal(response.status, 502); assert.doesNotMatch(await response.text(), /internal credentials/);
});

test("privacy preference headers survive the onboarding proxy", async () => {
  const { POST } = route(async (_url, options) => {
    assert.equal(options.headers.DNT, "1"); assert.equal(options.headers["Sec-GPC"], "1");
    return Response.json({ redirectUrl: "https://demo.mandate.fund/sandbox.html#session=" + "a".repeat(64), mode: "policy_locked" });
  }, { MANDATE_API_BASE_URL: "https://demo.mandate.fund" });
  const incoming = request(valid); incoming.headers.set("DNT", "1"); incoming.headers.set("Sec-GPC", "1");
  assert.equal((await POST(incoming)).status, 200);
});


test("production onboarding defaults to the existing first-party sandbox", async () => {
  const redirectUrl = "https://demo.mandate.fund/sandbox.html#session=" + "a".repeat(64);
  const { POST } = route(async (url, options) => {
    assert.equal(url, "https://demo.mandate.fund/v1/sandbox/sessions");
    assert.equal(options.headers.Authorization, undefined);
    return Response.json({ redirectUrl, mode: "policy_locked" });
  });
  const result = await POST(request(valid));
  assert.equal(result.status, 200);
  assert.equal((await result.json()).redirectUrl, redirectUrl);
});


test("optional session constraints are forwarded without credentials; unknown top-level fields fail closed", async () => {
  const input = { ...valid, constraints: { dailyTokenCap: { WBNB: "0.02" }, allowedProtocols: ["PancakeSwap V2"] } };
  let sent = 0;
  const { POST } = route(async (_url, options) => {
    sent++; assert.deepEqual(JSON.parse(options.body), input); assert.equal(options.headers.Authorization, undefined);
    return Response.json({ redirectUrl: "https://demo.mandate.fund/sandbox.html#session=" + "a".repeat(64), mode: "policy_locked" });
  });
  assert.equal((await POST(request(input))).status, 200);
  assert.equal((await POST(request({ ...input, tenant: "foreign" }))).status, 400); assert.equal(sent, 1);
});
