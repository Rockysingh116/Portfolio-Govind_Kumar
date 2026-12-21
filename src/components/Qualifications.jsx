import React from "react";
import { motion } from "framer-motion";

import SectionHeading from "./SectionHeading.jsx";
import {
  education as staticEducation,
  languages as staticLanguages,
} from "../data/portfolio.js";
import { useContent, useSiteContent } from "../hooks/useContent.js";

const Qualifications = () => {
  const { data: education } = useContent("education", staticEducation);
  const { data: site } = useSiteContent();
  const languages = site.languages ?? staticLanguages;

  return (
    <section id="qualifications" className="section surface-tint tone-teal">
      <div className="wrap">
        <SectionHeading>Education</SectionHeading>

        <ul>
          {education.map((item) => (
            <motion.li
              key={`${item.title}-${item.year}`}
              className="hairline grid gap-2 py-7 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-medium text-[var(--text)]">{item.year}</p>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-1 font-medium text-[var(--accent)]">
                  {item.institution}
                </p>
                <p className="mt-2 max-w-[65ch] leading-relaxed text-[var(--text-muted)]">
                  {item.description}
                </p>
              </div>
            </motion.li>
          ))}

          {languages?.length > 0 && (
            <li className="hairline grid gap-3 py-7 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
              <p className="font-medium text-[var(--text)]">Languages</p>
              <div className="flex flex-wrap gap-3">
                {languages.map((lang) => (
                  <span key={lang.name} className="chip px-4 py-1.5 text-sm">
                    {lang.name} · {lang.level}
                  </span>
                ))}
              </div>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
};

export default Qualifications;
