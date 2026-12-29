import type { ReactNode } from "react";
import Link from "next/link";

export function Icon({
  name = "arrow",
  size = 18,
  className = "",
}: {
  name?: string;
  size?: number;
  className?: string;
}) {
  const paths: Record<string, ReactNode> = {
    arrow: (
      <>
        <path d="M4 12h16M14 6l6 6-6 6" />
      </>
    ),
    external: (
      <>
        <path d="M7 17 17 7M7 7h10v10" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    shield: (
      <>
        <path d="M12 3 4 6v5c0 5 8 10 8 10s8-5 8-10V6l-8-3Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    code: (
      <>
        <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" />
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="12" height="12" rx="2" />
        <path d="M16 8V4H4v12h4" />
      </>
    ),
    agent: (
      <>
        <rect x="4" y="6" width="16" height="14" rx="3" />
        <path d="M12 2v4M8 11h1m6 0h1M8 16h8M1 11h3m16 0h3" />
      </>
    ),
    wallet: (
      <>
        <path d="M20 8V5H4a2 2 0 0 0-2 2v12h18v-5" />
        <path d="M22 8h-7v6h7V8ZM4 3h13v2M17 11h1" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
      </>
    ),
    github: (
      <>
        <path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1 .1-1.4-.5-2 3-.3 6-1.5 6-6a4.5 4.5 0 0 0-1.2-3c.1-.5.5-2-.1-3-1 0-3 1-3 1a11 11 0 0 0-6 0s-2-1-3-1c-.6 1-.2 2.5-.1 3A4.5 4.5 0 0 0 6 10c0 4.5 3 5.7 6 6-.6.6-.5 1-.5 2v4" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name] ?? paths.arrow}
    </svg>
  );
}

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Mandate home">
      <svg
        width="35"
        height="26"
        viewBox="0 0 42 30"
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M2 26 18 4l8 10-8 11H9L21 9M19 26 34 5l7 21H19Z"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path d="m27 22 5-7 4 7h-9Z" fill="currentColor" />
      </svg>
      <span>
        Mandate<span className="brand-period">.</span>
      </span>
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  id?: string;
}) {
  return (
    <div className="section-heading" id={id}>
      <span className="eyebrow">
        <span />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
