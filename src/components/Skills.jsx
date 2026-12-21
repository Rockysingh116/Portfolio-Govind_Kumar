import React from "react";
import {
  LayoutDashboard,
  Palette,
  Workflow,
  Server,
  Database,
  Code2,
  BrainCircuit,
  Boxes,
  FlaskConical,
  Cloud,
  ShieldCheck,
} from "lucide-react";

import SectionHeading from "./SectionHeading.jsx";
import RevealGroup, { RevealItem } from "./motion/RevealGroup.jsx";
import { skillCategories } from "../data/portfolio.js";
import { toneAt } from "../lib/tones.js";
import { resolveTech } from "../data/techStack.js";

// Modern lucide icons for each category (no more emojis).
const catIcon = {
  LayoutDashboard,
  Palette,
  Workflow,
  Server,
  Database,
  Code2,
  BrainCircuit,
  Boxes,
  FlaskConical,
  Cloud,
  ShieldCheck,
};

const Skills = () => (
  <section id="skills" className="section surface tone-teal">
    <div className="wrap">
      <SectionHeading subtitle="A battle-tested toolkit spanning frontend, backend, data, and AI — the arsenal I reach for to ship real products.">
        My Tech Arsenal
      </SectionHeading>

      <RevealGroup
        className="grid grid-cols-1 gap-x-16 md:grid-cols-2"
        stagger={0.05}
        amount={0.05}
      >
        {skillCategories.map((category, i) => {
          const Icon = catIcon[category.icon] ?? LayoutDashboard;
          return (
            <RevealItem key={category.title} className={`hairline py-7 ${toneAt(i)}`}>
              <h3 className="mb-4 flex items-center gap-2.5 text-lg font-semibold text-[var(--text)]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon size={19} />
                </span>
                {category.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => {
                  const entry = resolveTech(skill);
                  return (
                    <li
                      key={skill}
                      className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 text-sm text-[var(--text)] transition duration-200 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                    >
                      {entry && (
                        <span
                          className={`flex h-5 w-5 items-center justify-center ${
                            entry.dark ? "rounded p-0.5 dark:bg-gray-200" : ""
                          }`}
                        >
                          <img
                            src={entry.logo}
                            alt=""
                            className="h-full w-full object-contain"
                            loading="lazy"
                          />
                        </span>
                      )}
                      {skill}
                    </li>
                  );
                })}
              </ul>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </div>
  </section>
);

export default Skills;
