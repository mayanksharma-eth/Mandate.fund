export type Policy = {
  maxTrade: number;
  dailyLimit: number;
  maxSlippage: number;
  allowedTokens: string[];
  allowedProtocols: string[];
  expiration: "1h" | "24h" | "7d" | "expired";
  allowTransfers: boolean;
  approvalThreshold: number;
};

export type AgentRequest = {
  amount: number;
  spentToday: number;
  slippage: number;
  tokenIn: string;
  tokenOut: string;
  protocol: string;
  action: "swap" | "transfer";
};

export type Check = {
  id: string;
  label: string;
  passed: boolean;
  explanation: string;
};
export type Decision = {
  status: "approved" | "rejected" | "approval_required";
  checks: Check[];
  explanation: string;
};
export const TOKENS = ["WBNB", "USDT", "USDC"];
export const PROTOCOLS = ["PancakeSwap", "Uniswap"];
export const PRESETS: Record<
  string,
  { label: string; description: string; policy: Policy }
> = {
  trading: {
    label: "Trading agent",
    description: "Small, frequent swaps. Two venues. No external transfers.",
    policy: {
      maxTrade: 2,
      dailyLimit: 10,
      maxSlippage: 0.3,
      allowedTokens: ["WBNB", "USDT"],
      allowedProtocols: ["PancakeSwap", "Uniswap"],
      expiration: "24h",
      allowTransfers: false,
      approvalThreshold: 2,
    },
  },
  treasury: {
    label: "Treasury agent",
    description:
      "Tighter slippage. Larger allocation. Human review above 0.5 WBNB.",
    policy: {
      maxTrade: 5,
      dailyLimit: 20,
      maxSlippage: 0.1,
      allowedTokens: ["WBNB", "USDT", "USDC"],
      allowedProtocols: ["PancakeSwap"],
      expiration: "7d",
      allowTransfers: false,
      approvalThreshold: 0.5,
    },
  },
  portfolio: {
    label: "Portfolio rebalancing",
    description:
      "Three instruments. A smaller daily allocation. One execution venue.",
    policy: {
      maxTrade: 1,
      dailyLimit: 4,
      maxSlippage: 0.2,
      allowedTokens: ["WBNB", "USDT", "USDC"],
      allowedProtocols: ["Uniswap"],
      expiration: "1h",
      allowTransfers: false,
      approvalThreshold: 1,
    },
  },
};
export const INITIAL_REQUEST: AgentRequest = {
  amount: 1,
  spentToday: 0,
  slippage: 0.1,
  tokenIn: "WBNB",
  tokenOut: "USDT",
  protocol: "PancakeSwap",
  action: "swap",
};

// Compare decimal input amounts without binary floating-point addition errors.
function withinDailyLimit(
  amount: number,
  spent: number,
  limit: number,
): boolean {
  if (![amount, spent, limit].every(Number.isFinite)) return false;
  const parts = [amount, spent, limit].map((value) => {
    const [mantissa, exponent = "0"] = value.toString().split("e");
    const [whole, fraction = ""] = mantissa.split(".");
    return {
      coefficient: BigInt(whole + fraction),
      scale: fraction.length - Number(exponent),
    };
  });
  const scale = Math.max(...parts.map((part) => part.scale));
  const [request, total, maximum] = parts.map(
    (part) => part.coefficient * BigInt(10) ** BigInt(scale - part.scale),
  );
  return request + total <= maximum;
}

// Illustrative client-side evaluation only. This does not authorize a transaction.
export function evaluatePolicy(
  policy: Policy,
  request: AgentRequest,
): Decision {
  const numbers = [
    policy.maxTrade,
    policy.dailyLimit,
    policy.maxSlippage,
    policy.approvalThreshold,
    request.amount,
    request.spentToday,
    request.slippage,
  ];
  const valid =
    numbers.every((n) => Number.isFinite(n) && n >= 0) &&
    request.amount > 0 &&
    policy.maxSlippage <= 100 &&
    request.slippage <= 100;
  const checks: Check[] = [
    {
      id: "input",
      label: "Valid inputs",
      passed: valid,
      explanation:
        "Enter finite, non-negative values and an amount greater than zero. Slippage cannot exceed 100%.",
    },
    {
      id: "expiry",
      label: "Permission active",
      passed: ["1h", "24h", "7d"].includes(policy.expiration),
      explanation: "This permission has expired. Renew it before execution.",
    },
    {
      id: "trade",
      label: "Trade limit",
      passed: request.amount <= policy.maxTrade,
      explanation: `Requested ${request.amount} WBNB exceeds the ${policy.maxTrade} WBNB per-transaction limit.`,
    },
    {
      id: "daily",
      label: "Daily allocation",
      passed: withinDailyLimit(
        request.amount,
        request.spentToday,
        policy.dailyLimit,
      ),
      explanation: `This request plus ${request.spentToday} WBNB already spent exceeds the ${policy.dailyLimit} WBNB daily allocation.`,
    },
    {
      id: "slippage",
      label: "Slippage cap",
      passed:
        request.action === "transfer" || request.slippage <= policy.maxSlippage,
      explanation: `Proposed ${request.slippage}% slippage exceeds the ${policy.maxSlippage}% cap.`,
    },
    {
      id: "tokens",
      label: "Token allowlist",
      passed:
        policy.allowedTokens.includes(request.tokenIn) &&
        (request.action === "transfer" ||
          policy.allowedTokens.includes(request.tokenOut)),
      explanation: "The request includes a token outside your allowlist.",
    },
    {
      id: "protocol",
      label: "Protocol allowlist",
      passed:
        request.action === "transfer" ||
        policy.allowedProtocols.includes(request.protocol),
      explanation: `${request.protocol} is not an authorized execution venue.`,
    },
    {
      id: "transfer",
      label: "Transfer permission",
      passed: request.action !== "transfer" || policy.allowTransfers,
      explanation: "External transfers are disabled by this policy.",
    },
  ];
  const failed = checks.find((check) => !check.passed);
  if (failed)
    return { status: "rejected", checks, explanation: failed.explanation };
  if (request.amount > policy.approvalThreshold)
    return {
      status: "approval_required",
      checks,
      explanation: `This request exceeds the ${policy.approvalThreshold} WBNB manual approval threshold. A human must approve it before execution.`,
    };
  return {
    status: "approved",
    checks,
    explanation:
      "The sample request is within every configured limit. A real execution still requires authorization and simulation.",
  };
}
