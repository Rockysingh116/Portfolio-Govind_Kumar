import React, { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/** One shape: drifts on a slow loop and shifts with the pointer. */
const Shape = ({ x, y, depth, duration, className, style, children }) => {
  const tx = useTransform(x, (v) => v * depth);
  const ty = useTransform(y, (v) => v * depth);
  return (
    <motion.div style={{ x: tx, y: ty }} className={`absolute ${className}`}>
      <motion.div
        className="h-full w-full"
        style={style}
        animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

/**
 * Colorful shapes that sit behind the hero portrait. Decorative only.
 * The parent must be `relative`; the portrait goes above with z-10.
 */
const FloatingShapes = () => {
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 60, damping: 18 });
  const y = useSpring(py, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e) => {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduceMotion, px, py]);

  const shared = { x, y };
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <Shape
        {...shared}
        depth={-18}
        duration={9}
        className="-bottom-5 -left-5 h-3/5 w-3/5"
        style={{ background: "var(--vivid-amber)", borderRadius: "1.5rem" }}
      />
      <Shape
        {...shared}
        depth={30}
        duration={7}
        className="-right-9 -top-9 h-36 w-36"
        style={{ background: "var(--vivid-coral)", borderRadius: "9999px" }}
      />
      <Shape
        {...shared}
        depth={-40}
        duration={8}
        className="-bottom-10 -right-8 h-28 w-28"
        style={{
          border: "16px solid var(--vivid-teal)",
          borderRadius: "9999px",
        }}
      />
      <Shape
        {...shared}
        depth={48}
        duration={6}
        className="-left-8 top-8 h-16 w-16"
        style={{ background: "var(--vivid-indigo)", borderRadius: "1rem" }}
      />
    </div>
  );
};

export default FloatingShapes;
