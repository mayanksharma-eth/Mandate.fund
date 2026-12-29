import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./load-typescript.mjs";

const { evaluatePolicy, PRESETS, INITIAL_REQUEST } =
  loadTypeScript("app/lib/policy.ts");
const policy = PRESETS.trading.policy;
const evaluate = (changes = {}, policyChanges = {}) =>
  evaluatePolicy(
    { ...policy, ...policyChanges },
    { ...INITIAL_REQUEST, ...changes },
  );

test("an allowed request passes all policy checks", () => {
  const result = evaluate();
  assert.equal(result.status, "approved");
  assert.ok(result.checks.every((check) => check.passed));
});
test("rejects each policy violation with a readable reason", () => {
  const cases = [
    [{ amount: 5 }, {}, "trade"],
    [{ amount: 2, spentToday: 9 }, {}, "daily"],
    [{ slippage: 2 }, {}, "slippage"],
    [{ tokenOut: "USDC" }, {}, "tokens"],
    [{ protocol: "Unknown DEX" }, {}, "protocol"],
    [{ action: "transfer" }, {}, "transfer"],
    [{}, { expiration: "expired" }, "expiry"],
  ];
  for (const [request, changes, id] of cases) {
    const result = evaluate(request, changes);
    assert.equal(result.status, "rejected", id);
    assert.equal(result.checks.find((check) => !check.passed).id, id);
    assert.ok(result.explanation.length > 20);
  }
});
test("policy bounds are inclusive; human review is strictly above its threshold", () => {
  assert.equal(
    evaluate({ amount: 2, spentToday: 8, slippage: 0.3 }).status,
    "approved",
  );
  assert.equal(
    evaluate({ amount: 1 }, { approvalThreshold: 0.5 }).status,
    "approval_required",
  );
  assert.equal(
    evaluate({ amount: 0.5 }, { approvalThreshold: 0.5 }).status,
    "approved",
  );
});
test("hard violations take precedence over manual approval", () => {
  assert.equal(
    evaluate({ amount: 5 }, { approvalThreshold: 0.5 }).status,
    "rejected",
  );
});
test("invalid, empty and non-finite financial values fail closed", () => {
  for (const amount of [NaN, Infinity, -1, 0])
    assert.equal(evaluate({ amount }).status, "rejected");
  for (const maxTrade of [NaN, Infinity, -1])
    assert.equal(evaluate({}, { maxTrade }).status, "rejected");
  assert.equal(evaluate({ slippage: 101 }).status, "rejected");
  assert.equal(evaluate({}, { maxSlippage: 101 }).status, "rejected");
  assert.equal(evaluate({}, { allowedTokens: [] }).status, "rejected");
  assert.equal(evaluate({}, { allowedProtocols: [] }).status, "rejected");
});
test("transfers need permission and do not require swap-only checks", () => {
  assert.equal(
    evaluate(
      {
        action: "transfer",
        protocol: "Unknown DEX",
        tokenOut: "UNKNOWN",
        slippage: 10,
      },
      { allowTransfers: true },
    ).status,
    "approved",
  );
  assert.equal(
    evaluate(
      { action: "transfer", tokenIn: "UNKNOWN" },
      { allowTransfers: true },
    ).status,
    "rejected",
  );
});
test("presets demonstrate different decisions for the same sample", () => {
  assert.equal(
    evaluatePolicy(PRESETS.trading.policy, INITIAL_REQUEST).status,
    "approved",
  );
  assert.equal(
    evaluatePolicy(PRESETS.treasury.policy, INITIAL_REQUEST).status,
    "approval_required",
  );
  assert.equal(
    evaluatePolicy(PRESETS.portfolio.policy, INITIAL_REQUEST).status,
    "rejected",
  );
  assert.equal(
    evaluatePolicy(PRESETS.portfolio.policy, {
      ...INITIAL_REQUEST,
      protocol: "Uniswap",
    }).status,
    "approved",
  );
});

test("decimal daily boundaries do not reject a valid 0.1 + 0.2 allocation", () => {
  assert.equal(
    evaluate({ amount: 0.1, spentToday: 0.2 }, { dailyLimit: 0.3 }).status,
    "approved",
  );
  assert.equal(
    evaluate({ amount: 0.1000000001, spentToday: 0.2 }, { dailyLimit: 0.3 })
      .status,
    "rejected",
  );
  assert.equal(
    evaluate({ amount: 1e-8, spentToday: 2e-8 }, { dailyLimit: 3e-8 }).status,
    "approved",
  );
});
