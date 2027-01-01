"use client";

import { useRef, useState } from "react";
import { track } from "./analytics";
import { Icon } from "./ui";

export function PolicyPlayground() {
  const [cap, setCap] = useState("1");
  const [wrapCap, setWrapCap] = useState("0.1");
  const [slippage, setSlippage] = useState(30);
  const [amount, setAmount] = useState("2");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const started = useRef(false);
  const begin = () => {
    if (!started.current) { track("policy_playground_started"); started.current = true; }
  };
  const valid = /^[0-9]{1,18}(\.[0-9]{1,18})?$/.test(wrapCap) && /^[0-9]{1,18}(\.[0-9]{1,18})?$/.test(cap) && /^[0-9]{1,18}(\.[0-9]{1,18})?$/.test(amount)
    && Number.isInteger(slippage) && slippage >= 0 && slippage <= 10000;
  const units = (value: string) => { const [whole, fraction = ""] = value.split("."); return BigInt(whole + fraction.padEnd(18, "0")); };
  const rejected = valid && units(amount) > units(cap);
  const open = async () => {
    begin(); setError("");
    if (!valid) { setError("Enter decimal token amounts and a slippage limit from 0 to 10000 basis points."); return; }
    setPending(true);
    try {
      const response = await fetch("/api/sandbox/sessions", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ policy: { maxSlippageBps: slippage, perTradeCap: { WBNB: cap, BNB: wrapCap } } }),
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
          <p className="preset-description">Set a WBNB trade cap and slippage limit. The sandbox stores your configuration in an isolated, policy-locked session.</p>
          <div className="field-grid">
            <label className="field"><span>Maximum trade amount · WBNB</span><input aria-label="Maximum trade amount" inputMode="decimal" value={cap} onChange={event => { begin(); setCap(event.target.value); }} /></label>
            <label className="field"><span>Maximum wrap amount · BNB</span><input aria-label="Maximum wrap amount" inputMode="decimal" value={wrapCap} onChange={event => { begin(); setWrapCap(event.target.value); }} /></label>
            <label className="field"><span>Maximum slippage · basis points</span><input aria-label="Maximum slippage" type="number" min="0" max="10000" step="1" value={Number.isNaN(slippage) ? "" : slippage} onChange={event => { begin(); setSlippage(event.target.valueAsNumber); }} /></label>
          </div>
          <p className="fine-print">30 basis points = 0.3%. Caps apply to the sold token; an unconfigured token cannot be sold. The backend controls supported output tokens and routing. Daily and USD limits are unavailable.</p>
        </div>
        <div className="request-editor">
          <div className="panel-title"><span><Icon name="agent" /> Agent request preview</span><span className="micro-label">LOCAL PREVIEW</span></div>
          <label className="field"><span>Sell WBNB for USDT</span><input aria-label="Request amount" inputMode="decimal" value={amount} onChange={event => { begin(); setAmount(event.target.value); }} /></label>
          <div className={`playground-decision decision-${rejected ? "rejected" : "approved"}`} aria-live="polite"><strong>{!valid ? "Check your inputs" : rejected ? "Preview: request exceeds the cap" : "Preview: request is within the cap"}</strong><p>The backend makes the actual decision after import. It first tests an over-limit request so you can inspect a rejection, then lets you edit the request.</p></div>
          <p className="fine-print">Policy preflight grants no spending authority. Continue into simulation and execution on the fork using your session and your external wallet’s explicit signature.</p>
        </div>
      </div>
      <div className="playground-footer"><p><Icon name="code" size={15} /> Your validated configuration stays in your session.</p><button type="button" className="button button-primary button-small" disabled={pending || !valid} onClick={open}>{pending ? "Creating your sandbox session…" : "Test this policy in the sandbox"}<Icon name="external" size={14} /></button></div>
      <p className="playground-note" role="status">{error || "A single-use link expires after five minutes. Your policy-locked sandbox session lasts one hour. Create a disposable browser wallet or connect an external wallet in the sandbox, then request test funds."}</p>
    </div>
  );
}
