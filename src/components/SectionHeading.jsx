import React from "react";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];
const word = {
  hidden: { y: "110%" },
  visible: { y: 0, transition: { duration: 0.6, ease } },
};

/**
 * Section title: words rise into place, then an underline draws itself in
 * the section's tone. `children` must be a plain string.
 */
const SectionHeading = ({ children, subtitle }) => (
  <motion.div
    className="mb-10 max-w-2xl md:mb-14"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.5 }}
    variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
  >
    <h2 className="text-3xl font-semibold tracking-tight text-[var(--text)] md:text-5xl">
      {children.split(" ").map((w, i) => (
        <React.Fragment key={i}>
          {i > 0 && " "}
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span className="inline-block" variants={word}>
              {w}
            </motion.span>
          </span>
        </React.Fragment>
      ))}
    </h2>
    <svg
      viewBox="0 0 160 12"
      className="mt-1 h-3 w-32 text-[var(--accent)] md:w-40"
      fill="none"
      aria-hidden
    >
      <motion.path
        d="M3 8 C 28 1, 44 1, 62 6 S 104 12, 122 6 S 146 2, 157 5"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: { duration: 0.8, delay: 0.25, ease },
          },
        }}
      />
    </svg>
    {subtitle && (
      <motion.p
        className="mt-4 text-pretty text-lg leading-relaxed text-[var(--text-muted)]"
        variants={{
          hidden: { opacity: 0, y: 12 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
        }}
      >
        {subtitle}
      </motion.p>
    )}
  </motion.div>
);

export default SectionHeading;
