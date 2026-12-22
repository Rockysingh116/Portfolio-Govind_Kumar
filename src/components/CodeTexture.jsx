import React, { useMemo } from "react";

/**
 * A field of tiny monospace text built from `words` (a project's real tech
 * and highlights). Used as the artwork of projects without a screenshot and
 * as the layer that clears away to reveal one. Decorative.
 */
const CodeTexture = ({ words, className = "" }) => {
  const text = useMemo(() => {
    const list = words.filter(Boolean).map((w) => w.replace(/\s+/g, "_"));
    const marks = ["{}", "=>", "//", "::", "[]", "<>", "&&", "++"];
    let out = "";
    for (let i = 0; out.length < 5200 && list.length; i++) {
      out += list[(i * 7 + Math.floor(i / list.length)) % list.length];
      out += marks[(i * 5) % marks.length];
    }
    return out;
  }, [words]);

  return (
    <div
      aria-hidden
      className={`code-texture absolute inset-0 select-none overflow-hidden break-all font-mono text-[10px] leading-[13px] ${className}`}
    >
      {text}
    </div>
  );
};

export default CodeTexture;
