/* Hooks for scroll-linked effects (used by Parallax.jsx and Showcase.jsx). */
import { useRef, useSyncExternalStore } from "react";
import { useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/* ---------- Media query hook ---------- */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/* ---------- Move an element at a different speed than the page ----------
   speed > 0 drifts down (lags behind), speed < 0 drifts up (moves ahead).
   Value is the total travel in px while the element crosses the viewport. */
export function useParallax(speed = 60) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-speed / 2, speed / 2]);
  return { ref, y };
}

/* ---------- Pointer depth ----------
   Returns spring-smoothed pointer position (-0.5 … 0.5) and handlers to put on
   the element that should track the mouse. Inactive on touch screens. */
export function usePointerDepth(enabled = true) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 90, damping: 18, mass: 0.5 });
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduce = useReducedMotion();
  const on = enabled && fine && !reduce;
  const handlers = {
    onPointerMove: (e) => {
      if (!on) return;
      const r = e.currentTarget.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width - 0.5);
      my.set((e.clientY - r.top) / r.height - 0.5);
    },
    onPointerLeave: () => {
      mx.set(0);
      my.set(0);
    },
  };
  return { sx, sy, handlers };
}

/* ---------- Column drift for grids ----------
   Progress of a grid crossing the viewport; enabled on wide screens only,
   where the grid really has its declared number of columns. */
export function useDrift() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const wide = useMediaQuery("(min-width: 1025px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  return { ref, progress, enabled: wide && !reduce };
}
