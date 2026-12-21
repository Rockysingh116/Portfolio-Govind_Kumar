import React from "react";
import { Quote } from "lucide-react";

import SectionHeading from "./SectionHeading.jsx";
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
    className="card flex h-full flex-col rounded-2xl p-7"
  >
    <Quote
      className="mb-4 text-[var(--accent)]"
      size={26}
      strokeWidth={2.5}
    />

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
    <section id="testimonials" className="section surface-tint tone-teal">
      <div className="wrap">
        <SectionHeading
          subtitle="Don't just take my word for it — here's what teammates and mentors say."
        >
          Testimonials
        </SectionHeading>

        <div>
          <Carousel
            items={testimonials}
            getKey={(t, i) => `${t.name}-${i}`}
            perView={{ base: 1, md: 2, lg: 2 }}
            autoPlay
            interval={6000}
            ariaLabel="Testimonials carousel"
            renderItem={(t) => <TestimonialCard t={t} />}
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
