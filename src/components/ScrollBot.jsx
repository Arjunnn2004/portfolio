import React, { useEffect, useRef, useState } from "react";

const SECTION_LABELS = [
  { id: "top", label: "00 // HERO" },
  { id: "discipline", label: "01 // DISCIPLINE" },
  { id: "practice", label: "02 // PRACTICE" },
  { id: "connect", label: "03 // CONNECT" },
];

function ScrollBot() {
  const [percent, setPercent] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = down, -1 = up
  const [isScrolling, setIsScrolling] = useState(false);
  const [activeLabel, setActiveLabel] = useState("00 // HERO");
  const [isHovered, setIsHovered] = useState(false);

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

  const handleClick = () => {
    if (targetProgress.current > 0.88) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const currentIdx = SECTION_LABELS.findIndex((s) => s.label === activeLabel);
    const nextSection =
      SECTION_LABELS[Math.min(SECTION_LABELS.length - 1, currentIdx + 1)];
    const el = document.getElementById(nextSection.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const eyeOffsetY = isScrolling ? direction * 1.5 : 0;
  const tiltDeg = isScrolling ? direction * -5 : 0;

  return (
    <div
      ref={botRef}
      className="fixed top-0 right-3 sm:right-6 z-30 pointer-events-none select-none will-change-transform"
      style={{ transform: "translate3d(0, 88px, 0)" }}
    >
      <div className="relative flex items-center gap-2.5">
        {/* Mono Status Tooltip on Hover or Active Scroll */}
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

        {/* Mini Robot Avatar Button */}
        <button
          type="button"
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label={
            percent > 88
              ? "AI Bot Avatar — Click to scroll to top"
              : "AI Bot Avatar — Click to jump to next section"
          }
          title={percent > 88 ? "Back to top" : "Next section"}
          className="pointer-events-auto group relative flex h-12 w-12 cursor-pointer items-center justify-center border shadow-sm transition-transform duration-200 hover:scale-105 active:scale-95"
          style={{
            borderColor: isHovered ? "var(--accent)" : "var(--border-strong)",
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
            {/* Antenna */}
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
              fill={isScrolling ? "var(--accent-live)" : "var(--accent)"}
            />

            {/* Robot Head Shell */}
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

            {/* Side Ears / Sensors */}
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

            {/* Visor Screen */}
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

            {/* Eyes (track scroll direction) */}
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

            {/* Mini Thruster / Base */}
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
  );
}

export default ScrollBot;
