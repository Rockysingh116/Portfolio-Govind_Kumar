import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import Section from "./Section.jsx";
import {
  about as staticAbout,
  personal as staticPersonal,
  stats as staticStats,
} from "../data/portfolio.js";
import { plain } from "../lib/display.js";
import { useSiteContent } from "../hooks/useContent.js";
import { useCountUp } from "../hooks/useCountUp.js";

const Stat = ({ stat, start }) => {
  const value = useCountUp(stat.value, start);
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="mt-1 text-sm text-[var(--text-muted)]">{stat.label}</dt>
      <dd className="text-3xl font-black tabular-nums tracking-tight md:text-4xl">
        {value}
        {stat.suffix}
      </dd>
    </div>
  );
};

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });
  const { data: site } = useSiteContent();
  const about = site.about ?? staticAbout;
  const personal = site.personal ?? staticPersonal;
  const stats = site.stats ?? staticStats;

  return (
    <Section
      id="about"
      label="My story"
      title="From hiring people to building software."
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
        <div className="max-w-2xl space-y-5 text-pretty font-light leading-[1.75] text-[var(--text-muted)]">
          {about.paragraphs.map((para) => (
            <p key={para}>{plain(para)}</p>
          ))}
        </div>

        <motion.figure
          className="dark group relative max-w-[340px] self-start overflow-hidden rounded-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={personal.photo ?? staticPersonal.photo}
            alt={personal.name}
            width={460}
            height={460}
            loading="lazy"
            className="aspect-square w-full object-cover grayscale transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
          />
          <figcaption className="card-shade absolute inset-x-0 bottom-0 p-4 pt-16 text-white">
            <p className="font-bold">{about.badgeRole}</p>
            <p className="mt-0.5 text-sm text-neutral-300">
              {personal.location}
            </p>
          </figcaption>
        </motion.figure>
      </div>

      <dl
        ref={ref}
        className="mt-14 grid grid-cols-2 gap-8 border-t border-[var(--border)] pt-9 md:grid-cols-4"
      >
        {stats.map((stat) => (
          <Stat key={stat.label} stat={stat} start={inView} />
        ))}
      </dl>
    </Section>
  );
};

export default About;
