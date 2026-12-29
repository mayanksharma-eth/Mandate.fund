"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container error-screen">
      <span className="eyebrow">
        <span />
        SOMETHING INTERRUPTED THE PAGE
      </span>
      <h1>Let’s try that again.</h1>
      <p>
        The page could not finish loading. Your wallet has not been connected by
        this site.
      </p>
      <button type="button" className="button button-primary" onClick={reset}>
        Reload this view
      </button>
    </main>
  );
}
