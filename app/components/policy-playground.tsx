"use client";

import { useRef, useState } from "react";
import {
  evaluatePolicy,
  INITIAL_REQUEST,
  PRESETS,
  PROTOCOLS,
  TOKENS,
  type AgentRequest,
  type Policy,
} from "../lib/policy";
import { track } from "./analytics";
import { Icon } from "./ui";
import { SandboxLink } from "./navigation";

function NumberField({
  label,
  value,
  onChange,
  unit,
  max,
  min = 0,
  step = 0.1,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit?: string;
  max?: number;
  min?: number;
  step?: number;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <span className="number-input">
        <input
          type="number"
          aria-label={label}
          aria-description={unit ? `Values in ${unit}` : undefined}
          min={min}
          max={max}
          step={step}
          value={Number.isNaN(value) ? "" : value}
          onChange={(e) =>
            onChange(
              e.currentTarget.value === ""
                ? NaN
                : e.currentTarget.valueAsNumber,
            )
          }
        />
        {unit && <span>{unit}</span>}
      </span>
    </label>
  );
}

export function PolicyPlayground() {
  const [preset, setPreset] = useState("trading");
  const [policy, setPolicy] = useState<Policy>(PRESETS.trading.policy);
  const [request, setRequest] = useState<AgentRequest>(INITIAL_REQUEST);
  const started = useRef(false);
  const completed = useRef(false);
  const decision = evaluatePolicy(policy, request);
  const begin = () => {
    if (!started.current) {
      track("policy_playground_started");
      started.current = true;
    }
  };
  const updatePolicy = <K extends keyof Policy>(key: K, value: Policy[K]) => {
    begin();
    setPolicy((p) => ({ ...p, [key]: value }));
  };
  const updateRequest = <K extends keyof AgentRequest>(
    key: K,
    value: AgentRequest[K],
  ) => {
    begin();
    setRequest((r) => ({ ...r, [key]: value }));
  };
  const toggle = (key: "allowedTokens" | "allowedProtocols", value: string) =>
    updatePolicy(
      key,
      policy[key].includes(value)
        ? policy[key].filter((v) => v !== value)
        : [...policy[key], value],
    );
  return (
    <div className="playground">
      <div className="playground-toolbar">
        <div className="preset-tabs" role="group" aria-label="Policy presets">
          {Object.entries(PRESETS).map(([key, value]) => (
            <button
              type="button"
              key={key}
              aria-pressed={key === preset}
              onClick={() => {
                begin();
                setPreset(key);
                setPolicy(structuredClone(value.policy));
              }}
            >
              {value.label}
            </button>
          ))}
        </div>
        <span className="badge badge-neutral">
          <span className="status-dot" /> Local playground
        </span>
      </div>
      <div className="playground-columns">
        <div className="policy-editor">
          <div className="panel-title">
            <span>
              <Icon name="shield" /> Your policy
            </span>
            <span className="micro-label">EDITABLE</span>
          </div>
          <p className="preset-description">{PRESETS[preset].description}</p>
          <div className="field-grid">
            <NumberField
              label="Maximum trade amount"
              value={policy.maxTrade}
              unit="WBNB"
              onChange={(n) => updatePolicy("maxTrade", n)}
            />
            <NumberField
              label="Daily spending limit"
              value={policy.dailyLimit}
              unit="WBNB"
              onChange={(n) => updatePolicy("dailyLimit", n)}
            />
            <NumberField
              label="Maximum slippage"
              value={policy.maxSlippage}
              unit="%"
              max={100}
              step={0.05}
              onChange={(n) => updatePolicy("maxSlippage", n)}
            />
            <NumberField
              label="Manual approval above"
              value={policy.approvalThreshold}
              unit="WBNB"
              onChange={(n) => updatePolicy("approvalThreshold", n)}
            />
          </div>
          <fieldset className="choice-field">
            <legend>Allowed tokens</legend>
            <div>
              {TOKENS.map((token) => (
                <button
                  type="button"
                  aria-pressed={policy.allowedTokens.includes(token)}
                  onClick={() => toggle("allowedTokens", token)}
                  key={token}
                >
                  <span>
                    {policy.allowedTokens.includes(token) ? (
                      <Icon name="check" size={12} />
                    ) : (
                      "+"
                    )}
                  </span>
                  {token}
                </button>
              ))}
            </div>
            {policy.allowedTokens.length === 0 && (
              <p className="inline-warning">
                No tokens selected. All token requests will be rejected.
              </p>
            )}
          </fieldset>
          <fieldset className="choice-field">
            <legend>Allowed protocols</legend>
            <div>
              {PROTOCOLS.map((protocol) => (
                <button
                  type="button"
                  aria-pressed={policy.allowedProtocols.includes(protocol)}
                  onClick={() => toggle("allowedProtocols", protocol)}
                  key={protocol}
                >
                  <span>
                    {policy.allowedProtocols.includes(protocol) ? (
                      <Icon name="check" size={12} />
                    ) : (
                      "+"
                    )}
                  </span>
                  {protocol}
                </button>
              ))}
            </div>
            {policy.allowedProtocols.length === 0 && (
              <p className="inline-warning">
                No protocols selected. All swaps will be rejected.
              </p>
            )}
          </fieldset>
          <div className="field-grid policy-bottom-fields">
            <label className="field">
              <span>Permission expiration</span>
              <select
                aria-label="Permission expiration"
                value={policy.expiration}
                onChange={(e) =>
                  updatePolicy(
                    "expiration",
                    e.target.value as Policy["expiration"],
                  )
                }
              >
                <option value="1h">1 hour from authorization</option>
                <option value="24h">24 hours from authorization</option>
                <option value="7d">7 days from authorization</option>
                <option value="expired">Expired (test rejection)</option>
              </select>
            </label>
            <label className="transfer-toggle">
              <span>
                <strong>External transfers</strong>
                <small>
                  {policy.allowTransfers
                    ? "Allowed by this example"
                    : "Agent cannot send funds out"}
                </small>
              </span>
              <input
                type="checkbox"
                role="switch"
                checked={policy.allowTransfers}
                onChange={(e) =>
                  updatePolicy("allowTransfers", e.target.checked)
                }
              />
            </label>
          </div>
          <p className="fine-print">
            WBNB is the illustrative accounting unit. USDT and USDC are output
            choices; valuation and a real rolling daily ledger are not
            connected.
          </p>
        </div>
        <div className="request-editor">
          <div className="panel-title">
            <span>
              <Icon name="agent" /> Agent request
            </span>
            <span className="micro-label">EDITABLE</span>
          </div>
          <div className="field-grid">
            <label className="field">
              <span>Action</span>
              <select
                aria-label="Action"
                value={request.action}
                onChange={(e) =>
                  updateRequest(
                    "action",
                    e.target.value as AgentRequest["action"],
                  )
                }
              >
                <option value="swap">Swap tokens</option>
                <option value="transfer">External transfer</option>
              </select>
            </label>
            <NumberField
              label="Request amount"
              unit="WBNB"
              value={request.amount}
              min={0.01}
              step={0.1}
              onChange={(n) => updateRequest("amount", n)}
            />
            <label className="field">
              <span>From token</span>
              <select
                aria-label="From token"
                value={request.tokenIn}
                onChange={(e) => updateRequest("tokenIn", e.target.value)}
              >
                <option value="WBNB">WBNB</option>
              </select>
            </label>
            <label className="field">
              <span>
                To token {request.action === "transfer" && "(not used)"}
              </span>
              <select
                aria-label="To token"
                disabled={request.action === "transfer"}
                value={request.tokenOut}
                onChange={(e) => updateRequest("tokenOut", e.target.value)}
              >
                <option>USDT</option>
                <option>USDC</option>
              </select>
            </label>
            <label className="field">
              <span>Requested protocol</span>
              <select
                aria-label="Requested protocol"
                disabled={request.action === "transfer"}
                value={request.protocol}
                onChange={(e) => updateRequest("protocol", e.target.value)}
              >
                {[...PROTOCOLS, "Unknown DEX"].map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <NumberField
              label="Proposed slippage"
              unit="%"
              max={100}
              step={0.05}
              value={request.slippage}
              onChange={(n) => updateRequest("slippage", n)}
            />
            <NumberField
              label="Already spent today"
              unit="WBNB"
              value={request.spentToday}
              onChange={(n) => updateRequest("spentToday", n)}
            />
          </div>
          <div
            className={`playground-decision decision-${decision.status}`}
            aria-live="polite"
            aria-atomic="true"
          >
            <div>
              <Icon
                name={
                  decision.status === "approved"
                    ? "check"
                    : decision.status === "rejected"
                      ? "close"
                      : "clock"
                }
                size={17}
              />
              <strong>
                {decision.status === "approved"
                  ? "Request allowed"
                  : decision.status === "rejected"
                    ? "Request rejected"
                    : "Manual approval required"}
              </strong>
              <span className="micro-label">EXAMPLE</span>
            </div>
            <p>{decision.explanation}</p>
          </div>
          <details className="check-details">
            <summary>
              Inspect {decision.checks.length} policy checks{" "}
              <Icon name="code" size={14} />
            </summary>
            <ul>
              {decision.checks.map((check) => (
                <li
                  key={check.id}
                  className={check.passed ? "check-pass" : "check-fail"}
                >
                  <Icon name={check.passed ? "check" : "close"} size={13} />
                  {check.label}
                  <span>{check.passed ? "Pass" : "Fail"}</span>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
      <div className="playground-footer">
        <p>
          <Icon name="code" size={15} /> Illustrative evaluation. No wallet
          connection. No configuration sent.
        </p>
        <SandboxLink
          className="button button-primary button-small"
          onClick={() => {
            if (started.current && !completed.current) {
              track("policy_playground_completed");
              completed.current = true;
            }
          }}
        >
          Test this policy in the sandbox <Icon name="external" size={14} />
        </SandboxLink>
      </div>
      <p className="playground-note">
        Sandbox opens separately. Re-enter your settings there; configuration
        import is not available.
      </p>
    </div>
  );
}
