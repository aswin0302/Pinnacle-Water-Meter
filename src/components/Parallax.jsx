/* Scroll-linked (parallax) building blocks.
   All effects switch off when the visitor prefers reduced motion. */
import { useRef } from "react";
import { useParallax } from "./parallaxHooks";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function ParallaxLayer({ speed = 60, className, children, ...rest }) {
  const { ref, y } = useParallax(speed);
  return (
    <motion.div ref={ref} className={className} style={{ y }} {...rest}>
      {children}
    </motion.div>
  );
}

/* ---------- Image that moves inside its frame ----------
   The image is oversized (see .m-par-img) and slides as the frame scrolls by,
   so the frame stays put while the photo drifts behind it. */
export function ParallaxImg({ src, alt = "", amount = 10, className = "", ...rest }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : [`-${amount}%`, `${amount}%`]);
  // translateY % is relative to the image's own (oversized) height, so the
  // overscan must be amount / (1 - 2 * amount) of the frame on each side.
  const k = reduce ? 0 : amount / 100;
  const over = (k / (1 - 2 * k)) * 100;
  return (
    <motion.img
      ref={ref}
      src={src}
      alt={alt}
      className={`m-par-img ${className}`}
      style={{ y, top: `-${over}%`, height: `${100 + 2 * over}%` }}
      {...rest}
    />
  );
}

/* ---------- Statement text that lights up word by word ---------- */
function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <span className="m-scroll-word">
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </span>
  );
}

export function ScrollText({ text, highlight = [], className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={`m-scroll-text ${className}`}>
      {words.map((w, i) => {
        const cls = highlight.includes(w.replace(/[.,]/g, "")) ? "m-scroll-hl" : undefined;
        if (reduce) return <span key={i} className={cls}>{w} </span>;
        const start = i / words.length;
        return (
          <span key={i} className={cls}>
            <Word progress={scrollYProgress} range={[start, start + 1 / words.length]}>{w}</Word>
          </span>
        );
      })}
    </p>
  );
}

/* ---------- One grid cell that drifts with its column ----------
   Columns further right travel further, so a grid fans out while entering and
   leaving the screen and lines up exactly when centred. */
export function Drift({ progress, col = 0, step = 44, enabled = true, children }) {
  const travel = enabled ? col * step : 0;
  const y = useTransform(progress, [0, 1], [travel / 2, -travel / 2]);
  return (
    <motion.div className="m-drift" style={{ y }}>
      {children}
    </motion.div>
  );
}
