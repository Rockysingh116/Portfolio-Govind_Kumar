import React, { useMemo } from "react";
import { motion } from "framer-motion";

import CodeTexture from "./CodeTexture.jsx";
import { realImage } from "../lib/display.js";

/** Image card with the title over it. The whole card opens the details. */
const ProjectCard = ({ project, index, onOpen }) => {
  const image = realImage(project.image);
  const words = useMemo(
    () => [...(project.technologies || []), ...project.title.split(" ")],
    [project]
  );

  return (
    // `dark`: the card keeps its dark artwork in the light theme too.
    <motion.article
      className="dark group relative aspect-[3/2] overflow-hidden rounded-lg bg-[#1c1c1c] text-white"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {image ? (
        <>
          <img
            src={image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          {/* Text layer that clears to reveal the screenshot */}
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-[#1c1c1c]"
            initial={{ opacity: 1 }}
            whileInView={{ opacity: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.35 + index * 0.12 }}
          >
            <CodeTexture words={words} />
          </motion.div>
        </>
      ) : (
        <CodeTexture
          words={words}
          className="transition-colors duration-500 group-hover:text-[var(--accent)]"
        />
      )}

      <div className="card-shade absolute inset-x-0 bottom-0 p-5 pt-20">
        <h3 className="text-lg font-bold leading-snug tracking-tight">
          <button
            onClick={onOpen}
            className="text-left after:absolute after:inset-0 after:content-['']"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-1 text-sm text-neutral-300">
          {(project.technologies || []).slice(0, 3).join(", ")}
        </p>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
