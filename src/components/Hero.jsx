import React, { useEffect, useState } from "react";
import { ArrowUpRight, FileText, Github, Sparkles } from "./Icons";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import NeuralCanvas from "./NeuralCanvas";

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PORTFOLIO_DATA.roles.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 7, y: nx * 7 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="top"
      className="relative overflow-hidden mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-24"
    >
      <NeuralCanvas />
      <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="font-mono-tech text-xs uppercase tracking-[0.25em]"
              style={{ color: "var(--ink-secondary)" }}
            >
              {PORTFOLIO_DATA.edition}
            </span>
            <span
              className="h-px w-8"
              style={{ backgroundColor: "var(--border-strong)" }}
            />
            <span
              className="font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              Digital Space
            </span>
          </div>

          <h1 className="font-display mt-5 text-5xl font-extrabold leading-[0.94] tracking-[-0.04em] sm:text-7xl xl:text-[5.5rem]">
            Arjun
            <br />
            Chawla
            <span style={{ color: "var(--accent)" }}>.</span>
          </h1>

          {/* Interactive Role Stamp */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span
              className="font-mono-tech text-xs uppercase tracking-widest"
              style={{ color: "var(--ink-secondary)" }}
            >
              Currently
            </span>
            <button
              type="button"
              onClick={() =>
                setRoleIndex((prev) => (prev + 1) % PORTFOLIO_DATA.roles.length)
              }
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              title="Click to cycle role"
              className="group inline-flex cursor-pointer items-center gap-2.5 border px-4 py-2 transition-colors duration-200 hover:border-[var(--accent)]"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              <Sparkles
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45"
                style={{ color: "var(--accent)" }}
              />
              <span
                key={roleIndex}
                className="animate-role font-mono-tech text-sm font-medium tracking-tight"
              >
                {PORTFOLIO_DATA.roles[roleIndex]}
              </span>
            </button>
          </div>

          {/* Bio Manifesto */}
          <p
            className="mt-7 max-w-2xl text-base leading-relaxed sm:text-lg sm:leading-relaxed"
            style={{ color: "var(--ink-secondary)" }}
          >
            {PORTFOLIO_DATA.bio}
          </p>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={PORTFOLIO_DATA.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-6 py-3.5 text-sm font-semibold tracking-wide transition-transform duration-200 active:scale-[0.99]"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-ink)",
              }}
            >
              <Github className="h-4 w-4" />
              <span>Explore Projects</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PORTFOLIO_DATA.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 border px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-200 hover:border-[var(--accent)]"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              <FileText className="h-4 w-4" />
              <span>My Resume</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Right Editorial Portrait Column */}
        <div className="order-1 lg:order-2 lg:col-span-5">
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            className="relative mx-auto max-w-md lg:max-w-none"
            style={{ perspective: "1000px" }}
          >
            {/* Registration Corner Marks */}
            <span
              className="font-mono-tech pointer-events-none absolute -top-3 -left-3 z-10 text-xs"
              style={{ color: "var(--accent)" }}
            >
              +
            </span>
            <span
              className="font-mono-tech pointer-events-none absolute -top-3 -right-3 z-10 text-xs"
              style={{ color: "var(--accent)" }}
            >
              +
            </span>
            <span
              className="font-mono-tech pointer-events-none absolute -bottom-3 -left-3 z-10 text-xs"
              style={{ color: "var(--accent)" }}
            >
              +
            </span>
            <span
              className="font-mono-tech pointer-events-none absolute -bottom-3 -right-3 z-10 text-xs"
              style={{ color: "var(--accent)" }}
            >
              +
            </span>

            <div
              className="group relative border p-3 transition-transform duration-200 ease-out"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/profile.jpg"
                  alt="Arjun Chawla"
                  className="h-full w-full object-cover object-center grayscale-[18%] contrast-[1.04] transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--accent) 0%, transparent 55%)",
                  }}
                />
              </div>

              {/* Caption Footer inside Frame */}
              <div
                className="mt-3 flex items-center justify-between border-t pt-2.5 font-mono-tech text-[11px] uppercase tracking-wider"
                style={{
                  borderColor: "var(--border-hairline)",
                  color: "var(--ink-secondary)",
                }}
              >
                <span>FIG. 01 — {PORTFOLIO_DATA.name}</span>
                <span style={{ color: "var(--accent)" }}>2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
