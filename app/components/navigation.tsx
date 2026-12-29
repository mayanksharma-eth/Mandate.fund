"use client";

import { useEffect, useRef, useState } from "react";
import { Brand, Icon } from "./ui";
import { track } from "./analytics";
import { GITHUB_URL, SANDBOX_URL } from "../lib/links";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    document
      .getElementById("navigation-links")
      ?.querySelector<HTMLAnchorElement>("a")
      ?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);
  return (
    <header className="site-header">
      <nav className="navigation container" aria-label="Main navigation">
        <Brand />
        <div
          className={`nav-links ${open ? "is-open" : ""}`}
          id="navigation-links"
        >
          {[
            ["Product", "/#product"],
            ["Developers", "/#developers"],
            ["Use Cases", "/#use-cases"],
            ["Security", "/#security"],
            ["Docs", "/docs"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => {
                setOpen(false);
                if (label === "Docs") track("documentation_opened");
              }}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a
            className="github-link"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mandate on GitHub (opens in a new tab)"
          >
            <Icon name="github" size={19} />
          </a>
          <SandboxLink className="button button-primary button-small">
            Try sandbox <Icon name="external" size={15} />
          </SandboxLink>
          <button
            type="button"
            className="menu-toggle"
            ref={toggleRef}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="navigation-links"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </nav>
    </header>
  );
}

export function SandboxLink({
  children,
  className = "button button-primary",
  hero = false,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  hero?: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      className={className}
      href={SANDBOX_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        if (hero) track("hero_sandbox_click");
        track("demo_opened");
        onClick?.();
      }}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function DocsLink({
  children = (
    <>
      Read the docs <Icon name="arrow" size={16} />
    </>
  ),
  className = "button button-secondary",
  href = "/docs",
}: {
  children?: React.ReactNode;
  className?: string;
  href?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => track("documentation_opened")}
    >
      {children}
    </a>
  );
}
