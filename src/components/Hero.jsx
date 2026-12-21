import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

import { personal as staticPersonal } from "../data/portfolio.js";
import { useSiteContent } from "../hooks/useContent.js";

const ease = [0.22, 1, 0.36, 1];

const WORDS = [
  "React",
  "Full-Stack",
  "Node.js",
  "Generative AI",
  "TypeScript",
  "Next.js",
  "Python",
  "Engineer",
  "REST APIs",
  "Problem Solver",
];

// Each row starts at a different word and drifts the other way.
const ROWS = [
  { start: 7, seconds: 95 },
  { start: 3, seconds: 120 },
  { start: 0, seconds: 80, lit: true },
  { start: 5, seconds: 110 },
  { start: 8, seconds: 100 },
];

const WordRow = ({ start, seconds, lit, reverse }) => {
  const words = [...WORDS.slice(start), ...WORDS.slice(0, start)];
  return (
    <div
      className={`word-row flex w-max ${
        lit ? "text-[var(--accent)]" : "text-[var(--ghost)]"
      }`}
      style={{
        animationDuration: `${seconds}s`,
        animationDirection: reverse ? "reverse" : "normal",
      }}
    >
      {[0, 1].map((copy) => (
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
  );
};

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
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden pb-14 pt-24"
    >
      <div className="relative w-full">
        <motion.div
          aria-hidden
          className="fade-sides select-none space-y-1 text-[2.4rem] font-extrabold uppercase leading-[1.15] tracking-tight md:text-[4.1rem]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          {ROWS.map((row, i) => (
            <WordRow key={row.start} {...row} reverse={i % 2 === 1} />
          ))}
        </motion.div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <motion.h1
            className="name-plate whitespace-nowrap bg-[var(--accent)] px-5 py-2 text-[1.75rem] font-black tracking-tight text-[var(--on-accent)] md:px-7 md:py-2.5 md:text-[2.6rem]"
            initial={{ opacity: 0, scaleX: 0.6 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
          >
            {personal.name}
          </motion.h1>
        </div>
      </div>

      <motion.div
        className="mt-12 flex flex-col items-center gap-8 px-5 text-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease }}
      >
        <p className="max-w-lg text-balance leading-relaxed text-[var(--text-muted)]">
          Software engineer building full-stack, AI-powered web applications.{" "}
          <span className="text-[var(--text)]">{personal.statusPill}.</span>
        </p>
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
      </motion.div>
    </section>
  );
};

export default Hero;
