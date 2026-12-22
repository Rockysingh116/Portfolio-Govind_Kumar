import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const KEY = "intro-seen";

/** Short intro: the initials fill with color, once per browser session. */
const Preloader = () => {
  const reduceMotion = useReducedMotion();
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem(KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        // Storage is blocked; the intro just plays again next time.
      }
      setShow(false);
    }, 900);
    return () => clearTimeout(timer);
  }, [show]);

  if (reduceMotion) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg)] text-7xl font-black tracking-tighter"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="relative">
            <span className="text-[var(--ghost)]">gk.</span>
            <motion.span
              className="absolute inset-0 text-[var(--accent)]"
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
            >
              gk.
            </motion.span>
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
