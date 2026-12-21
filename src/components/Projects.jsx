import React, { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, Github, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import SectionHeading from "./SectionHeading.jsx";
import ProjectModal from "./ProjectModal.jsx";
import { projects as staticProjects } from "../data/portfolio.js";
import { toneAt } from "../lib/tones.js";
import { useContent } from "../hooks/useContent.js";

const MAX_TECH = 4; // chips per card; the modal lists them all

// Build the filter list: All + categories present + a few common techs.
function buildFilters(items) {
  const cats = [...new Set(items.map((p) => p.category).filter(Boolean))];
  const techCounts = {};
  items.forEach((p) =>
    (p.technologies || []).forEach((t) => {
      techCounts[t] = (techCounts[t] || 0) + 1;
    })
  );
  const topTechs = Object.entries(techCounts)
    .filter(([, n]) => n >= 2) // only techs that appear in 2+ projects
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([t]) => t);

  return ["All", ...cats, ...topTechs];
}

/** One project. `large` spans a 2x2 block and leads the grid. */
const ProjectCard = ({ project, large, tone, onOpen }) => {
  const technologies = project.technologies || [];
  const extra = technologies.length - MAX_TECH;
  return (
    <motion.article
      layout
      onClick={onOpen}
      className={`card lift group flex cursor-pointer flex-col overflow-hidden rounded-2xl ${tone} ${
        large ? "md:col-span-2 lg:row-span-2" : ""
      }`}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`relative overflow-hidden bg-[var(--bg-subtle)] ${
          large ? "h-56 md:h-80 lg:h-auto lg:flex-1" : "h-44 shrink-0"
        }`}
      >
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className={`flex flex-col ${large ? "p-6 md:p-8" : "flex-1 p-6"}`}>
        <p className="mb-2 text-sm font-medium text-[var(--accent)]">
          {project.company || project.category}
        </p>
        <h3
          className={`font-semibold leading-snug tracking-tight text-[var(--text)] ${
            large ? "text-2xl md:text-3xl" : "text-xl"
          }`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
            className="text-left transition-colors group-hover:text-[var(--accent)]"
          >
            {project.title}
          </button>
        </h3>
        <p
          className={`mt-3 max-w-[65ch] leading-relaxed text-[var(--text-muted)] ${
            large ? "" : "line-clamp-3 text-sm"
          }`}
        >
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {technologies.slice(0, MAX_TECH).map((tech) => (
            <span key={tech} className="chip px-2.5 py-1 text-xs">
              {tech}
            </span>
          ))}
          {extra > 0 && (
            <span className="px-1 py-1 text-xs text-[var(--text-muted)]">
              +{extra} more
            </span>
          )}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-5 pt-6 text-sm font-medium">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:text-[var(--accent-hover)]"
            >
              <ExternalLink size={16} /> Live demo
            </a>
          )}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              <Github size={16} /> Code
            </a>
          )}
          {!project.liveLink && !project.githubLink && (
            <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
              <Lock size={14} /> Proprietary / NDA
            </span>
          )}
          <ArrowUpRight
            size={18}
            aria-hidden
            className="ml-auto text-[var(--accent)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const { data: projects } = useContent("projects", staticProjects);

  const filters = useMemo(() => buildFilters(projects), [projects]);

  const visible = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter(
      (p) => p.category === filter || (p.technologies || []).includes(filter)
    );
  }, [filter, projects]);

  return (
    <section
      id="projects"
      className="section surface-tint"
    >
      <div className="wrap">
        <SectionHeading
          subtitle="Real products, real impact — from enterprise SaaS to AI-powered tools. Filter by type or tech, and click any card for the full story."
        >
          Things I&apos;ve Built
        </SectionHeading>

        {/* Filter chips */}
        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => {
            const isActive = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={isActive}
                className={`relative rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-transparent text-[var(--on-accent)]"
                    : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilter"
                    className="absolute inset-0 rounded-full bg-[var(--accent)]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <ProjectCard
                key={project.id || project.title}
                project={project}
                tone={toneAt(projects.indexOf(project))}
                large={i === 0 && visible.length >= 3}
                onOpen={() => setSelected(project)}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default Projects;
