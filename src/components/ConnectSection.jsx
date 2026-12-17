import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MessageCircle,
  Github,
} from "./Icons";
import { PORTFOLIO_DATA } from "../data/portfolioData";

function ConnectSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.links.email}`;
    }
  };

  const channels = [
    {
      name: "Gmail",
      handle: PORTFOLIO_DATA.links.email,
      href: PORTFOLIO_DATA.links.gmailCompose,
      icon: Mail,
    },
    {
      name: "WhatsApp",
      handle: PORTFOLIO_DATA.links.whatsappDisplay,
      href: PORTFOLIO_DATA.links.whatsapp,
      icon: MessageCircle,
    },
    {
      name: "Instagram",
      handle: PORTFOLIO_DATA.links.instagramHandle,
      href: PORTFOLIO_DATA.links.instagram,
      icon: Instagram,
    },
    {
      name: "GitHub",
      handle: PORTFOLIO_DATA.links.githubHandle,
      href: PORTFOLIO_DATA.links.github,
      icon: Github,
    },
  ];

  return (
    <section id="connect" className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span
            className="font-mono-tech text-xs uppercase tracking-[0.25em]"
            style={{ color: "var(--accent)" }}
          >
            04 / Connect
          </span>
          <h2 className="font-display mt-2 text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
            Let&apos;s build something memorable.
          </h2>
          <p
            className="mt-5 max-w-md text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--ink-secondary)" }}
          >
            Have an AI product, research collaboration, or ML engineering role in
            mind? Reach out directly via email or message me on any of the
            channels here.
          </p>

          {/* One-Click Copy Email */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex cursor-pointer items-center gap-2.5 border px-4 py-2.5 font-mono-tech text-xs transition-colors hover:border-[var(--accent)]"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" style={{ color: "var(--accent-live)" }} />
                  <span>Copied {PORTFOLIO_DATA.links.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                  <span>{PORTFOLIO_DATA.links.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Channel Directory */}
        <div className="lg:col-span-6">
          <div
            className="border-t"
            style={{ borderColor: "var(--border-hairline)" }}
          >
            {channels.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b py-5 transition-colors duration-200 hover:bg-[var(--bg-surface)] px-3 -mx-3"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="flex h-10 w-10 items-center justify-center border transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
                      style={{
                        borderColor: "var(--border-strong)",
                        backgroundColor: "var(--bg-surface)",
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-display text-lg font-bold">
                        {item.name}
                      </div>
                      <div
                        className="font-mono-tech text-xs"
                        style={{ color: "var(--ink-secondary)" }}
                      >
                        {item.handle}
                      </div>
                    </div>
                  </div>

                  <ArrowUpRight
                    className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                    style={{ color: "var(--ink-secondary)" }}
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ConnectSection;
