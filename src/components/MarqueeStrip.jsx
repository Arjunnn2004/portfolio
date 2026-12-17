import React from "react";

const ITEMS = [
  "AI/ML ENGINEER",
  "DEEP LEARNING",
  "LLM & RAG SYSTEMS",
  "PYTORCH & TRANSFORMERS",
  "INFERENCE PIPELINES",
  "RESEARCH TO PROD",
];

function MarqueeStrip() {
  return (
    <div
      className="marquee-wrap overflow-hidden border-y py-3.5"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-surface)",
      }}
    >
      <div className="marquee-track flex items-center gap-8 font-mono-tech text-xs tracking-[0.22em]">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
            <span style={{ color: "var(--ink-secondary)" }}>{item}</span>
            <span style={{ color: "var(--accent)" }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default MarqueeStrip;
