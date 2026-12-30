import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const reply = (accepted: boolean, status = 200) => NextResponse.json({ accepted }, { status, headers: { "Cache-Control": "no-store" } });
  if (process.env.NEXT_PUBLIC_MANDATE_ANALYTICS_ENABLED !== "true" || request.headers.get("DNT") === "1" || request.headers.get("Sec-GPC") === "1") return reply(false);
  const requestUrl = new URL(request.url);
  const publicOrigin = `${requestUrl.protocol}//${request.headers.get("host") ?? requestUrl.host}`;
  if (request.headers.get("Origin") && request.headers.get("Origin") !== publicOrigin) return reply(false, 403);
  const reader = request.body?.getReader();
  if (!reader) return reply(false, 400);
  let body = "";
  const decoder = new TextDecoder();
  for (;;) {
    const result = await reader.read(); if (result.done) break;
    body += decoder.decode(result.value, { stream: true });
    if (body.length > 256) { await reader.cancel(); return reply(false, 413); }
  }
  try {
    const input = JSON.parse(body);
    if (!input || Object.keys(input).length !== 1 || !["landing_page_view", "policy_playground_started", "sdk_example_copied", "api_access_requested"].includes(input.event)) return reply(false, 400);
    const url = new URL(process.env.MANDATE_API_BASE_URL ?? "https://demo.mandate.fund");
    if (!(url.protocol === "https:" || (url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname))) || url.username || url.password || url.search || url.hash || url.pathname !== "/") return reply(false);
    const result = await fetch(url.origin + "/v1/analytics/events", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ event: input.event }), signal: AbortSignal.timeout(3000), redirect: "error", cache: "no-store", credentials: "omit" });
    return reply(result.ok && (await result.json()).accepted === true);
  } catch { return reply(false); }
}
