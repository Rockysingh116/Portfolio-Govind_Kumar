import React from "react";
import { personal } from "../data/portfolio.js";

/**
 * Brand logo: a "GK" monogram mark next to the brand name.
 */
const Logo = ({ showName = true, size = 36 }) => (
  <span className="flex items-center gap-2.5">
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      role="img"
      aria-label={`${personal.brand} logo`}
      className="flex-shrink-0"
    >
      <rect x="16" y="16" width="480" height="480" rx="112" fill="var(--accent)" />
      <g
        fill="none"
        stroke="var(--on-accent)"
        strokeWidth="34"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M236 186 A80 80 0 1 0 236 326 L236 262 L190 262" />
        <path d="M300 160 L300 352" />
        <path d="M382 160 L302 256 L382 352" />
      </g>
    </svg>
    {showName && (
      <span className="text-xl font-semibold tracking-tight text-[var(--text)]">{`{${personal.brand}}`}</span>
    )}
  </span>
);

export default Logo;
