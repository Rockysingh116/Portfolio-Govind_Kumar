import React from "react";

import Section from "./Section.jsx";
import Entry from "./Entry.jsx";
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
    <Section id="qualifications" label="Education" title="Where I studied.">
      <ul>
        {education.map((item) => (
          <Entry
            key={`${item.title}-${item.year}`}
            meta={item.year}
            title={item.title}
            subtitle={item.institution}
            body={item.description}
          />
        ))}
        {languages?.length > 0 && (
          <Entry
            meta="Languages"
            title={languages.map((l) => l.name).join(", ")}
            body={languages.map((l) => `${l.name}: ${l.level}`).join(". ")}
          />
        )}
      </ul>
    </Section>
  );
};

export default Qualifications;
