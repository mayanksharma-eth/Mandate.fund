"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./ui";
import { track } from "./analytics";

export function EarlyAccess() {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState("loading");
    setMessage("");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          email: data.get("email"),
          building: data.get("building"),
          useCase: data.get("useCase"),
        }),
      });
      if (!response.ok)
        throw new Error(
          response.status === 503
            ? "Email confirmations are currently unavailable. Please try again later."
            : response.status === 400
              ? "Check your email and keep your project description under 500 characters."
              : "We couldn’t send your confirmation. Please try again.",
        );
      setState("success");
      track("early_access_submitted");
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error && error.name === "AbortError"
          ? "The request timed out. Please try again."
          : error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      );
    } finally {
      clearTimeout(timeout);
    }
  }
  return (
    <div className="access-card" id="early-access">
      <span className="micro-label">BUILD WITH MANDATE</span>
      <h3>Tell us what’s next.</h3>
      <p>
        Get an email confirmation of your interest. Production access is not
        automatic.
      </p>
      {state === "success" ? (
        <div className="form-success" role="status">
          <Icon name="check" size={24} />
          <h4>Check your inbox.</h4>
          <p>
            Your request summary is in your confirmation email. This form sends
            a confirmation; founder follow-up and access are not guaranteed.
          </p>
          <button
            type="button"
            className="text-button"
            onClick={() => setState("idle")}
          >
            Submit another request <Icon name="arrow" size={14} />
          </button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <label className="field">
            <span>
              Work email <span className="required-mark">*</span>
            </span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              maxLength={254}
              required
              disabled={state === "loading"}
            />
          </label>
          <label className="field">
            <span>
              What are you building? <span className="optional">Optional</span>
            </span>
            <textarea
              name="building"
              rows={2}
              maxLength={500}
              placeholder="An agent, a treasury workflow, something new…"
              disabled={state === "loading"}
            />
          </label>
          <label className="field">
            <span>
              Expected use case <span className="optional">Optional</span>
            </span>
            <select
              aria-label="Expected use case (optional)"
              name="useCase"
              defaultValue=""
              disabled={state === "loading"}
            >
              <option value="">Choose a use case</option>
              <option value="trading">Autonomous trading</option>
              <option value="treasury">Treasury management</option>
              <option value="portfolio">Portfolio management</option>
              <option value="infrastructure">Agent infrastructure</option>
              <option value="exploring">Just exploring</option>
            </select>
          </label>
          {state === "error" && (
            <p className="form-error" role="alert">
              {message}
            </p>
          )}
          <button
            className="button button-primary"
            type="submit"
            disabled={state === "loading"}
          >
            {state === "loading"
              ? "Sending confirmation…"
              : "Request early access"}
            <Icon name={state === "loading" ? "clock" : "arrow"} size={16} />
          </button>
          <p className="fine-print">
            No wallet details or financial instructions. Your email and optional
            project summary are sent via Resend.{" "}
            <a href="/privacy">Privacy details</a>.
          </p>
        </form>
      )}
    </div>
  );
}
