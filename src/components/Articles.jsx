import React from "react";
import { ArrowUpRight, Clock, PenLine } from "lucide-react";

import SectionHeading from "./SectionHeading.jsx";
import Carousel from "./Carousel.jsx";
import ArticleCover from "./ArticleCover.jsx";
import { articles as staticArticles } from "../data/portfolio.js";
import { toneAt } from "../lib/tones.js";
import { useContent } from "../hooks/useContent.js";

const ArticleCard = ({ article, tone }) => {
  const isLive = !article.draft && article.link;
  const hasDetails = article.excerpt || article.points?.length > 0;

  return (
    <article className={`card group flex h-full flex-col overflow-hidden rounded-2xl ${tone}`}>
      <div className="relative h-44 shrink-0 overflow-hidden bg-[var(--bg-subtle)]">
        <ArticleCover
          image={article.image}
          cover={article.cover}
          title=""
          className="transition-transform duration-500 group-hover:scale-105"
        />
        {article.draft && (
          <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-[var(--card)] px-3 py-1 text-xs font-medium text-[var(--text)]">
            <PenLine size={12} /> Draft
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-muted)]">
          <span>{article.date}</span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} /> {article.readTime}
          </span>
        </div>

        <h3 className="text-xl font-semibold leading-snug tracking-tight text-[var(--text)]">
          {isLive ? (
            <a
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent)]"
            >
              {article.title}
              <ArrowUpRight size={18} className="ml-1 inline" aria-hidden />
            </a>
          ) : (
            article.title
          )}
        </h3>
        <p className="mb-5 mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          {article.summary}
        </p>

        <div className="mb-5 mt-auto flex flex-wrap gap-2">
          {(article.tags || []).map((tag) => (
            <span key={tag} className="chip px-2.5 py-1 text-xs">
              {tag}
            </span>
          ))}
        </div>

        {hasDetails && (
          <details className="hairline pt-4 text-sm text-[var(--text-muted)]">
            <summary className="cursor-pointer font-medium text-[var(--text)] hover:text-[var(--accent)]">
              What it covers
            </summary>
            {article.excerpt && (
              <p className="mt-3 leading-relaxed">{article.excerpt}</p>
            )}
            {article.points?.length > 0 && (
              <ul className="mt-3 list-disc space-y-1.5 pl-4 marker:text-[var(--accent)]">
                {article.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </details>
        )}
      </div>
    </article>
  );
};

const Articles = () => {
  const { data: articles } = useContent("articles", staticArticles);

  if (!articles?.length) return null;

  return (
    <section
      id="articles"
      className="section surface tone-coral"
    >
      <div className="wrap">
        <SectionHeading
          subtitle="Thoughts on engineering, AI, and the craft of building software. Swipe through what's on the way."
        >
          Articles & Writing
        </SectionHeading>

        <Carousel
          items={articles}
          getKey={(a) => a.id || a.title}
          perView={{ base: 1, md: 2, lg: 3 }}
          ariaLabel="Articles carousel"
          renderItem={(article, i) => (
            <ArticleCard article={article} tone={toneAt(i + 1)} />
          )}
        />

        {articles.some((a) => a.draft) && (
          <p className="mt-8 text-sm text-[var(--text-muted)]">
            Posts marked Draft are in the works — follow along and they’ll go
            live soon.
          </p>
        )}
      </div>
    </section>
  );
};

export default Articles;
