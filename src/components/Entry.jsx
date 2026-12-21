import React from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

/**
 * One full-width list row: small `meta` on the left, heavy title and
 * description, and a hairline below. With `children` it opens on click.
 */
const Entry = ({ meta, title, subtitle, body, open = false, children }) => {
  const head = (
    <>
      <p className="font-mono text-xs leading-relaxed text-[var(--text-muted)] md:pt-1.5">
        {meta}
      </p>
      <div className="min-w-0">
        <h3 className="text-lg font-extrabold leading-snug tracking-tight transition-colors group-hover:text-[var(--accent)] md:text-xl">
          {title}
        </h3>
        {subtitle && <p className="mt-1 text-sm">{subtitle}</p>}
        {body && (
          <p className="mt-2.5 max-w-2xl text-pretty text-[0.95rem] leading-relaxed text-[var(--text-muted)]">
            {body}
          </p>
        )}
      </div>
    </>
  );
  const cols =
    "grid gap-x-8 gap-y-2 md:grid-cols-[150px_minmax(0,1fr)_24px]";

  return (
    <motion.li
      className="border-b border-[var(--border)] first:border-t"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children ? (
        <details open={open} className="group/entry">
          <summary
            className={`group relative cursor-pointer list-none py-7 pr-10 md:pr-0 [&::-webkit-details-marker]:hidden ${cols}`}
          >
            {head}
            <Plus
              size={20}
              aria-hidden
              className="absolute right-0 top-7 text-[var(--text-muted)] transition duration-300 group-hover:text-[var(--accent)] group-open/entry:rotate-45 md:static md:mt-1"
            />
          </summary>
          <div className="pb-8 md:pl-[182px]">{children}</div>
        </details>
      ) : (
        <div className={`py-7 ${cols}`}>{head}</div>
      )}
    </motion.li>
  );
};

export default Entry;
