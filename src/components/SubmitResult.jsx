/* Animated outcome of a form submission: a drawn check (success) or cross (error).
   Used by the "Get in Touch" popup and the inline enquiry forms. */
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];
const DROPS = 10;

function Mark({ ok }) {
  const draw = (delay) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { pathLength: { delay, duration: 0.45, ease: EASE }, opacity: { delay, duration: 0.01 } },
  });
  return (
    <svg viewBox="0 0 52 52" className="m-result-mark" aria-hidden="true">
      {ok ? (
        <motion.path d="M15 27.5 L22.5 35 L38 18.5" {...draw(0.32)} />
      ) : (
        <>
          <motion.path d="M18 18 L34 34" {...draw(0.3)} />
          <motion.path d="M34 18 L18 34" {...draw(0.48)} />
        </>
      )}
    </svg>
  );
}

export default function SubmitResult({ type, title, message, titleId, primary, secondary }) {
  const ok = type === "success";
  const reduce = useReducedMotion();
  const primaryRef = useRef(null);

  // Move focus to the main action so keyboard and screen-reader users land on the result
  useEffect(() => {
    const t = setTimeout(() => primaryRef.current?.focus({ preventScroll: true }), 450);
    return () => clearTimeout(t);
  }, []);

  const rise = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: EASE },
  });

  return (
    <motion.div
      className={`m-result m-result-${type}`}
      role={ok ? "status" : "alert"}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <div className="m-result-badge">
        {ok && !reduce && (
          <>
            <motion.span
              className="m-result-ring"
              initial={{ scale: 0.6, opacity: 0.6 }}
              animate={{ scale: 1.9, opacity: 0 }}
              transition={{ delay: 0.25, duration: 1.1, ease: "easeOut" }}
            />
            <motion.span
              className="m-result-ring"
              initial={{ scale: 0.6, opacity: 0.45 }}
              animate={{ scale: 2.4, opacity: 0 }}
              transition={{ delay: 0.45, duration: 1.3, ease: "easeOut" }}
            />
            {Array.from({ length: DROPS }, (_, i) => {
              const a = (i / DROPS) * Math.PI * 2;
              const d = 58 + (i % 2) * 16;
              return (
                <motion.span
                  key={i}
                  className="m-result-drop"
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                  animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d, scale: [0, 1, 0.6], opacity: [1, 1, 0] }}
                  transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                />
              );
            })}
          </>
        )}
        <motion.div
          className="m-result-circle"
          initial={{ scale: 0, rotate: ok ? -60 : 0 }}
          animate={ok ? { scale: 1, rotate: 0 } : { scale: 1, x: [0, 0, -9, 9, -7, 7, -3, 3, 0] }}
          transition={
            ok
              ? { type: "spring", stiffness: 260, damping: 15 }
              : { scale: { type: "spring", stiffness: 260, damping: 15 }, x: { delay: 0.55, duration: 0.55 } }
          }
        >
          <Mark ok={ok} />
        </motion.div>
      </div>

      <motion.h3 id={titleId} {...rise(0.35)}>
        {title}
      </motion.h3>
      <motion.p {...rise(0.45)}>{message}</motion.p>

      <motion.div className="m-result-actions" {...rise(0.55)}>
        {primary && (
          <button ref={primaryRef} type="button" className="m-btn m-btn-primary" onClick={primary.onClick}>
            {primary.label}
          </button>
        )}
        {secondary && (
          <button type="button" className="m-btn m-btn-outline" onClick={secondary.onClick}>
            {secondary.label}
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}
