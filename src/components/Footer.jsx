import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

import Logo from "./Logo.jsx";
import { personal } from "../data/portfolio.js";

const socials = [
  { href: personal.socials.github, Icon: Github, label: "GitHub" },
  { href: personal.socials.linkedin, Icon: Linkedin, label: "LinkedIn" },
  { href: `mailto:${personal.email}`, Icon: Mail, label: "Email" },
];

const Footer = ({ links, onNavigate }) => (
  <footer className="border-t border-[var(--border)] bg-[var(--bg-subtle)]">
    <div className="wrap py-12">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:gap-20">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
            Software engineer from Kolkata, India, building full-stack and
            AI-powered web applications.
          </p>
          <div className="-ml-2.5 mt-4 flex">
            {socials.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-16 gap-y-3 text-sm">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => onNavigate(l.id)}
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mt-10 border-t border-[var(--border)] pt-6 text-sm text-[var(--text-muted)]">
        © {new Date().getFullYear()} {personal.name}. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
