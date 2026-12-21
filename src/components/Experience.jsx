import React, { useRef } from "react";
import { MapPin, Code2, BarChart3, Users } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";

import SectionHeading from "./SectionHeading.jsx";
import BrandLogo from "./BrandLogo.jsx";
import { experience as staticExperience } from "../data/portfolio.js";
import { useContent } from "../hooks/useContent.js";

// Icon and color tone per role type.
const tagStyles = {
  Engineering: { Icon: Code2, tone: "tone-indigo" },
  Data: { Icon: BarChart3, tone: "tone-teal" },
  People: { Icon: Users, tone: "tone-coral" },
};

const Experience = () => {
  const { data: experience } = useContent("experience", staticExperience);
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 65%", "end 65%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section
      id="experience"
      className="section surface tone-amber"
    >
      <div className="wrap">
        <SectionHeading
          subtitle="From talent acquisition to data analytics to software engineering — every step shaped how I build."
        >
          My Journey
        </SectionHeading>

        <ol ref={listRef} className="relative">
          {/* Timeline between the date and detail columns; fills on scroll */}
          <li
            aria-hidden
            className="absolute bottom-0 left-[263px] top-0 hidden w-0.5 bg-[var(--border)] lg:block"
          >
            <motion.span
              className="block h-full w-full origin-top bg-[var(--accent)]"
              style={{ scaleY: progress }}
            />
          </li>
          {experience.map((job, index) => {
            const { Icon, tone } = tagStyles[job.tag] ?? tagStyles.Engineering;
            return (
              <motion.li
                key={`${job.company}-${index}`}
                className={`hairline relative grid gap-6 py-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 ${tone}`}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.span
                  aria-hidden
                  className="absolute left-[256px] top-12 hidden h-4 w-4 rounded-full border-4 border-[var(--bg)] bg-[var(--accent)] outline outline-2 outline-[var(--accent)] lg:block"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.3 }}
                />
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--text-muted)] lg:flex-col lg:items-start">
                  <p className="text-base font-medium text-[var(--text)]">
                    {job.period}
                  </p>
                  {job.location && (
                    <p className="flex items-center gap-1.5">
                      <MapPin size={14} className="shrink-0" /> {job.location}
                    </p>
                  )}
                  {job.tag && (
                    <span
                      className="chip inline-flex items-center gap-1.5 px-3 py-1 text-xs"
                    >
                      <Icon size={13} /> {job.tag}
                    </span>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-4">
                    <div className="shrink-0">
                      <BrandLogo name={job.company} domain={job.domain} size={48} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-[var(--text)]">
                        {job.title}
                      </h3>
                      <p className="font-medium text-[var(--accent)]">
                        {job.company}
                      </p>
                    </div>
                  </div>

                  {job.summary && (
                    <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-[var(--text)]">
                      {job.summary}
                    </p>
                  )}

                  <ul className="mt-5 grid list-disc gap-x-12 gap-y-2.5 pl-4 leading-relaxed text-[var(--text-muted)] marker:text-[var(--accent)] md:grid-cols-2">
                    {(job.achievements || []).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
