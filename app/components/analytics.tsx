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
  | "early_access_submitted";

/** No provider is configured. Emit name-only browser events; send nothing over the network. */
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
}

export function Analytics() {
  useEffect(() => {
    track("landing_page_view");
  }, []);
  return null;
}
