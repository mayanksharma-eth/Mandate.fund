export type WaitlistInput = {
  email: string;
  building: string;
  useCase: string;
};
const USE_CASES = [
  "",
  "trading",
  "treasury",
  "portfolio",
  "infrastructure",
  "exploring",
];

export function parseWaitlistInput(body: unknown): WaitlistInput | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const {
    email,
    building = "",
    useCase = "",
  } = body as Record<string, unknown>;
  if (
    typeof email !== "string" ||
    typeof building !== "string" ||
    typeof useCase !== "string"
  )
    return null;
  const normalizedEmail = email.trim();
  if (
    normalizedEmail.length > 254 ||
    !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(normalizedEmail) ||
    building.length > 500 ||
    !USE_CASES.includes(useCase)
  )
    return null;
  return { email: normalizedEmail, building: building.trim(), useCase };
}

export function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ]!,
  );
}

export function confirmationHtml(input: WaitlistInput) {
  return `<div style="background:#090c0c;color:#edf0eb;padding:40px 24px;font-family:Arial,sans-serif;line-height:1.7"><div style="max-width:520px;margin:auto"><p style="color:#b4e8b4;font-size:21px">Mandate.</p><h1 style="font-size:26px;font-weight:500">Your interest is confirmed.</h1><p>Thanks for exploring controlled execution for on-chain agents. This email confirms your request; production access and founder follow-up are not automatic.</p>${input.building ? `<h2 style="font-size:16px">Your project summary</h2><p style="white-space:pre-wrap">${escapeHtml(input.building)}</p>` : ""}${input.useCase ? `<p>Use case: ${escapeHtml(input.useCase)}</p>` : ""}<p>The public sandbox uses test funds on an Anvil fork of BNB Smart Chain. Do not send real capital.</p><p><a style="color:#b4e8b4" href="https://demo.mandate.fund">Explore the sandbox →</a></p><p style="font-size:12px;color:#a4aaa5">This form sends a confirmation only. It does not save a persistent lead record or automatically notify the team. Find a founder contact through <a style="color:#b4e8b4" href="https://github.com/mayanksharma-eth">the maintainer profile</a>.</p></div></div>`;
}
