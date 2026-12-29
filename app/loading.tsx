export default function Loading() {
  return (
    <main
      className="container loading-shell"
      aria-busy="true"
      aria-label="Loading Mandate"
    >
      <p className="micro-label" role="status">
        Loading Mandate…
      </p>
      <div />
      <div />
      <div />
    </main>
  );
}
