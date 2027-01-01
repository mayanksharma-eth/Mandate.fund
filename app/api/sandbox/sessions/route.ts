import { NextResponse } from "next/server";

/** Public onboarding proxy. No developer credential is sent to the browser or backend. */
export async function POST(request: Request) {
  const respond = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  const publicOrigin = `${requestUrl.protocol}//${request.headers.get("host") ?? requestUrl.host}`;
  if (origin && origin !== publicOrigin)
    return respond({ error: "Origin is not allowed" }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return respond({ error: "Use application/json" }, 415);
  let input: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return respond({ error: "Policy is required" }, 400);
    const chunks: Uint8Array[] = [];
    let size = 0;
    for (;;) {
      const result = await reader.read();
      if (result.done) break;
      size += result.value.byteLength;
      if (size > 4096) { await reader.cancel(); return respond({ error: "Policy is too large" }, 413); }
      chunks.push(result.value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    input = JSON.parse(new TextDecoder().decode(bytes));
  } catch { return respond({ error: "Invalid JSON" }, 400); }
  if (!input || typeof input !== "object" || Array.isArray(input) || Object.keys(input).some(key => !["policy", "constraints"].includes(key)) || !("policy" in input))
    return respond({ error: "Send a policy configuration" }, 400);
  const base = process.env.MANDATE_API_BASE_URL ?? "https://demo.mandate.fund";
  if (!base) return respond({ error: "Sandbox onboarding is not configured yet. Use the separate trading demo or try again later." }, 503);
  try {
    const baseUrl = new URL(base);
    if (!(baseUrl.protocol === "https:" || (baseUrl.protocol === "http:" && ["localhost", "127.0.0.1"].includes(baseUrl.hostname))) || baseUrl.username || baseUrl.password || baseUrl.search || baseUrl.hash || baseUrl.pathname !== "/")
      return respond({ error: "Sandbox onboarding configuration is invalid" }, 503);
    const response = await fetch(`${baseUrl.origin}/v1/sandbox/sessions`, {
      method: "POST", headers: { "Content-Type": "application/json", ...(request.headers.get("DNT") === "1" ? { DNT: "1" } : {}), ...(request.headers.get("Sec-GPC") === "1" ? { "Sec-GPC": "1" } : {}) }, body: JSON.stringify(input),
      signal: AbortSignal.timeout(10000), redirect: "error", cache: "no-store", credentials: "omit",
    });
    const result = await response.json();
    if (!response.ok)
      return respond({ error: response.status === 400 ? "The backend rejected this policy. Check token caps and slippage." : "Sandbox is temporarily unavailable. Please try again later." }, response.status === 400 ? 400 : response.status === 429 ? 429 : 502);
    const redirect = new URL(result.redirectUrl);
    const sandboxOrigin = new URL(process.env.MANDATE_SANDBOX_ORIGIN ?? "https://demo.mandate.fund").origin;
    if (redirect.origin !== sandboxOrigin || redirect.pathname !== "/sandbox.html" || redirect.search || !/^#session=[a-f0-9]{64}$/.test(redirect.hash) || result.mode !== "policy_locked")
      return respond({ error: "The backend returned an invalid sandbox link" }, 502);
    return respond({ redirectUrl: redirect.href, mode: "policy_locked" });
  } catch { return respond({ error: "Sandbox is temporarily unavailable. Please try again later." }, 502); }
}
