import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

import { realImage } from "../lib/display.js";

/**
 * Full-screen project case-study modal. Opens when a project card is clicked.
 * Renders whatever case-study fields exist (problem/approach/outcomes/highlights)
 * and gracefully falls back to the plain description when they're absent.
 */
const ProjectModal = ({ project, onClose }) => {
  // Lock body scroll + close on Escape while open.
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} details`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card)] shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded border border-[var(--border)] bg-[var(--card)] transition-colors hover:text-[var(--accent)]"
            >
              <X size={18} />
            </button>

            {/* Scrollable body */}
            <div className="flex-1 space-y-7 overflow-y-auto p-6 md:p-9">
              <div>
                <h3 className="pr-12 text-2xl font-black tracking-tight md:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-[var(--text-muted)]">
                  {project.company || project.category}
                </p>
              </div>

              {realImage(project.image) && (
                <img
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  className="w-full rounded border border-[var(--border)]"
                />
              )}

              {/* Case study, or fallback description */}
              {project.problem || project.approach || project.outcomes ? (
                <div className="space-y-5">
                  {project.problem && (
                    <Block
                      title="Problem"
                      body={project.problem}
                    />
                  )}
                  {project.approach && (
                    <Block
                      title="Approach"
                      body={project.approach}
                    />
                  )}
                  {project.outcomes && (
                    <Block
                      title="Outcome"
                      body={project.outcomes}
                    />
                  )}
                </div>
              ) : (
                <p className="text-[var(--text-muted)]">
                  {project.description}
                </p>
              )}

              {/* Highlights */}
              {project.highlights?.length > 0 && (
                <div>
                  <h4 className="mb-2 font-extrabold">Highlights</h4>
                  <ul className="list-disc space-y-1.5 pl-5 text-[var(--text-muted)]">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologies?.length > 0 && (
                <div>
                  <h4 className="mb-1.5 font-extrabold">Built with</h4>
                  <p className="text-[var(--text-muted)]">
                    {project.technologies.join(", ")}
                  </p>
                </div>
              )}
            </div>

            {(project.liveLink || project.githubLink) && (
              <div className="flex shrink-0 gap-3 border-t border-[var(--border)] px-6 py-5 md:px-9">
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary px-5 py-2.5"
                  >
                    Live demo
                  </a>
                )}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary px-5 py-2.5"
                  >
                    Source code
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Block = ({ title, body }) => (
  <div>
    <h4 className="mb-1.5 font-extrabold">{title}</h4>
    <p className="leading-relaxed text-[var(--text-muted)]">{body}</p>
  </div>
);

export default ProjectModal;
