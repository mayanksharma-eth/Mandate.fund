import { NextResponse } from "next/server";
import { confirmationHtml, parseWaitlistInput } from "../../lib/waitlist";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const input = parseWaitlistInput(body);
  if (!input)
    return NextResponse.json(
      { error: "Invalid email or project summary" },
      { status: 400 },
    );

  const apiKey = process.env.RESEND_API;
  if (!apiKey)
    return NextResponse.json(
      { error: "Waitlist is not configured" },
      { status: 503 },
    );

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.RESEND_FROM_EMAIL ?? "Mandate <waitlist@mandate.fund>",
        to: input.email,
        subject: "Your Mandate early-access request",
        html: confirmationHtml(input),
      }),
    });
    if (!response.ok)
      return NextResponse.json(
        { error: "Failed to send confirmation email" },
        { status: 502 },
      );
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Email delivery is temporarily unavailable" },
      { status: 502 },
    );
  }
}
