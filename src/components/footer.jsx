import React from "react";
import { ArrowUp } from "./Icons";
import { PORTFOLIO_DATA } from "../data/portfolioData";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-8">
        <div
          className="font-mono-tech text-xs tracking-wider"
          style={{ color: "var(--ink-secondary)" }}
        >
          © {year} {PORTFOLIO_DATA.name.toUpperCase()} — ALL RIGHTS RESERVED
        </div>

        <div className="flex items-center gap-6">
          <a
            href={PORTFOLIO_DATA.links.gmailCompose}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech text-xs transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--ink-secondary)" }}
          >
            {PORTFOLIO_DATA.links.email}
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border-strong)" }}
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
