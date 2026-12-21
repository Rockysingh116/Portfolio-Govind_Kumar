import React from "react";
import { motion } from "framer-motion";

/** Section title with an optional short subtitle, aligned to the page edge. */
const SectionHeading = ({ children, subtitle }) => (
  <motion.div
    className="mb-10 max-w-2xl md:mb-14"
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.6 }}
    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
  >
    <h2 className="text-3xl font-semibold tracking-tight text-[var(--text)] md:text-5xl">
      {children}
    </h2>
    {subtitle && (
      <p className="mt-4 text-pretty text-lg leading-relaxed text-[var(--text-muted)]">
        {subtitle}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
