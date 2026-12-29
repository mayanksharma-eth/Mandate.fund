import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./load-typescript.mjs";

const { parseWaitlistInput, confirmationHtml } = loadTypeScript(
  "app/lib/waitlist.ts",
);
const mockNext = {
  NextResponse: { json: (body, options) => Response.json(body, options) },
};
function route(fetch, env = {}) {
  return loadTypeScript(
    "app/api/waitlist/route.ts",
    { "next/server": mockNext },
    { process: { env }, fetch },
  );
}
const request = (body) =>
  new Request("http://localhost/api/waitlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

test("preserves email-only requests and validates optional project context", () => {
  assert.deepEqual(parseWaitlistInput({ email: " user@example.com " }), {
    email: "user@example.com",
    building: "",
    useCase: "",
  });
  for (const input of [
    null,
    [],
    {},
    { email: "invalid" },
    { email: "user@example.com", building: 42 },
    { email: "user@example.com", building: "x".repeat(501) },
    { email: "user@example.com", useCase: "untrusted" },
  ])
    assert.equal(parseWaitlistInput(input), null);
});
test("project summaries are escaped before inclusion in confirmation HTML", () => {
  const html = confirmationHtml({
    email: "user@example.com",
    building: '<img src=x onerror="alert(1)">',
    useCase: "trading",
  });
  assert.ok(html.includes("&lt;img"));
  assert.ok(!html.includes("<img src=x"));
  assert.ok(!html.includes("MEV-protected"));
});
test("invalid and malformed requests never contact the email provider", async () => {
  const { POST } = route(() => {
    throw new Error("Unexpected outbound call");
  });
  for (const body of [null, [], {}, { email: "wrong" }])
    assert.equal((await POST(request(body))).status, 400);
  assert.equal(
    (
      await POST(
        new Request("http://localhost/api/waitlist", {
          method: "POST",
          body: "{broken",
        }),
      )
    ).status,
    400,
  );
});
test("unconfigured service returns an actionable error", async () => {
  const { POST } = route(() => {
    throw new Error("Unexpected outbound call");
  });
  assert.equal(
    (await POST(request({ email: "user@example.com" }))).status,
    503,
  );
});
test("success only follows provider acceptance; no real emails are sent in tests", async () => {
  let calls = 0;
  const { POST } = route(
    async (url, options) => {
      calls++;
      assert.equal(url, "https://api.resend.com/emails");
      const body = JSON.parse(options.body);
      assert.equal(body.to, "user@example.com");
      assert.ok(body.html.includes("An agent prototype"));
      return new Response("{}", { status: 200 });
    },
    { RESEND_API: "test-only-placeholder" },
  );
  const response = await POST(
    request({
      email: "user@example.com",
      building: "An agent prototype",
      useCase: "trading",
    }),
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(calls, 1);
});
test("provider details and errors are not returned to visitors", async () => {
  for (const fetch of [
    async () => new Response("private provider detail", { status: 400 }),
    async () => {
      throw new Error("private transport detail");
    },
  ]) {
    const { POST } = route(fetch, { RESEND_API: "test-only-placeholder" });
    const response = await POST(request({ email: "user@example.com" }));
    assert.equal(response.status, 502);
    assert.ok(!(await response.text()).includes("private"));
  }
});
