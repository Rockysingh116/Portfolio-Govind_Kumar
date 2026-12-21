import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

import { personal as staticPersonal } from "../data/portfolio.js";
import { useSiteContent } from "../hooks/useContent.js";

const ease = [0.22, 1, 0.36, 1];

// Faint words above and below the name. Every row has its own words, so rows
// can never line up on the same one.
const ROWS_ABOVE = [
  { seconds: 75, words: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux"] },
  { seconds: 90, reverse: true, words: ["Generative AI", "OpenAI API", "Python", "LLM Integration"] },
];
const ROWS_BELOW = [
  { seconds: 85, words: ["Full-Stack", "Node.js", "REST APIs", "MongoDB", "Express.js"] },
  { seconds: 95, reverse: true, words: ["Docker", "AWS", "GitHub Actions", "Micro-frontends"] },
];

const WordRows = ({ rows }) => (
  <motion.div
    aria-hidden
    className="fade-sides w-full select-none space-y-1 text-[2.1rem] font-extrabold uppercase leading-[1.15] tracking-tight text-[var(--ghost)] md:text-[min(3.75rem,7svh)]"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.2, delay: 0.2 }}
  >
    {rows.map(({ words, seconds, reverse }) => (
      <div
        key={words[0]}
        className="word-row flex w-max"
        style={{
          animationDuration: `${seconds}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {/* Four copies: the loop moves by half, and two always fill the screen */}
        {[0, 1, 2, 3].map((copy) => (
          <span key={copy} className="flex shrink-0">
            {words.map((w) => (
              <span key={w} className="whitespace-nowrap">
                {w}
                <span className="mx-[0.35em]">·</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    ))}
  </motion.div>
);

const Hero = () => {
  const { data: site } = useSiteContent();
  const personal = site.personal ?? staticPersonal;

  const socials = [
    { href: personal.socials.github, Icon: Github, label: "GitHub" },
    { href: personal.socials.linkedin, Icon: Linkedin, label: "LinkedIn" },
    { href: `mailto:${personal.email}`, Icon: Mail, label: "Email" },
  ];

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden pb-10 pt-24 md:pt-20"
    >
      <WordRows rows={ROWS_ABOVE} />
      <h1 className="overflow-hidden whitespace-nowrap px-4 py-[0.12em] text-[11.6vw] font-black leading-[1.1] tracking-[-0.04em] md:text-[min(10.2vw,16svh,9rem)]">
        <motion.span
          className="block"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          {personal.name}
          <span className="text-[var(--accent)]">.</span>
        </motion.span>
      </h1>
      <WordRows rows={ROWS_BELOW} />

      <motion.div
        className="mt-12 flex flex-col items-center gap-8 px-5 md:mt-[min(3rem,5svh)] md:gap-[min(2rem,4svh)] text-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease }}
      >
        <p className="max-w-lg text-balance leading-relaxed text-[var(--text-muted)]">
          Software engineer building full-stack, AI-powered web applications.{" "}
          <span className="text-[var(--text)]">{personal.statusPill}.</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-6">
          <div className="flex gap-3">
            <a href="#projects" className="btn-primary px-6 py-3 text-sm">
              See my work
            </a>
            <a
              href={personal.resumeUrl}
              download="GOVIND_KUMAR.pdf"
              className="btn-secondary px-6 py-3 text-sm"
            >
              Resume
            </a>
          </div>
          <div className="flex gap-2">
            {socials.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
