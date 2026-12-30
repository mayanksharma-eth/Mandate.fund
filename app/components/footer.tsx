import { Brand, Icon } from "./ui";
import { DocsLink, SandboxLink } from "./navigation";
import { GITHUB_URL, MAINTAINER_URL } from "../lib/links";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>
              Defined permissions.
              <br />
              Controlled execution.
            </p>
            <span className="footer-environment">
              <span className="status-dot" /> Sandbox · test funds only
            </span>
          </div>
          <div className="footer-column">
            <span className="micro-label">PRODUCT</span>
            <a href="/#product">Overview</a>
            <SandboxLink className="">
              Sandbox <Icon name="external" size={12} />
            </SandboxLink>
            <a href="/#security">Security</a>
            <a href="/#status">System status & availability</a>
          </div>
          <div className="footer-column">
            <span className="micro-label">DEVELOPERS</span>
            <DocsLink className="">Documentation</DocsLink>
            <DocsLink href="/docs/api" className="">
              API reference <span className="preview-label">Sandbox</span>
            </DocsLink>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub <Icon name="external" size={12} />
            </a>
          </div>
          <div className="footer-column">
            <span className="micro-label">CONNECT</span>
            <a href="/#early-access">Early access</a>
            <a href={MAINTAINER_URL} target="_blank" rel="noopener noreferrer">
              Contact maintainer <Icon name="external" size={12} />
            </a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms of use</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Mandate. All rights reserved.
          </span>
          <span className="mono">
            THE BOUNDARY BETWEEN INTENT AND EXECUTION.
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
