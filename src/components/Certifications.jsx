import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import Section from "./Section.jsx";
import BrandLogo from "./BrandLogo.jsx";
import { certifications as staticCertifications } from "../data/portfolio.js";
import { useContent } from "../hooks/useContent.js";

const Certifications = () => {
  const { data: certifications } = useContent(
    "certifications",
    staticCertifications
  );

  if (!certifications?.length) return null;

  return (
    <Section
      id="certifications"
      band
      label="Certifications"
      title="What I've earned."
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {certifications.map((cert, i) => (
          <motion.li
            key={cert.title}
            className="card flex items-start gap-4 p-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
          >
            <span className="shrink-0">
              <BrandLogo
                name={cert.issuer}
                domain={cert.domain}
                size={44}
                rounded="rounded-md"
              />
            </span>
            <div>
              <h3 className="font-extrabold leading-snug tracking-tight">
                {cert.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {[cert.issuer, cert.year].filter(Boolean).join(", ")}
              </p>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View credential: ${cert.title}`}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)]"
                >
                  View credential <ArrowUpRight size={15} aria-hidden />
                </a>
              )}
            </div>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
};

export default Certifications;
