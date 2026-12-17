import React, { useEffect, useState } from "react";
import { ArrowUpRight, Github } from "./Icons";
import { PORTFOLIO_DATA } from "../data/portfolioData";

function handleSpotlightMove(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

function ProjectsAndStack() {
  const [repos, setRepos] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const username = PORTFOLIO_DATA.links.githubUsername;

    Promise.all([
      fetch(`https://api.github.com/users/${username}`).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=20`
      ).then((r) => (r.ok ? r.json() : [])),
      fetch(`https://api.github.com/repos/${username}/neurosway`).then((r) =>
        r.ok ? r.json() : null
      ),
    ])
      .then(([userData, repoData, neuroswayRepo]) => {
        if (!active) return;
        if (userData) setProfile(userData);
        if (Array.isArray(repoData)) {
          const withoutExcluded = repoData.filter(
            (r) =>
              !r.fork &&
              r.name?.toLowerCase() !== "av-smileyfeedback"
          );
          const merged = neuroswayRepo
            ? [
                neuroswayRepo,
                ...withoutExcluded.filter((r) => r.id !== neuroswayRepo.id),
              ]
            : withoutExcluded;
          setRepos(merged.slice(0, 4));
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="work"
      className="border-b"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        {/* Header + Live GitHub Metrics */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span
              className="font-mono-tech text-xs uppercase tracking-[0.25em]"
              style={{ color: "var(--accent)" }}
            >
              02 / Repositories &amp; Stack
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Selected Builds &amp; Tooling
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {profile && (
              <div
                className="flex items-center gap-4 border px-4 py-2 font-mono-tech text-xs"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                <span>
                  <strong style={{ color: "var(--accent)" }}>
                    {profile.public_repos}
                  </strong>{" "}
                  REPOS
                </span>
                <span style={{ color: "var(--border-strong)" }}>|</span>
                <span>
                  <strong style={{ color: "var(--ink-primary)" }}>
                    {profile.followers}
                  </strong>{" "}
                  FOLLOWERS
                </span>
              </div>
            )}

            <a
              href={PORTFOLIO_DATA.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border px-4 py-2 font-mono-tech text-xs uppercase tracking-wider transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{ borderColor: "var(--border-strong)" }}
            >
              <Github className="h-3.5 w-3.5" />
              <span>{PORTFOLIO_DATA.links.githubHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Live GitHub Repositories Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-44 animate-pulse border p-6"
                style={{
                  borderColor: "var(--border-hairline)",
                  backgroundColor: "var(--bg-surface)",
                }}
              />
            ))
          ) : repos.length > 0 ? (
            repos.map((repo, idx) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={handleSpotlightMove}
                className="spotlight-card group flex flex-col justify-between border p-6 transition-colors duration-200 hover:border-[var(--accent)] sm:p-7"
                style={{
                  borderColor: "var(--border-hairline)",
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="font-mono-tech text-[11px] uppercase tracking-widest"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      REPO // 0{idx + 1}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      style={{ color: "var(--ink-secondary)" }}
                    />
                  </div>
                  <h3 className="font-display mt-3 text-xl font-bold tracking-tight group-hover:text-[var(--accent)] transition-colors">
                    {repo.name}
                  </h3>
                  <p
                    className="mt-2 line-clamp-2 text-sm leading-relaxed"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {repo.description ||
                      "Engineering & machine learning repository on GitHub."}
                  </p>
                </div>

                <div
                  className="relative z-10 mt-6 flex items-center justify-between border-t pt-3 font-mono-tech text-[11px]"
                  style={{
                    borderColor: "var(--border-hairline)",
                    color: "var(--ink-secondary)",
                  }}
                >
                  <span>{repo.language || "Python / ML"}</span>
                  <span>★ {repo.stargazers_count}</span>
                </div>
              </a>
            ))
          ) : (
            <a
              href={PORTFOLIO_DATA.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="md:col-span-2 flex items-center justify-between border p-7 transition-colors hover:border-[var(--accent)]"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              <div>
                <div className="font-display text-xl font-bold">
                  Explore all repositories on GitHub
                </div>
                <div
                  className="mt-1 font-mono-tech text-xs"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {PORTFOLIO_DATA.links.github}
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5" style={{ color: "var(--accent)" }} />
            </a>
          )}
        </div>

        {/* AI/ML Tech Stack Matrix */}
        <div className="mt-14">
          <div className="flex items-center justify-between">
            <span
              className="font-mono-tech text-xs uppercase tracking-[0.22em]"
              style={{ color: "var(--ink-secondary)" }}
            >
              AI/ML &amp; Engineering Matrix
            </span>
          </div>

          <div
            className="mt-4 grid grid-cols-1 border sm:grid-cols-2 lg:grid-cols-3"
            style={{ borderColor: "var(--border-hairline)" }}
          >
            {PORTFOLIO_DATA.techStack.map((item) => (
              <div
                key={item.name}
                onMouseMove={handleSpotlightMove}
                className="spotlight-card border-b border-r p-6 transition-colors duration-200 hover:bg-[var(--bg-elevated)]"
                style={{
                  borderColor: "var(--border-hairline)",
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                <div className="relative z-10">
                  <span
                    className="font-mono-tech text-[10px] uppercase tracking-widest"
                    style={{ color: "var(--accent)" }}
                  >
                    {item.category}
                  </span>
                  <h4 className="font-display mt-2 text-lg font-bold">
                    {item.name}
                  </h4>
                  <p
                    className="mt-1.5 text-xs leading-relaxed"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectsAndStack;
