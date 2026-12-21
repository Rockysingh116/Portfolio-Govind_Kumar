import React from "react";

/** Keeps some height while a lazily loaded section arrives. */
const SectionFallback = () => <div className="min-h-[40vh]" aria-hidden />;

export default SectionFallback;
