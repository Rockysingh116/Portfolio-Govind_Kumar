import React from "react";
import { personal } from "../data/portfolio.js";

/** Wordmark: the full name in the heaviest weight, with an accent dot. */
const Logo = () => (
  <span className="text-lg font-black tracking-tight text-[var(--text)]">
    {personal.name}
    <span className="text-[var(--accent)]">.</span>
  </span>
);

export default Logo;
