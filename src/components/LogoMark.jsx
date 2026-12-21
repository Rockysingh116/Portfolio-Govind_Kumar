import React from "react";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

/**
 * The brand mark: a white "G" on an indigo tile, with a coral tile offset
 * behind it (the same flat shadow the cards use) and an amber dot.
 * Keep in sync with public/Logo.svg.
 * `animated` builds it up once (used by the loading screen).
 */
const LogoMark = ({ size = 36, animated = false, ...rest }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    className="shrink-0"
    initial={animated ? "hidden" : false}
    animate="visible"
    {...rest}
  >
    <g className="logo-back">
      <motion.rect
        x="2"
        y="10"
        width="52"
        height="52"
        rx="14"
        fill="var(--vivid-coral)"
        variants={{
          hidden: { x: 8, y: -8 },
          visible: { x: 0, y: 0, transition: { duration: 0.5, delay: 0.5, ease } },
        }}
      />
    </g>
    <rect x="10" y="2" width="52" height="52" rx="14" fill="#3446c8" />
    <motion.path
      d="M38.9 14.3 A14 14 0 1 0 50 28 H36"
      stroke="#ffffff"
      strokeWidth="7"
      variants={{
        hidden: { pathLength: 0 },
        visible: { pathLength: 1, transition: { duration: 0.6, ease } },
      }}
    />
    <g className="logo-dot">
      <motion.circle
        cx="47.2"
        cy="18.6"
        r="3.8"
        fill="var(--vivid-amber)"
        variants={{
          hidden: { scale: 0 },
          visible: {
            scale: 1,
            transition: { type: "spring", stiffness: 400, damping: 12, delay: 0.6 },
          },
        }}
      />
    </g>
  </motion.svg>
);

export default LogoMark;
