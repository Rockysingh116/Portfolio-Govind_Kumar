import React from "react";
import { MapPin, Code2, BarChart3, Users } from "lucide-react";
import { motion } from "framer-motion";

import SectionHeading from "./SectionHeading.jsx";
import BrandLogo from "./BrandLogo.jsx";
import { experience as staticExperience } from "../data/portfolio.js";
import { useContent } from "../hooks/useContent.js";

// Visual treatment per role type.
const tagStyles = {
  Engineering: {
    Icon: Code2,
    chip: "chip",
  },
  Data: {
    Icon: BarChart3,
    chip: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
  },
  People: {
    Icon: Users,
    chip: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
  },
};

const Experience = () => {
  const { data: experience } = useContent("experience", staticExperience);

  return (
    <section
      id="experience"
      className="section surface"
    >
      <div className="wrap">
        <SectionHeading
          subtitle="From talent acquisition to data analytics to software engineering — every step shaped how I build."
        >
          My Journey
        </SectionHeading>

        <ol>
          {experience.map((job, index) => {
            const { Icon, chip } = tagStyles[job.tag] ?? tagStyles.Engineering;
            return (
              <motion.li
                key={`${job.company}-${index}`}
                className="hairline grid gap-6 py-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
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
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${chip}`}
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
