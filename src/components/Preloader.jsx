import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LogoMark from "./LogoMark.jsx";

/**
 * A branded loading screen shown briefly on first paint, then fades out.
 * Draws the logo mark in as it waits.
 */
const Preloader = () => {
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Hide once the window has loaded (or after a max wait).
    const finish = () => setTimeout(() => setDone(true), 900);
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    const safety = setTimeout(() => setDone(true), 9000);
    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(safety);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)]"
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          <LogoMark size={96} animated aria-hidden />

          <motion.div
            className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-[var(--border)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              className="h-full rounded-full bg-[var(--accent)]"
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            />
          </motion.div>

          <motion.p
            className="mt-4 text-sm font-medium tracking-wide text-[var(--text-muted)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Crafting something great…
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
