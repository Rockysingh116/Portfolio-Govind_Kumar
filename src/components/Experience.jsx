import React from "react";

import Section from "./Section.jsx";
import Entry from "./Entry.jsx";
import { experience as staticExperience } from "../data/portfolio.js";
import { useContent } from "../hooks/useContent.js";

const Experience = () => {
  const { data: experience } = useContent("experience", staticExperience);

  return (
    <Section id="experience" band label="Experience" title="Where I've worked.">
      <ol>
        {experience.map((job, i) => (
          <Entry
            key={`${job.company}-${i}`}
            meta={job.period}
            title={job.title}
            subtitle={[job.company, job.location].filter(Boolean).join(", ")}
            body={job.summary}
            open={i === 0}
          >
            {job.achievements?.length > 0 && (
              <ul className="max-w-3xl list-disc space-y-2.5 pl-4 text-[0.95rem] leading-relaxed text-[var(--text-muted)] marker:text-[var(--accent)]">
                {job.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </Entry>
        ))}
      </ol>
    </Section>
  );
};

export default Experience;
