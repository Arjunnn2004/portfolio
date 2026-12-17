import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MarqueeStrip from "./components/MarqueeStrip";
import DisciplineGrid from "./components/DisciplineGrid";
import PracticeSection from "./components/PracticeSection";
import ConnectSection from "./components/ConnectSection";
import Footer from "./components/Footer";
import ScrollBot from "./components/ScrollBot";

function App({ initialSection }) {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    if (initialSection) {
      const el = document.getElementById(initialSection);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [initialSection]);

  return (
    <div className="relative min-h-screen flex flex-col">
      <div className="grain-overlay" aria-hidden="true" />
      <ScrollBot />
      <Navbar isDark={isDark} toggleTheme={() => setIsDark((d) => !d)} />
      <main className="flex-grow">
        <Hero />
        <MarqueeStrip />
        <DisciplineGrid />
        <PracticeSection />
        <ConnectSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
