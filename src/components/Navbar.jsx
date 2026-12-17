import React from "react";
import { Sun, Moon, ArrowUpRight } from "./Icons";
import { PORTFOLIO_DATA } from "../data/portfolioData";

function Navbar({ isDark, toggleTheme, onOpenPalette }) {
  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: isDark
          ? "rgba(11, 11, 13, 0.82)"
          : "rgba(244, 241, 234, 0.85)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
        {/* Brand Monogram + Live Status */}
        <a href="#top" className="group flex items-center gap-3.5">
          <img
            src="/favicon.svg"
            alt={`${PORTFOLIO_DATA.name} logo`}
            className="h-10 w-10 border transition-transform duration-200 group-hover:scale-[1.03]"
            style={{ borderColor: "var(--border-strong)" }}
          />
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-semibold tracking-tight">
              {PORTFOLIO_DATA.name}
            </span>
            <span
              className="font-mono-tech flex items-center gap-1.5 text-[11px] uppercase tracking-wider"
              style={{ color: "var(--ink-secondary)" }}
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: "var(--accent-live)" }}
              />
              {PORTFOLIO_DATA.tagline}
            </span>
          </div>
        </a>

        {/* Editorial Navigation */}
        <nav className="flex items-center gap-5 sm:gap-8">
          <div className="hidden md:flex items-center gap-7 text-xs font-mono-tech uppercase tracking-widest">
            <a
              href="#discipline"
              className="transition-colors hover:text-[var(--accent)]"
              style={{ color: "var(--ink-secondary)" }}
            >
              01 / Discipline
            </a>
            <a
              href="#work"
              className="transition-colors hover:text-[var(--accent)]"
              style={{ color: "var(--ink-secondary)" }}
            >
              02 / Work
            </a>
            <a
              href="#practice"
              className="transition-colors hover:text-[var(--accent)]"
              style={{ color: "var(--ink-secondary)" }}
            >
              03 / Practice
            </a>
            <a
              href="#connect"
              className="transition-colors hover:text-[var(--accent)]"
              style={{ color: "var(--ink-secondary)" }}
            >
              04 / Connect
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenPalette}
              title="Open Command Palette (Ctrl+K / ⌘K)"
              className="hidden sm:inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 font-mono-tech text-xs transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-secondary)",
              }}
            >
              <span>⌘K</span>
            </button>

            <a
              href={PORTFOLIO_DATA.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono-tech text-xs uppercase tracking-wider transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{ borderColor: "var(--border-strong)" }}
            >
              Resume <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to Paper light mode" : "Switch to Obsidian dark mode"}
              className="flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
