"use client";

import { useRef, useState } from "react";
import { track } from "./analytics";
import { Icon } from "./ui";

export function PolicyPlayground() {
  const [cap, setCap] = useState("1");
  const [wrapCap, setWrapCap] = useState("0.1");
  const [slippage, setSlippage] = useState(30);
  const [amount, setAmount] = useState("2");
  const [dailyEnabled, setDailyEnabled] = useState(false);
  const [dailyCap, setDailyCap] = useState("2");
  const [dailyWrapCap, setDailyWrapCap] = useState("0.2");
  const [protocol, setProtocol] = useState("");
  const [outputs, setOutputs] = useState("");
  const [usdEnabled, setUsdEnabled] = useState(false);
  const [maxTradeUSD, setMaxTradeUSD] = useState("10");
  const [dailyLimitUSD, setDailyLimitUSD] = useState("20");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const started = useRef(false);
  const begin = () => {
    if (!started.current) { track("policy_playground_started"); started.current = true; }
  };
  const valid = /^[0-9]{1,18}(\.[0-9]{1,18})?$/.test(wrapCap) && /^[0-9]{1,18}(\.[0-9]{1,18})?$/.test(cap) && /^[0-9]{1,18}(\.[0-9]{1,18})?$/.test(amount)
    && (!dailyEnabled || (/^[0-9]{1,18}(\.[0-9]{1,18})?$/.test(dailyCap) && /^[0-9]{1,18}(\.[0-9]{1,18})?$/.test(dailyWrapCap)))
    && (!usdEnabled || (/^[0-9]{1,12}(\.[0-9]{1,6})?$/.test(maxTradeUSD) && /^[0-9]{1,12}(\.[0-9]{1,6})?$/.test(dailyLimitUSD)))
    && Number.isInteger(slippage) && slippage >= 0 && slippage <= 10000;
  const units = (value: string) => { const [whole, fraction = ""] = value.split("."); return BigInt(whole + fraction.padEnd(18, "0")); };
  const rejected = valid && (units(amount) > units(cap) || (dailyEnabled && units(amount) > units(dailyCap)));
  const open = async () => {
    begin(); setError("");
    if (!valid) { setError("Enter decimal token amounts and a slippage limit from 0 to 10000 basis points."); return; }
    setPending(true);
    try {
      const response = await fetch("/api/sandbox/sessions", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ policy: { maxSlippageBps: slippage, perTradeCap: { WBNB: cap, BNB: wrapCap } }, constraints: {
          dailyTokenCap: dailyEnabled ? { WBNB: dailyCap, BNB: dailyWrapCap } : {},
          allowedOutputTokens: outputs ? outputs.split(",") : null,
          allowedProtocols: protocol ? [protocol, "WBNB.deposit"] : null,
          maxTradeUSD: usdEnabled ? maxTradeUSD : null, dailyLimitUSD: usdEnabled ? dailyLimitUSD : null,
        } }),
        signal: AbortSignal.timeout(15000), redirect: "error", cache: "no-store",
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Sandbox session could not be created.");
      track("policy_playground_completed"); track("sandbox_session_created");
      window.location.assign(result.redirectUrl);
    } catch (failure) { setError(failure instanceof Error ? failure.message : "Sandbox is unavailable. Try again later."); }
    finally { setPending(false); }
  };
  return (
    <div className="playground">
      <div className="playground-toolbar"><span className="micro-label">TOKEN-UNIT POLICY</span><span className="badge badge-neutral"><span className="status-dot" /> Backend session import</span></div>
      <div className="playground-columns">
        <div className="policy-editor">
          <div className="panel-title"><span><Icon name="shield" /> Your policy</span><span className="micro-label">EDITABLE</span></div>
          <p className="preset-description">Set trade caps, daily budgets and permitted venues. The sandbox stores your configuration in an isolated, policy-locked session.</p>
          <div className="field-grid">
            <label className="field"><span>Maximum trade amount · WBNB</span><input aria-label="Maximum trade amount" inputMode="decimal" value={cap} onChange={event => { begin(); setCap(event.target.value); }} /></label>
            <label className="field"><span>Maximum wrap amount · BNB</span><input aria-label="Maximum wrap amount" inputMode="decimal" value={wrapCap} onChange={event => { begin(); setWrapCap(event.target.value); }} /></label>
            <label className="field"><span>Maximum slippage · basis points</span><input aria-label="Maximum slippage" type="number" min="0" max="10000" step="1" value={Number.isNaN(slippage) ? "" : slippage} onChange={event => { begin(); setSlippage(event.target.valueAsNumber); }} /></label>
          </div>
          <label className="budget-toggle"><input type="checkbox" checked={dailyEnabled} onChange={event => { begin(); setDailyEnabled(event.target.checked); }} /><span>Enable daily token budgets</span></label>
          {dailyEnabled && <div className="field-grid constraint-grid">
            <label className="field"><span>Daily input budget · WBNB</span><input aria-label="Daily WBNB budget" inputMode="decimal" value={dailyCap} onChange={event => { begin(); setDailyCap(event.target.value); }} /></label>
            <label className="field"><span>Daily wrap budget · BNB</span><input aria-label="Daily BNB budget" inputMode="decimal" value={dailyWrapCap} onChange={event => { begin(); setDailyWrapCap(event.target.value); }} /></label>
          </div>}
          <label className="budget-toggle"><input type="checkbox" checked={usdEnabled} onChange={event => { begin(); setUsdEnabled(event.target.checked); }} /><span>Enable USD input budgets</span></label>
          {usdEnabled && <div className="field-grid constraint-grid">
            <label className="field"><span>Maximum input value · USD</span><input aria-label="Maximum trade USD" inputMode="decimal" value={maxTradeUSD} onChange={event => { begin(); setMaxTradeUSD(event.target.value); }} /></label>
            <label className="field"><span>Daily input budget · USD</span><input aria-label="Daily USD budget" inputMode="decimal" value={dailyLimitUSD} onChange={event => { begin(); setDailyLimitUSD(event.target.value); }} /></label>
          </div>}
          <div className="field-grid constraint-grid">
            <label className="field"><span>Permitted output tokens</span><select aria-label="Permitted output tokens" value={outputs} onChange={event => { begin(); setOutputs(event.target.value); }}><option value="">All configured tokens</option><option value="WBNB,USDT">WBNB and USDT</option><option value="WBNB">WBNB only</option></select></label>
            <label className="field"><span>Permitted swap provider</span><select aria-label="Permitted swap provider" value={protocol} onChange={event => { begin(); setProtocol(event.target.value); }}><option value="">All configured providers</option>{["PancakeSwap V3", "PancakeSwap V2", "Uniswap V3", "Uniswap V2"].map(name => <option key={name} value={name}>{name}</option>)}</select></label>
          </div>
          <p className="fine-print">30 basis points = 0.3%. Daily budgets count maximum authorized inputs per UTC day; unresolved executions keep their reservations. USD budgets use fresh oracle reference values for inputs, excluding gas and fees. Missing prices block execution. Wrapping stays enabled when selecting a swap provider.</p>
        </div>
        <div className="request-editor">
          <div className="panel-title"><span><Icon name="agent" /> Agent request preview</span><span className="micro-label">LOCAL PREVIEW</span></div>
          <label className="field"><span>Sell WBNB for USDT</span><input aria-label="Request amount" inputMode="decimal" value={amount} onChange={event => { begin(); setAmount(event.target.value); }} /></label>
          <div className={`playground-decision decision-${rejected ? "rejected" : "approved"}`} aria-live="polite"><strong>{!valid ? "Check your inputs" : rejected ? "Preview: request exceeds a token budget" : "Preview: request is within token budgets"}</strong><p>The backend makes the actual decision after import. It first tests an over-limit request so you can inspect a rejection, then lets you edit the request.</p></div>
          <p className="fine-print">Policy preflight grants no spending authority. Continue into simulation and execution on the fork using your session and your external wallet’s explicit signature.</p>
        </div>
      </div>
      <div className="playground-footer"><p><Icon name="code" size={15} /> Your validated configuration stays in your session.</p><button type="button" className="button button-primary button-small" disabled={pending || !valid} onClick={open}>{pending ? "Creating your sandbox session…" : "Test this policy in the sandbox"}<Icon name="external" size={14} /></button></div>
      <p className="playground-note" role="status">{error || "A single-use link expires after five minutes. Your policy-locked sandbox session lasts one hour. Create a disposable browser wallet or connect an external wallet in the sandbox, then request test funds."}</p>
    </div>
  );
}
