import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

const KEY = "theme-choice"; // also read in index.html, before first paint

/** Light/dark theme. Dark by default; a visitor's own choice is remembered. */
export function useTheme() {
  const [theme, setTheme] = useState(() =>
    localStorage.getItem(KEY) === "light" ? "light" : "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  /**
   * Switch theme. Given a click event, the new theme spreads out in a circle
   * from the button; without one, from the top right. Browsers without View
   * Transitions, and users who prefer reduced motion, get an instant switch.
   */
  const toggleTheme = (event) => {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    localStorage.setItem(KEY, next);
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(next);
      return;
    }

    const rect = event?.currentTarget?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
    const y = rect ? rect.top + rect.height / 2 : 40;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
      root.classList.toggle("dark", next === "dark");
    });
    transition.ready
      .then(() =>
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 550,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        )
      )
      .catch(() => {}); // skipped transition (e.g. a quick double click)
  };

  return { theme, toggleTheme };
}
