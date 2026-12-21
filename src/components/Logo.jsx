import React from "react";
import { personal } from "../data/portfolio.js";
import LogoMark from "./LogoMark.jsx";

/** Brand logo: the "G" mark next to the brand name in code braces. */
const Logo = ({ showName = true, size = 36 }) => (
  <span className="logo flex items-center gap-2.5">
    <LogoMark size={size} role="img" aria-label={`${personal.brand} logo`} />
    {showName && (
      <span className="font-display text-xl font-bold tracking-tight text-[var(--text)]">
        <span className="tone-coral text-[var(--accent)]">{"{"}</span>
        {personal.brand}
        <span className="tone-coral text-[var(--accent)]">{"}"}</span>
      </span>
    )}
  </span>
);

export default Logo;
