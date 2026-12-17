import React, { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

const SECTION_LABELS = [
  { id: "top", label: "00 // HERO" },
  { id: "discipline", label: "01 // DISCIPLINE" },
  { id: "work", label: "02 // WORK" },
  { id: "practice", label: "03 // PRACTICE" },
  { id: "connect", label: "04 // CONNECT" },
];

function ScrollBot({ isOpen, setIsOpen }) {
  const [percent, setPercent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isScrolling, setIsScrolling] = useState(false);
  const [activeLabel, setActiveLabel] = useState("00 // HERO");
  const [isHovered, setIsHovered] = useState(false);

  const [selectedPrompt, setSelectedPrompt] = useState(PORTFOLIO_DATA.botPrompts[0]);
  const [typedText, setTypedText] = useState(PORTFOLIO_DATA.botPrompts[0].answer);

  const botRef = useRef(null);
  const lastScrollY = useRef(0);
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const scrollTimeout = useRef(null);

  useEffect(() => {
    const updateScrollTarget = () => {
      const scrollY = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

      if (Math.abs(scrollY - lastScrollY.current) > 1) {
        setDirection(scrollY >= lastScrollY.current ? 1 : -1);
        lastScrollY.current = scrollY;
      }

      targetProgress.current = nextProgress;
      setPercent(Math.round(nextProgress * 100));
      setIsScrolling(true);

      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      scrollTimeout.current = setTimeout(() => setIsScrolling(false), 200);

      for (let i = SECTION_LABELS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_LABELS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveLabel(SECTION_LABELS[i].label);
            break;
          }
        }
      }
    };

    updateScrollTarget();
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("resize", updateScrollTarget, { passive: true });

    let rafId;
    const animateBot = () => {
      currentProgress.current +=
        (targetProgress.current - currentProgress.current) * 0.14;

      if (botRef.current) {
        const minTop = 88;
        const maxTop = Math.max(minTop, window.innerHeight - 72);
        const y = minTop + currentProgress.current * (maxTop - minTop);
        botRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(animateBot);
    };
    rafId = requestAnimationFrame(animateBot);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("resize", updateScrollTarget);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  // Token-streaming typing effect when selecting a prompt
  useEffect(() => {
    if (!isOpen) return;
    const full = selectedPrompt.answer;
    setTypedText("");
    let idx = 0;
    const interval = setInterval(() => {
      idx += 3;
      setTypedText(full.slice(0, idx));
      if (idx >= full.length) clearInterval(interval);
    }, 18);
    return () => clearInterval(interval);
  }, [selectedPrompt, isOpen]);

  const jumpNextSection = () => {
    if (targetProgress.current > 0.88) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const currentIdx = SECTION_LABELS.findIndex((s) => s.label === activeLabel);
    const nextSection =
      SECTION_LABELS[Math.min(SECTION_LABELS.length - 1, currentIdx + 1)];
    const el = document.getElementById(nextSection.id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const eyeOffsetY = isScrolling ? direction * 1.5 : 0;
  const tiltDeg = isScrolling ? direction * -5 : 0;

  return (
    <>
      {/* Scroll-tracking Mini Robot */}
      <div
        ref={botRef}
        className="fixed top-0 right-3 sm:right-6 z-40 pointer-events-none select-none will-change-transform"
        style={{ transform: "translate3d(0, 88px, 0)" }}
      >
        <div className="relative flex items-center gap-2.5">
          <div
            className={`hidden sm:flex items-center gap-2 border px-2.5 py-1 font-mono-tech text-[10px] tracking-widest uppercase transition-all duration-200 ${
              isHovered || isScrolling
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-2"
            }`}
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--ink-primary)",
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--accent-live)" }}
            />
            <span>{activeLabel}</span>
            <span style={{ color: "var(--accent)" }}>{percent}%</span>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            aria-label="Toggle Arjun AI Assistant"
            title="Ask Arjun AI Assistant"
            className="pointer-events-auto group relative flex h-12 w-12 cursor-pointer items-center justify-center border shadow-sm transition-transform duration-200 hover:scale-105 active:scale-95"
            style={{
              borderColor:
                isHovered || isOpen ? "var(--accent)" : "var(--border-strong)",
              backgroundColor: "var(--bg-surface)",
              transform: `rotate(${tiltDeg}deg)`,
            }}
          >
            <svg
              viewBox="0 0 48 48"
              className="h-9 w-9"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line
                x1="24"
                y1="5"
                x2="24"
                y2="11"
                stroke="var(--ink-secondary)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle
                cx="24"
                cy="4.5"
                r="2.2"
                fill={isScrolling || isOpen ? "var(--accent-live)" : "var(--accent)"}
              />
              <rect
                x="10"
                y="11"
                width="28"
                height="22"
                rx="4"
                fill="var(--bg-elevated)"
                stroke="var(--ink-primary)"
                strokeWidth="1.75"
              />
              <rect
                x="6.5"
                y="18"
                width="3.5"
                height="8"
                rx="1"
                fill="var(--accent)"
              />
              <rect
                x="38"
                y="18"
                width="3.5"
                height="8"
                rx="1"
                fill="var(--accent)"
              />
              <rect
                x="14"
                y="16"
                width="20"
                height="11"
                rx="2"
                fill="var(--bg-canvas)"
                stroke="var(--border-strong)"
                strokeWidth="1"
              />
              <circle
                cx="19.5"
                cy={21.5 + eyeOffsetY}
                r="2.1"
                fill="var(--accent)"
                style={{ transition: "cy 150ms ease" }}
              />
              <circle
                cx="28.5"
                cy={21.5 + eyeOffsetY}
                r="2.1"
                fill="var(--accent)"
                style={{ transition: "cy 150ms ease" }}
              />
              <rect
                x="17"
                y="35"
                width="14"
                height="4"
                rx="1.5"
                fill="var(--ink-secondary)"
                opacity="0.7"
              />
              <line
                x1="20"
                y1="41"
                x2="20"
                y2={isScrolling ? "45" : "42.5"}
                stroke="var(--accent)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="28"
                y1="41"
                x2="28"
                y2={isScrolling ? "45" : "42.5"}
                stroke="var(--accent)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mini Terminal AI Assistant Drawer */}
      {isOpen && (
        <div
          className="fixed bottom-5 right-4 sm:right-20 z-50 w-[calc(100vw-2rem)] max-w-sm border shadow-2xl"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <div
            className="flex items-center justify-between border-b px-4 py-2.5"
            style={{ borderColor: "var(--border-hairline)" }}
          >
            <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--accent-live)" }}
              />
              <span>AC // MINI-AGENT</span>
            </div>
            <div className="flex items-center gap-3 font-mono-tech text-[10px]">
              <button
                type="button"
                onClick={jumpNextSection}
                className="cursor-pointer uppercase tracking-wider hover:text-[var(--accent)]"
                style={{ color: "var(--ink-secondary)" }}
              >
                {percent > 88 ? "↑ Top" : "↓ Next"}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="cursor-pointer uppercase tracking-wider hover:text-[var(--accent)]"
                style={{ color: "var(--ink-secondary)" }}
              >
                Close
              </button>
            </div>
          </div>

          <div className="p-4">
            <div className="flex flex-wrap gap-1.5">
              {PORTFOLIO_DATA.botPrompts.map((p) => {
                const active = p.id === selectedPrompt.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPrompt(p)}
                    className="cursor-pointer border px-2.5 py-1 font-mono-tech text-[10px] transition-colors"
                    style={{
                      borderColor: active
                        ? "var(--accent)"
                        : "var(--border-strong)",
                      backgroundColor: active
                        ? "var(--bg-elevated)"
                        : "transparent",
                      color: active
                        ? "var(--ink-primary)"
                        : "var(--ink-secondary)",
                    }}
                  >
                    {p.question}
                  </button>
                );
              })}
            </div>

            <div
              className="mt-3 min-h-[5.5rem] border p-3 text-xs leading-relaxed"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--bg-canvas)",
                color: "var(--ink-secondary)",
              }}
            >
              <span
                className="font-mono-tech mr-1.5 text-[10px]"
                style={{ color: "var(--accent)" }}
              >
                &gt;
              </span>
              {typedText}
              <span
                className="ml-0.5 inline-block h-3 w-1.5 animate-pulse align-middle"
                style={{ backgroundColor: "var(--accent)" }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ScrollBot;
