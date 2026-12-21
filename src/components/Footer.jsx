import React from "react";
import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

import Logo from "./Logo.jsx";
import { personal } from "../data/portfolio.js";
import { toneAt } from "../lib/tones.js";

const socials = [
  { href: personal.socials.github, Icon: Github, label: "GitHub" },
  { href: personal.socials.linkedin, Icon: Linkedin, label: "LinkedIn" },
  { href: `mailto:${personal.email}`, Icon: Mail, label: "Email" },
];

/** Always dark: the `dark` class re-points every color variable inside it. */
const Footer = ({ links, onNavigate }) => (
  <footer className="dark overflow-hidden bg-[var(--bg)] text-[var(--text)]">
    <div className="wrap pb-10 pt-16 md:pt-20">
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <Logo size={44} />

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-4">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => onNavigate(l.id)}
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex gap-3">
          {socials.map(({ href, Icon, label }, i) => (
            <li key={label} className={toneAt(i + 1)}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] transition duration-200 hover:-translate-y-1 hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
              >
                <Icon size={20} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Oversized name; each letter lights up on hover */}
      <motion.p
        aria-hidden
        className="font-display mt-16 flex select-none justify-between text-[16.5vw] font-bold leading-none tracking-tighter xl:text-[13.25rem]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
      >
        {[...personal.brand].map((ch, i) => (
          <motion.span
            key={i}
            className={`transition-colors duration-200 hover:text-[var(--accent)] ${toneAt(i)}`}
            variants={{
              hidden: { y: "60%", opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { type: "spring", stiffness: 200, damping: 18 },
              },
            }}
          >
            {ch}
          </motion.span>
        ))}
      </motion.p>

      <div className="hairline mt-10 flex items-center justify-between gap-6 pt-6 text-sm text-[var(--text-muted)]">
        <p>
          &copy; {new Date().getFullYear()} {personal.name}. All rights reserved.
        </p>
        <button
          onClick={() => onNavigate("hero")}
          className="group flex shrink-0 items-center gap-2 transition-colors hover:text-[var(--text)]"
        >
          Back to top
          <ArrowUp
            size={16}
            className="transition-transform group-hover:-translate-y-1"
          />
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
