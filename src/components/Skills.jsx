import React from "react";

import Section from "./Section.jsx";
import RevealGroup, { RevealItem } from "./motion/RevealGroup.jsx";
import { skillCategories } from "../data/portfolio.js";

const Skills = () => (
  <Section id="skills" label="Toolkit" title="What I work with.">
    <RevealGroup
      as="ul"
      stagger={0.04}
      amount={0.05}
      className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3"
    >
      {skillCategories.map((category) => (
        <RevealItem
          as="li"
          key={category.title}
          className="group border-t border-[var(--border)] py-6"
        >
          <h3 className="font-extrabold tracking-tight transition-colors group-hover:text-[var(--accent)]">
            {category.title}
          </h3>
          <p className="mt-2 text-pretty text-[0.95rem] leading-relaxed text-[var(--text-muted)]">
            {category.skills.join(", ")}
          </p>
        </RevealItem>
      ))}
    </RevealGroup>
  </Section>
);

export default Skills;
