export const EXAMPLES = {
  TypeScript: `// Proposed API · developer preview\n// No published SDK is installed or required.\nconst policy = {\n  maxTradeUSD: 1000,\n  dailyLimitUSD: 5000,\n  maxSlippageBps: 30,\n  allowedTokens: ["WBNB", "USDT"],\n  allowedProtocols: ["PancakeSwap"],\n  allowTransfers: false\n};\n\n// Illustrative interface, not a callable SDK.\nconst request = { amountUSD: 2500 };\n// Proposed: mandate.evaluate({ policy, request });`,
  "REST API": `# Proposed contract · not a live endpoint\nPOST /v1/executions/evaluate\nContent-Type: application/json\n\n{\n  "policy": {\n    "maxTradeUSD": 1000,\n    "dailyLimitUSD": 5000,\n    "maxSlippageBps": 30,\n    "allowTransfers": false\n  },\n  "request": { "amountUSD": 2500 }\n}\n\n# No request is sent from this example.`,
  "Policy JSON": JSON.stringify(
    {
      version: "preview",
      maxTradeUSD: 1000,
      dailyLimitUSD: 5000,
      maxSlippageBps: 30,
      allowedTokens: ["WBNB", "USDT"],
      allowedProtocols: ["PancakeSwap"],
      allowTransfers: false,
    },
    null,
    2,
  ),
  "Execution receipt": JSON.stringify(
    {
      example: true,
      status: "rejected",
      reason: "TRADE_LIMIT_EXCEEDED",
      requested: 2500,
      authorized: 1000,
      currency: "USD",
      transactionHash: null,
      fundsMoved: false,
    },
    null,
    2,
  ),
};
export type ExampleTab = keyof typeof EXAMPLES;
