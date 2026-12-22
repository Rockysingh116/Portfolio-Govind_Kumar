import React from "react";

import Section from "./Section.jsx";
import Entry from "./Entry.jsx";
import { articles as staticArticles } from "../data/portfolio.js";
import { useContent } from "../hooks/useContent.js";

const Articles = () => {
  const { data: articles } = useContent("articles", staticArticles);
  if (!articles?.length) return null;

  return (
    <Section id="articles" label="Writing" title="What I write about.">
      <ul>
        {articles.map((a) => {
          const isLive = !a.draft && a.link;
          const hasMore = a.excerpt || a.points?.length > 0 || isLive;
          return (
            <Entry
              key={a.id || a.title}
              meta={
                <>
                  {a.date}
                  <span className="block">{a.readTime}</span>
                </>
              }
              title={a.title}
              body={a.summary}
            >
              {hasMore && (
                <div className="max-w-2xl text-[0.95rem] leading-relaxed text-[var(--text-muted)]">
                  {a.excerpt && <p>{a.excerpt}</p>}
                  {a.points?.length > 0 && (
                    <ul className="mt-4 list-disc space-y-1.5 pl-4 marker:text-[var(--accent)]">
                      {a.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                  {isLive && (
                    <a
                      href={a.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-block font-semibold text-[var(--accent)]"
                    >
                      Read the article
                    </a>
                  )}
                </div>
              )}
            </Entry>
          );
        })}
      </ul>
    </Section>
  );
};

export default Articles;
