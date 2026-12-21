import React from "react";

import Section from "./Section.jsx";
import Carousel from "./Carousel.jsx";
import BrandLogo from "./BrandLogo.jsx";
import { testimonials as staticTestimonials } from "../data/portfolio.js";
import { useContent } from "../hooks/useContent.js";

// Starter entries ship with the name "Add a name". Never show those publicly;
// the section appears by itself once a real name is filled in.
const isReal = (t) => t.name?.trim() && !/^add a name$/i.test(t.name.trim());

const initials = (name) =>
  (name || "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const TestimonialCard = ({ t }) => (
  <blockquote
    className="card flex h-full flex-col p-7"
  >
    <p className="flex-1 leading-relaxed text-[var(--text)]">“{t.quote}”</p>

    <footer className="hairline mt-6 flex items-center gap-3 pt-5">
      {t.domain ? (
        <BrandLogo name={t.name} domain={t.domain} size={44} rounded="rounded-full" />
      ) : (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
          {initials(t.name)}
        </div>
      )}
      <div>
        <p className="font-semibold text-[var(--text)]">{t.name}</p>
        <p className="text-sm text-[var(--text-muted)]">{t.title}</p>
      </div>
    </footer>
  </blockquote>
);

const Testimonials = () => {
  const { data } = useContent("testimonials", staticTestimonials);
  const testimonials = (data || []).filter(isReal);

  if (!testimonials.length) return null;

  return (
    <Section id="testimonials" label="Testimonials" title="What people say.">
      <Carousel
        items={testimonials}
        getKey={(t, i) => `${t.name}-${i}`}
        perView={{ base: 1, md: 2, lg: 2 }}
        ariaLabel="Testimonials carousel"
        renderItem={(t) => <TestimonialCard t={t} />}
      />
    </Section>
  );
};

export default Testimonials;
