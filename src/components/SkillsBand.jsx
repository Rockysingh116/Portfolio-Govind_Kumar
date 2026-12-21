import React from "react";
import { skillCategories } from "../data/portfolio.js";

// The first two skills of each category, without notes in brackets.
const words = [
  ...new Set(
    skillCategories.flatMap((c) =>
      c.skills.slice(0, 2).map((s) => s.replace(/\s*\(.*\)/, ""))
    )
  ),
];
const dots = [
  "bg-[var(--vivid-amber)]",
  "bg-[var(--vivid-coral)]",
  "bg-[var(--vivid-teal)]",
];

/** A tilted, slowly scrolling band. Decorative: Skills lists the same items. */
const SkillsBand = () => (
  <div aria-hidden className="relative z-10 -my-7 overflow-hidden py-7">
    <div className="band -mx-4 -rotate-1 bg-[#3446c8] py-4 text-white">
      <div className="band-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {words.map((w, i) => (
              <span
                key={w}
                className="font-display flex items-center whitespace-nowrap text-xl font-semibold md:text-2xl"
              >
                {w}
                <span
                  className={`mx-6 h-3 w-3 md:mx-8 ${dots[i % dots.length]} ${
                    i % 2 ? "rounded-sm" : "rounded-full"
                  }`}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default SkillsBand;
