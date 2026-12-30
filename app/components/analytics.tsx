"use client";

import { useEffect } from "react";

export type AnalyticsEvent =
  | "landing_page_view"
  | "hero_sandbox_click"
  | "policy_playground_started"
  | "policy_playground_completed"
  | "demo_opened"
  | "documentation_opened"
  | "developer_example_copied"
  | "early_access_submitted"
  | "sandbox_session_created"
  | "sdk_example_copied";

/** Name-only events. Optional aggregate backend counters respect DNT/GPC. */
export function track(name: AnalyticsEvent) {
  if (
    typeof window === "undefined" ||
    navigator.doNotTrack === "1" ||
    (navigator as Navigator & { globalPrivacyControl?: boolean })
      .globalPrivacyControl
  )
    return;
  window.dispatchEvent(
    new CustomEvent("mandate:analytics", { detail: { name } }),
  );
  if (process.env.NEXT_PUBLIC_MANDATE_ANALYTICS_ENABLED === "true") {
    const event = name === "early_access_submitted" ? "api_access_requested" : name;
    if (["landing_page_view", "policy_playground_started", "sdk_example_copied", "api_access_requested"].includes(event))
      void fetch("/api/analytics", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ event }), keepalive: true }).catch(() => {});
  }
}

export function Analytics() {
  useEffect(() => {
    track("landing_page_view");
  }, []);
  return null;
}
