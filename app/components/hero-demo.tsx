"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./ui";

const STEPS = [
  "Request received",
  "Policy validated",
  "Route selected",
  "Transaction simulated",
  "Authorization checked",
  "Settlement completed",
  "Receipt generated",
];

export function HeroDemo() {
  const resultRef = useRef<HTMLDivElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [stage, setStage] = useState(7);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage(7);
      return;
    }
    setStage(0);
    const timer = window.setInterval(
      () =>
        setStage((n) => {
          if (n >= 6) {
            window.clearInterval(timer);
            return 7;
          }
          return n + 1;
        }),
      260,
    );
    return () => window.clearInterval(timer);
  }, [run]);
  const completed = stage === 7;
  useEffect(() => {
    if (
      !completed ||
      !run ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    // Damped spring response, sampled into keyframes; no perpetual animation loop.
    const frames = Array.from({ length: 25 }, (_, index) => {
      const time = index / 24;
      const displacement = Math.exp(-7 * time) * Math.cos(11 * time);
      return {
        transform: `translateY(${displacement * 6}px)`,
        opacity: Math.min(1, 0.65 + time * 2),
      };
    });
    const animation = resultRef.current?.animate(frames, {
      duration: 480,
      easing: "linear",
    });
    return () => animation?.cancel();
  }, [completed, run]);
  return (
    <div
      className="hero-demo"
      aria-label="Interactive example of a policy-controlled transaction"
    >
      <div className="demo-topbar">
        <span>
          <span className="status-dot" /> EXECUTION WORKSPACE
        </span>
        <span className="demo-example">Interactive example</span>
      </div>
      <div className="demo-workspace">
        <div className="request-heading">
          <span className="icon-square">
            <Icon name="agent" size={18} />
          </span>
          <div>
            <span className="micro-label">AI AGENT REQUEST</span>
            <span className="agent-name">
              trading-agent<span className="text-muted">.01</span>
            </span>
          </div>
          <span className="request-label">SWAP</span>
        </div>
        <div className="swap-request">
          <span className="token-mark">B</span>
          <strong>
            {allowed ? "1" : "5"} <span>WBNB</span>
          </strong>
          <Icon name="arrow" size={21} />
          <span className="token-mark usdt">₮</span>
          <strong>USDT</strong>
        </div>
        <div className={`request-connector ${!completed ? "is-running" : ""}`}>
          <span />
          <span className="connector-label">PROPOSED INTENT</span>
          <span />
        </div>
        <div className="policy-engine">
          <div className="engine-heading">
            <span>
              <Icon name="shield" size={18} /> Mandate policy engine
            </span>
            <span className="micro-label">YOUR RULES</span>
          </div>
          <div className="policy-rows">
            <div className={!allowed && completed ? "violated" : ""}>
              <span>Maximum trade</span>
              <strong>
                2 WBNB{" "}
                {!allowed && completed && <Icon name="close" size={14} />}
                {allowed && <Icon name="check" size={14} />}
              </strong>
            </div>
            <div>
              <span>Maximum slippage</span>
              <strong>0.3%</strong>
            </div>
            <div>
              <span>Allowed protocols</span>
              <strong>PancakeSwap, Uniswap</strong>
            </div>
            <div>
              <span>External transfers</span>
              <strong>
                Disabled <Icon name="lock" size={12} />
              </strong>
            </div>
          </div>
        </div>
        {allowed && (
          <ol
            className="execution-progress"
            aria-label="Illustrative execution steps"
          >
            {STEPS.map((step, i) => (
              <li
                key={step}
                className={
                  i < stage || completed
                    ? "complete"
                    : i === stage
                      ? "current"
                      : ""
                }
              >
                <span>
                  {i < stage || completed ? (
                    <Icon name="check" size={11} />
                  ) : (
                    String(i + 1).padStart(2, "0")
                  )}
                </span>
                {step}
              </li>
            ))}
          </ol>
        )}
        <div
          ref={resultRef}
          className={`demo-result ${allowed ? "result-approved" : "result-rejected"} ${completed ? "" : "result-running"}`}
          aria-live="polite"
          aria-atomic="true"
        >
          <span className="result-icon">
            <Icon
              name={completed ? (allowed ? "check" : "close") : "clock"}
              size={18}
            />
          </span>
          <div>
            <strong>
              {completed
                ? allowed
                  ? "Transaction allowed."
                  : "Transaction blocked."
                : "Checking execution…"}
            </strong>
            <p>
              {completed
                ? allowed
                  ? "Within your policy. Example receipt generated."
                  : "Requested amount exceeds your 2 WBNB limit."
                : "Checking the request against your permissions."}
            </p>
            <span>
              {allowed
                ? "Illustrative settlement · no transaction broadcast"
                : "No funds moved."}
            </span>
          </div>
          {completed && (
            <span className="result-code">{allowed ? "PASS" : "BLOCK"}</span>
          )}
        </div>
      </div>
      <div className="demo-bottom">
        <span className="micro-label">YOUR AGENT. YOUR BOUNDARIES.</span>
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setStage(0);
            setAllowed(!allowed);
            setRun((n) => n + 1);
          }}
        >
          {allowed ? "Try a blocked transaction" : "Try an allowed transaction"}
          <Icon name="arrow" size={14} />
        </button>
      </div>
    </div>
  );
}
