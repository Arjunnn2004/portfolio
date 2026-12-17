import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MarqueeStrip from "./components/MarqueeStrip";
import DisciplineGrid from "./components/DisciplineGrid";
import ProjectsAndStack from "./components/ProjectsAndStack";
import PracticeSection from "./components/PracticeSection";
import ConnectSection from "./components/ConnectSection";
import Footer from "./components/Footer";
import ScrollBot from "./components/ScrollBot";
import Reveal from "./components/Reveal";
import CommandPalette from "./components/CommandPalette";

function App({ initialSection }) {
  const [isDark, setIsDark] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [botOpen, setBotOpen] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigateToSection = useCallback((id) => {
    setPaletteOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Initialize Lenis smooth inertia scroll + top progress bar
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ({ progress }) => {
      setScrollProgress(progress || 0);
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href").slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -72, duration: 1.1 });
      }
    };
    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (initialSection) {
      navigateToSection(initialSection);
    }
  }, [initialSection, navigateToSection]);

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Hairline Top Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left transition-transform duration-75"
          style={{
            backgroundColor: "var(--accent)",
            transform: `scaleX(${scrollProgress})`,
          }}
        />
      </div>

      {/* Subtle Ambient Studio Radial Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-40"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(60% 45% at 78% 12%, rgba(232, 93, 63, 0.08), transparent 70%)",
        }}
      />

      <div className="grain-overlay" aria-hidden="true" />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        isDark={isDark}
        toggleTheme={() => setIsDark((d) => !d)}
        onNavigate={navigateToSection}
        onOpenBot={() => setBotOpen(true)}
      />

      <ScrollBot isOpen={botOpen} setIsOpen={setBotOpen} />

      <Navbar
        isDark={isDark}
        toggleTheme={() => setIsDark((d) => !d)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10 flex-grow">
        <Hero />
        <MarqueeStrip />
        <Reveal>
          <DisciplineGrid />
        </Reveal>
        <Reveal delay={60}>
          <ProjectsAndStack />
        </Reveal>
        <Reveal delay={60}>
          <PracticeSection />
        </Reveal>
        <Reveal delay={60}>
          <ConnectSection />
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}

export default App;
