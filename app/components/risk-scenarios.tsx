"use client";

import { useState } from "react";
import { Icon } from "./ui";

const SCENARIOS = [
  {
    title: "Oversized trade",
    request: "Swap 5 WBNB for USDT",
    policy: "Maximum trade: 2 WBNB",
    reason: "The agent requested 3 WBNB more than you authorized.",
    code: "TRADE_LIMIT_EXCEEDED",
  },
  {
    title: "Unapproved protocol",
    request: "Swap 1 WBNB through an unknown DEX",
    policy: "Allowed protocols: PancakeSwap, Uniswap",
    reason: "A venue outside your allowlist cannot pass this policy.",
    code: "PROTOCOL_NOT_ALLOWED",
  },
  {
    title: "External transfer",
    request: "Send 1 WBNB to an external address",
    policy: "External transfers: disabled",
    reason: "Trading permission does not include sending funds elsewhere.",
    code: "TRANSFERS_DISABLED",
  },
  {
    title: "Excessive slippage",
    request: "Swap 1 WBNB with 2% slippage",
    policy: "Maximum slippage: 0.3%",
    reason: "The proposed slippage tolerance exceeds your configured cap.",
    code: "SLIPPAGE_EXCEEDED",
  },
  {
    title: "Daily allocation",
    request: "Swap 2 WBNB after spending 9 WBNB today",
    policy: "Daily spending limit: 10 WBNB",
    reason: "This trade would take the agent’s daily spend to 11 WBNB.",
    code: "DAILY_LIMIT_EXCEEDED",
  },
];
export function RiskScenarios() {
  const [selected, setSelected] = useState(0);
  const scenario = SCENARIOS[selected];
  return (
    <div className="risk-explorer">
      <div
        className="scenario-list"
        role="group"
        aria-label="Choose a policy risk"
      >
        {SCENARIOS.map((item, i) => (
          <button
            type="button"
            key={item.title}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <span className="mono">0{i + 1}</span>
            {item.title}
            <Icon name="arrow" size={16} />
          </button>
        ))}
      </div>
      <div className="scenario-detail" aria-live="polite" aria-atomic="true">
        <span className="micro-label">
          ILLUSTRATIVE PROTECTION / 0{selected + 1}
        </span>
        <dl>
          <div>
            <dt>Agent request</dt>
            <dd>{scenario.request}</dd>
          </div>
          <div>
            <dt>User-defined policy</dt>
            <dd>{scenario.policy}</dd>
          </div>
        </dl>
        <div className="scenario-decision">
          <span className="badge badge-red">
            <Icon name="close" size={12} /> Blocked by example policy
          </span>
          <p>{scenario.reason}</p>
          <code>{scenario.code}</code>
        </div>
        <p className="fine-print">
          Implemented in this local playground. Production enforcement for these
          controls is not verified by this repository.
        </p>
      </div>
    </div>
  );
}
