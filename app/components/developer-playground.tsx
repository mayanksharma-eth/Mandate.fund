"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { EXAMPLES, type ExampleTab } from "../lib/examples";
import { Icon } from "./ui";
import { track } from "./analytics";
import { DocsLink, SandboxLink } from "./navigation";

const TABS = Object.keys(EXAMPLES) as ExampleTab[];
function Highlight({ code }: { code: string }) {
  const tokens = code.split(
    /(\/\/[^\n]*|#[^\n]*|"[^"\n]*"|\b(?:const|false|true|null|POST)\b|\b\d+\b)/g,
  );
  return (
    <>
      {tokens.map((token, i) => (
        <span
          key={i}
          className={
            /^(\/\/|#)/.test(token)
              ? "syntax-comment"
              : token.startsWith('"')
                ? "syntax-string"
                : /^(const|false|true|null|POST)$/.test(token)
                  ? "syntax-keyword"
                  : /^\d+$/.test(token)
                    ? "syntax-number"
                    : undefined
          }
        >
          {token}
        </span>
      ))}
    </>
  );
}
export function DeveloperPlayground() {
  const [tab, setTab] = useState<ExampleTab>("TypeScript");
  const [copyState, setCopyState] = useState("");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    [],
  );
  const onTabKey = (e: KeyboardEvent, index: number) => {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % TABS.length;
    else if (e.key === "ArrowLeft")
      next = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    else return;
    e.preventDefault();
    setTab(TABS[next]);
    tabRefs.current[next]?.focus();
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EXAMPLES[tab]);
      setCopyState("Copied");
      track("developer_example_copied");
      track("sdk_example_copied");
    } catch {
      setCopyState("Select code to copy manually");
    }
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyState(""), 3000);
  };
  return (
    <div className="developer-playground">
      <div className="code-toolbar">
        <div
          className="code-tabs"
          role="tablist"
          aria-label="Developer examples"
        >
          {TABS.map((item, i) => (
            <button
              type="button"
              key={item}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`code-tab-${i}`}
              aria-selected={tab === item}
              aria-controls="code-panel"
              tabIndex={tab === item ? 0 : -1}
              onKeyDown={(e) => onTabKey(e, i)}
              onClick={() => {
                setTab(item);
                setCopyState("");
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="copy-button"
          onClick={copy}
          aria-label={`Copy ${tab} example`}
        >
          <Icon name={copyState === "Copied" ? "check" : "copy"} size={14} />
          <span>{copyState === "Copied" ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <div className="code-layout">
        <div
          className="code-main"
          role="tabpanel"
          id="code-panel"
          aria-labelledby={`code-tab-${TABS.indexOf(tab)}`}
          tabIndex={0}
        >
          <div className="code-filename">
            <span>
              {tab === "TypeScript"
                ? "agent-policy.ts"
                : tab === "REST API"
                  ? "request.http"
                  : tab === "Policy JSON"
                    ? "policy.json"
                    : "receipt.ts"}
            </span>
            <span>FORK SANDBOX API</span>
          </div>
          <pre>
            <code>
              <Highlight code={EXAMPLES[tab]} />
            </code>
          </pre>
        </div>
        <aside className="code-response" aria-label="Sample rejection response">
          <div className="response-heading">
            <span className="status-dot red-dot" /> SAMPLE RESPONSE
          </div>
          <span className="badge badge-red">Policy violation</span>
          <pre tabIndex={0} aria-label="Example backend preflight response">
            <code>
              <Highlight
                code={JSON.stringify(
                  {
                    allowed: false,
                    stage: "preflight",
                    reasons: ["amountIn 2 WBNB exceeds the per-trade cap of 1 WBNB"],
                    marketQuoteChecked: false,
                    walletAuthorizationRequired: true,
                  },
                  null,
                  2,
                )}
              />
            </code>
          </pre>
          <div className="response-footnote">
            <Icon name="shield" size={17} />
            <p>
              Reject the action.
              <br />
              Keep the boundary.
            </p>
          </div>
        </aside>
      </div>
      <div className="developer-footer">
        <p>Live fork sandbox API · published TypeScript SDK · scoped developer credentials required.</p>
        <div>
          <DocsLink className="text-link">
            Explore documentation <Icon name="arrow" size={14} />
          </DocsLink>
          <DocsLink href="/docs/api" className="text-link">
            View API reference <Icon name="arrow" size={14} />
          </DocsLink>
          <SandboxLink className="text-link">
            Run sandbox <Icon name="external" size={14} />
          </SandboxLink>
        </div>
      </div>
      <p
        className={
          copyState && copyState !== "Copied" ? "copy-status" : "sr-only"
        }
        role="status"
      >
        {copyState}
      </p>
    </div>
  );
}
