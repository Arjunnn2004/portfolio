import React from "react";
import { ArrowUpRight, Layers, Cpu, Compass } from "./Icons";
import { PORTFOLIO_DATA } from "../data/portfolioData";

const PILLAR_ICONS = {
  "01": Layers,
  "02": Cpu,
  "03": Compass,
};

function handleSpotlightMove(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

function DisciplineGrid() {
  return (
    <section
      id="discipline"
      className="border-b"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span
              className="font-mono-tech text-xs uppercase tracking-[0.25em]"
              style={{ color: "var(--accent)" }}
            >
              01 / Discipline
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Core Pillars
            </h2>
          </div>
          <p
            className="max-w-md text-sm leading-relaxed"
            style={{ color: "var(--ink-secondary)" }}
          >
            Three principles that guide every model, pipeline, and production AI
            system I ship.
          </p>
        </div>

        {/* 3-Column Architectural Grid with Shared Hairline Borders */}
        <div
          className="mt-10 grid grid-cols-1 border md:grid-cols-3"
          style={{ borderColor: "var(--border-hairline)" }}
        >
          {PORTFOLIO_DATA.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.index] || Layers;
            return (
              <div
                key={pillar.index}
                onMouseMove={handleSpotlightMove}
                className={`spotlight-card group relative flex flex-col justify-between p-7 transition-colors duration-300 hover:bg-[var(--bg-elevated)] sm:p-9 ${
                  idx !== 0 ? "border-t md:border-t-0 md:border-l" : ""
                }`}
                style={{
                  borderColor: "var(--border-hairline)",
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono-tech text-xs tracking-widest"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {pillar.index} — {pillar.label.toUpperCase()}
                    </span>
                    <Icon
                      className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                      style={{ color: "var(--accent)" }}
                    />
                  </div>

                  <h3 className="font-display mt-8 text-2xl font-bold tracking-tight">
                    {pillar.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {pillar.description}
                  </p>
                </div>

                <div
                  className="mt-8 h-0.5 w-8 transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: "var(--accent)" }}
                />
              </div>
            );
          })}
        </div>

        {/* GitHub Spotlight Bar */}
        <a
          href={PORTFOLIO_DATA.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 flex flex-col items-start justify-between gap-4 border p-6 transition-colors duration-300 hover:border-[var(--accent)] sm:flex-row sm:items-center sm:p-8"
          style={{
            borderColor: "var(--border-hairline)",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <div>
            <span
              className="font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              ML Experiments &amp; Code
            </span>
            <div className="font-display mt-1 text-xl font-bold sm:text-2xl">
              Explore models &amp; repositories on GitHub ({PORTFOLIO_DATA.links.githubHandle})
            </div>
          </div>
          <span
            className="inline-flex items-center gap-2 border px-4 py-2 font-mono-tech text-xs uppercase tracking-wider transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border-strong)" }}
          >
            Open GitHub{" "}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </a>
      </div>
    </section>
  );
}

export default DisciplineGrid;
