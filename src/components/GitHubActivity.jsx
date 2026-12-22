import React from "react";

import Section from "./Section.jsx";
import { useGitHub } from "../hooks/useGitHub.js";
import { personal, repoDescriptions } from "../data/portfolio.js";

// Prefer GitHub's own description; fall back to our polished override,
// then to a neutral default so a card is never blank.
const describeRepo = (repo) =>
  repo.description?.trim() ||
  repoDescriptions[repo.name] ||
  "A project I built — click through to explore the code.";

// The repo named after the user only holds the GitHub profile text.
const isProject = (repo) => repo.name !== personal.githubUsername;

const GitHubActivity = () => {
  const { profile, repos, totalStars, loading, error } = useGitHub(
    personal.githubUsername,
    { topN: 7 } // one is usually the profile repo, which is skipped
  );

  return (
    <Section id="github" band label="Open source" title="Latest on GitHub.">
      {error && <p className="mb-6 text-[var(--text-muted)]">{error}</p>}

      {loading && !error && (
        <div className="space-y-6" aria-hidden>
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-14 animate-pulse rounded bg-[var(--bg-subtle)]"
            />
          ))}
        </div>
      )}

      {!loading && !error && profile && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.filter(isProject).slice(0, 6).map((repo) => (
            <li key={repo.id}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card group flex h-full flex-col p-6 transition-colors hover:border-[var(--accent)]"
              >
                <span className="break-words font-extrabold tracking-tight transition-colors group-hover:text-[var(--accent)]">
                  {repo.name}
                </span>
                <span className="mb-5 mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {describeRepo(repo)}
                </span>
                <span className="mt-auto font-mono text-xs text-[var(--text-muted)]">
                  {repo.language || "Repository"}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-8 text-[var(--text-muted)]">
        <a
          href={personal.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link font-medium text-[var(--text)]"
        >
          See all {profile ? `${profile.publicRepos} ` : ""}repositories
        </a>
        {totalStars > 0 && <span className="ml-5">{totalStars} stars</span>}
      </p>
    </Section>
  );
};

export default GitHubActivity;
