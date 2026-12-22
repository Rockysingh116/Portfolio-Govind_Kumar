import React from "react";
import { motion } from "framer-motion";

/**
 * Page section: small label, heavy title, optional intro, then content.
 * `band` gives it the raised background, so neighbours alternate.
 */
const Section = ({ id, label, title, intro, band = false, children }) => (
  <section
    id={id}
    className={`section border-t border-[var(--border)] ${
      band ? "bg-[var(--bg-subtle)]" : ""
    }`}
  >
    <div className="wrap">
      <motion.header
        className="mb-9 md:mb-11"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="label mb-4">{label}</p>
        <h2 className="text-3xl font-black tracking-tight md:text-4xl">
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-2xl text-pretty font-light leading-relaxed text-[var(--text-muted)]">
            {intro}
          </p>
        )}
      </motion.header>
      {children}
    </div>
  </section>
);

export default Section;
