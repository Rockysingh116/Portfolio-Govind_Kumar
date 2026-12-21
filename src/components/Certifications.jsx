import React from "react";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

import SectionHeading from "./SectionHeading.jsx";
import BrandLogo from "./BrandLogo.jsx";
import { certifications as staticCertifications } from "../data/portfolio.js";
import { toneAt } from "../lib/tones.js";
import { useContent } from "../hooks/useContent.js";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Certifications = () => {
  const { data: certifications } = useContent(
    "certifications",
    staticCertifications
  );

  if (!certifications?.length) return null;

  return (
    <section
      id="certifications"
      className="section surface tone-amber"
    >
      <div className="wrap">
        <SectionHeading
          subtitle="Always leveling up — credentials that back the skills."
        >
          Certifications
        </SectionHeading>

        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className={`card lift group flex items-start gap-5 rounded-2xl p-6 ${toneAt(index + 1)}`}
              variants={cardVariants}
            >
              <div className="flex-shrink-0">
                <BrandLogo name={cert.issuer} domain={cert.domain} size={48} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold leading-snug text-[var(--text)]">
                  {cert.title}
                </h3>
                <p className="text-sm font-medium text-[var(--accent)]">
                  {cert.issuer}
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {cert.year}
                </p>
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
                  >
                    View credential <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
