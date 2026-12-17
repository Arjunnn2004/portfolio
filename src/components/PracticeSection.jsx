import React, { useState } from "react";
import { ArrowUpRight, FileText } from "./Icons";
import { PORTFOLIO_DATA } from "../data/portfolioData";

function PracticeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PORTFOLIO_DATA.practiceSteps[activeIndex];

  return (
    <section
      id="practice"
      className="border-b"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Workflow Selector */}
          <div className="lg:col-span-7">
            <span
              className="font-mono-tech text-xs uppercase tracking-[0.25em]"
              style={{ color: "var(--accent)" }}
            >
              02 / Practice
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
              From research to production.
            </h2>

            <div
              className="mt-8 border-t"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              {PORTFOLIO_DATA.practiceSteps.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="w-full cursor-pointer border-b py-5 text-left transition-colors duration-200"
                    style={{ borderColor: "var(--border-hairline)" }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span
                          className="font-mono-tech text-xs"
                          style={{
                            color: isActive
                              ? "var(--accent)"
                              : "var(--ink-secondary)",
                          }}
                        >
                          {step.id}
                        </span>
                        <span
                          className="font-display text-xl font-bold sm:text-2xl"
                          style={{
                            color: isActive
                              ? "var(--ink-primary)"
                              : "var(--ink-secondary)",
                          }}
                        >
                          {step.title}
                        </span>
                      </div>
                      <span
                        className="font-mono-tech text-xs uppercase tracking-widest"
                        style={{
                          color: isActive
                            ? "var(--accent)"
                            : "var(--ink-secondary)",
                        }}
                      >
                        {isActive ? "Active" : "Inspect"}
                      </span>
                    </div>

                    {isActive && (
                      <div className="mt-4 pl-8">
                        <p
                          className="text-sm leading-relaxed sm:text-base"
                          style={{ color: "var(--ink-secondary)" }}
                        >
                          {step.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {step.tags.map((tag) => (
                            <span
                              key={tag}
                              className="border px-2.5 py-1 font-mono-tech text-[11px] uppercase tracking-wider"
                              style={{
                                borderColor: "var(--border-strong)",
                                backgroundColor: "var(--bg-surface)",
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Tactile Resume Dossier Card */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div
              className="flex h-full flex-col justify-between border p-7 sm:p-9"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono-tech text-xs uppercase tracking-widest"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    Curriculum Vitae
                  </span>
                  <FileText
                    className="h-5 w-5"
                    style={{ color: "var(--accent)" }}
                  />
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold tracking-tight sm:text-3xl">
                  Resume &amp; Experience
                </h3>
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  A concise overview of my ML engineering stack, projects, and
                  technical background—maintained as a clean, up-to-date PDF.
                </p>

                <div
                  className="mt-6 space-y-2.5 border-t pt-5 font-mono-tech text-xs"
                  style={{
                    borderColor: "var(--border-hairline)",
                    color: "var(--ink-secondary)",
                  }}
                >
                  <div className="flex justify-between">
                    <span>FOCUS</span>
                    <span style={{ color: "var(--ink-primary)" }}>
                      Models + Inference
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>STRENGTH</span>
                    <span style={{ color: "var(--ink-primary)" }}>
                      ML Pipelines
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>MINDSET</span>
                    <span style={{ color: "var(--ink-primary)" }}>
                      Research to Prod
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>CURRENTLY VIEWING</span>
                    <span style={{ color: "var(--accent)" }}>
                      {activeStep.title}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={PORTFOLIO_DATA.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex w-full items-center justify-between px-5 py-3.5 text-sm font-semibold transition-transform duration-200 active:scale-[0.99]"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                }}
              >
                <span>Open Resume PDF</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PracticeSection;
