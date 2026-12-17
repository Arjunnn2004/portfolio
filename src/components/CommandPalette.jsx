import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Github, FileText, Moon, Sun, Sparkles } from "./Icons";
import { PORTFOLIO_DATA } from "../data/portfolioData";

function CommandPalette({
  isOpen,
  onClose,
  isDark,
  toggleTheme,
  onNavigate,
  onOpenBot,
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      {
        id: "nav-top",
        group: "Navigate",
        label: "Go to Hero / Overview",
        hint: "00",
        run: () => onNavigate("top"),
      },
      {
        id: "nav-discipline",
        group: "Navigate",
        label: "Go to Discipline & Pillars",
        hint: "01",
        run: () => onNavigate("discipline"),
      },
      {
        id: "nav-work",
        group: "Navigate",
        label: "Go to Repositories & ML Stack",
        hint: "02",
        run: () => onNavigate("work"),
      },
      {
        id: "nav-practice",
        group: "Navigate",
        label: "Go to Practice & Resume",
        hint: "03",
        run: () => onNavigate("practice"),
      },
      {
        id: "nav-connect",
        group: "Navigate",
        label: "Go to Connect",
        hint: "04",
        run: () => onNavigate("connect"),
      },
      {
        id: "act-bot",
        group: "Actions",
        label: "Ask Arjun AI Assistant",
        hint: "BOT",
        icon: Sparkles,
        run: () => {
          onClose();
          onOpenBot();
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: isDark
          ? "Switch to Archival Paper (Light)"
          : "Switch to Obsidian Studio (Dark)",
        hint: "THEME",
        icon: isDark ? Sun : Moon,
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "act-email",
        group: "Actions",
        label: copied ? "Copied Email!" : `Copy Email (${PORTFOLIO_DATA.links.email})`,
        hint: "COPY",
        icon: copied ? Check : Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PORTFOLIO_DATA.links.email);
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              onClose();
            }, 700);
          } catch {
            window.location.href = `mailto:${PORTFOLIO_DATA.links.email}`;
            onClose();
          }
        },
      },
      {
        id: "ext-github",
        group: "External",
        label: "Open GitHub (@arjunnn2004)",
        hint: "↗",
        icon: Github,
        run: () => {
          window.open(PORTFOLIO_DATA.links.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "ext-resume",
        group: "External",
        label: "Open Resume PDF",
        hint: "↗",
        icon: FileText,
        run: () => {
          window.open(PORTFOLIO_DATA.links.resume, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ],
    [isDark, copied, onClose, onNavigate, onOpenBot, toggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-20 sm:pt-28 backdrop-blur-sm"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.55)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl border shadow-2xl overflow-hidden"
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor: "var(--bg-surface)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div
          className="flex items-center gap-3 border-b px-4 py-3.5"
          style={{ borderColor: "var(--border-hairline)" }}
        >
          <span
            className="font-mono-tech text-xs px-1.5 py-0.5 border"
            style={{
              borderColor: "var(--border-strong)",
              color: "var(--accent)",
            }}
          >
            ⌘K
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command or jump to section..."
            className="w-full bg-transparent text-sm outline-none placeholder:opacity-50"
            style={{ color: "var(--ink-primary)" }}
          />
          <button
            type="button"
            onClick={onClose}
            className="font-mono-tech cursor-pointer text-[11px] uppercase tracking-wider opacity-60 hover:opacity-100"
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div
              className="py-8 text-center font-mono-tech text-xs"
              style={{ color: "var(--ink-secondary)" }}
            >
              No matching commands.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon || ArrowUpRight;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={item.run}
                  className="flex w-full cursor-pointer items-center justify-between px-3 py-2.5 text-left text-sm transition-colors"
                  style={{
                    backgroundColor: isSelected
                      ? "var(--bg-elevated)"
                      : "transparent",
                    color: isSelected
                      ? "var(--ink-primary)"
                      : "var(--ink-secondary)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className="h-4 w-4"
                      style={{
                        color: isSelected
                          ? "var(--accent)"
                          : "var(--ink-secondary)",
                      }}
                    />
                    <span>{item.label}</span>
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest opacity-60">
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
