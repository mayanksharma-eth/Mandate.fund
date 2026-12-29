import { Navigation } from "./components/navigation";
import { Footer } from "./components/footer";

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main className="container error-screen" id="main-content">
        <span className="eyebrow">
          <span />
          404 / OUTSIDE THE BOUNDARY
        </span>
        <h1>This page doesn’t exist.</h1>
        <p>
          Find the policy playground, sandbox or documentation from the
          homepage.
        </p>
        <a className="button button-primary" href="/">
          Return to Mandate →
        </a>
      </main>
      <Footer />
    </>
  );
}
