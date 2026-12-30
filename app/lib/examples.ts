export const EXAMPLES = {
  TypeScript: `// Local SDK build: see the quickstart. Package is unpublished.
import { Mandate } from "@mandate/sdk";

const mandate = new Mandate({
  environment: "sandbox",
  baseUrl: process.env.MANDATE_BASE_URL,
  apiKey: process.env.MANDATE_API_KEY
});
const policy = await mandate.policies.create({
  maxSlippageBps: 30,
  perTradeCap: { WBNB: "1" }
});
const decision = await mandate.policies.evaluate({
  policyId: policy.id,
  intent: {
    action: "swap", tokenIn: "WBNB", tokenOut: "USDT",
    amount: "2", slippageBps: 30
  }
});
console.log(decision);`,
  "REST API": `# Set MANDATE_BASE_URL to your configured backend.
# Create a policy first; use its returned id below.
curl -X POST "$MANDATE_BASE_URL/v1/policies" \\
  -H "Authorization: Bearer $MANDATE_API_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: example-policy-001" \\
  -d '{"maxSlippageBps":30,"perTradeCap":{"WBNB":"1"}}'

curl -X POST "$MANDATE_BASE_URL/v1/policies/POLICY_ID/evaluate" \\
  -H "Authorization: Bearer $MANDATE_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"intent":{"action":"swap","tokenIn":"WBNB","tokenOut":"USDT","amount":"2","slippageBps":30}}'`,
  "Policy JSON": JSON.stringify({ maxSlippageBps: 30, perTradeCap: { WBNB: "1" } }, null, 2),
  "Execution receipt": `// After you create, simulate, and explicitly sign an intent:
const result = await mandate.intents.execute(intent.id);
// Unknown settlement must be inspected, never blindly retried.
if (["UNKNOWN", "EXECUTING"].includes(result.status)) {
  console.log(await mandate.intents.get(intent.id));
} else {
  console.log(await mandate.executions.receipt(intent.id));
}
// Records are application-generated. Transaction hashes
// are separate blockchain evidence on the private fork.`,
};
export type ExampleTab = keyof typeof EXAMPLES;
