/* Shared building blocks for every page (styles in modern.css, m-* classes). */
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Drift, ParallaxImg, ParallaxLayer } from "./Parallax";
import { useDrift, usePointerDepth } from "./parallaxHooks";
import { ArrowUpRight, ChevronRight, CheckCircle2, Plus } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

/* ---------- Reveal on scroll ---------- */
export function Reveal({ as = "div", delay = 0, y = 26, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---------- Smart link: internal routes, hashes, or external ---------- */
export function SmartLink({ to, className, children, ...rest }) {
  if (/^(https?:|mailto:|tel:|#)/.test(to)) {
    return <a href={to} className={className} {...rest}>{children}</a>;
  }
  return <Link to={to} className={className} {...rest}>{children}</Link>;
}

/* ---------- Button ---------- */
export function Button({ to, variant = "primary", icon: Icon = ArrowUpRight, children, className = "" }) {
  return (
    <SmartLink to={to} className={`m-btn m-btn-${variant} ${className}`}>
      {children}
      {Icon && <Icon size={17} />}
    </SmartLink>
  );
}

/* ---------- Section wrapper ---------- */
export function Section({ tone = "white", id, className = "", children }) {
  const toneClass = { white: "", tint: " m-section-tint", dark: " m-section-dark" }[tone];
  return (
    <section id={id} className={`m-section${toneClass} ${className}`}>
      <div className="m-container">{children}</div>
    </section>
  );
}

/* ---------- Section heading ---------- */
export function SectionHead({ eyebrow, title, lead, split = false, center = false, light = false, children }) {
  const eyebrowEl = eyebrow && <span className={`m-eyebrow${light ? " m-eyebrow-light" : ""}`}>{eyebrow}</span>;
  if (split) {
    return (
      <Reveal className="m-section-head m-head-split">
        <div>
          {eyebrowEl}
          <h2 className="m-title">{title}</h2>
        </div>
        <div>
          {lead && <p className="m-lead">{lead}</p>}
          {children}
        </div>
      </Reveal>
    );
  }
  return (
    <Reveal className={`m-section-head${center ? " m-head-center" : ""}`}>
      {eyebrowEl}
      <h2 className="m-title">{title}</h2>
      {lead && <p className="m-lead">{lead}</p>}
      {children}
    </Reveal>
  );
}

/* Title helper: "Plain text" + highlighted gradient part */
export function T({ children, hl }) {
  return (
    <>
      {children}
      {hl && (
        <>
          {" "}
          <span className="m-gradient-text">{hl}</span>
        </>
      )}
    </>
  );
}

/* ---------- Inner-page hero ---------- */
export function PageHero({ crumbs = [], eyebrow, title, lead, actions = [], points = [], stats = [], visual }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const m = reduce ? 0 : 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });
  // Layers leave at different speeds: background slowest, copy lags, visual rises
  const bgY = useTransform(p, [0, 1], [0, 170 * m]);
  const copyY = useTransform(p, [0, 1], [0, 130 * m]);
  const copyOpacity = useTransform(p, [0, 0.75], [1, reduce ? 1 : 0]);
  const visualY = useTransform(p, [0, 1], [0, -60 * m]);
  const visualScale = useTransform(p, [0, 1], [1, 1 + 0.06 * m]);
  // Mouse depth (desktop)
  const { sx, sy, handlers } = usePointerDepth();
  const bgX = useTransform(sx, (v) => v * -26);
  const bgPY = useTransform(sy, (v) => v * -26);
  const bgYAll = useTransform([bgY, bgPY], ([a, b]) => a + b);
  const tiltY = useTransform(sx, (v) => v * 10);
  const tiltX = useTransform(sy, (v) => v * -8);
  return (
    <section className="m-page-hero" ref={ref} {...handlers}>
      <motion.div className="m-page-hero-bg" style={{ x: bgX, y: bgYAll }} aria-hidden="true" />
      <div className="m-container m-page-hero-inner">
        <motion.div className="m-page-hero-copy" style={{ y: copyY, opacity: copyOpacity }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {crumbs.length > 0 && (
            <nav className="m-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              {crumbs.map((c, i) => (
                <span key={c.label}>
                  <ChevronRight size={14} aria-hidden="true" />
                  {c.to && i < crumbs.length - 1 ? (
                    <Link to={c.to}>{c.label}</Link>
                  ) : (
                    <span aria-current={i === crumbs.length - 1 ? "page" : undefined}>{c.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && (
            <span className="m-pill m-pill-light">
              <span className="m-pill-dot" />
              {eyebrow}
            </span>
          )}
          <h1>{title}</h1>
          {lead && <p className="m-page-hero-lead">{lead}</p>}

          {actions.length > 0 && (
            <div className="m-hero-actions">
              {actions.map((a, i) => (
                <Button key={a.label} to={a.to} variant={i === 0 ? "primary" : "outline"} icon={i === 0 ? ArrowUpRight : null}>
                  {a.label}
                </Button>
              ))}
            </div>
          )}

          {points.length > 0 && (
            <ul className="m-hero-points">
              {points.map((p) => (
                <li key={p}><CheckCircle2 size={17} /> {p}</li>
              ))}
            </ul>
          )}

          {stats.length > 0 && (
            <dl className="m-hero-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </motion.div>
        </motion.div>

        {visual && (
          <motion.div className="m-page-hero-visual" style={{ y: visualY, scale: visualScale }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            >
              <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1100 }}>
                {visual}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

/* Photo frame with floating glass chip; the photo drifts inside the frame */
export function PhotoVisual({ src, alt, chip }) {
  return (
    <div className="m-photo">
      <div className="m-photo-frame">
        <ParallaxImg src={`${import.meta.env.BASE_URL}${src}`} alt={alt} amount={8} />
      </div>
      {chip && (
        <ParallaxLayer speed={-90} className="m-photo-chip">
          <GlassChip {...chip} />
        </ParallaxLayer>
      )}
    </div>
  );
}

/* Product image on a glowing stage; product, glow and chip move at different depths */
export function ProductVisual({ src, alt, chip }) {
  return (
    <div className="m-product-stage">
      <ParallaxLayer speed={50} className="m-product-glow" aria-hidden="true" />
      <ParallaxLayer speed={-70} className="m-product-layer">
        <img src={`${import.meta.env.BASE_URL}${src}`} alt={alt} />
      </ParallaxLayer>
      {chip && (
        <ParallaxLayer speed={-130} className="m-product-chip">
          <GlassChip {...chip} />
        </ParallaxLayer>
      )}
    </div>
  );
}

export function GlassChip({ icon: Icon, title, text }) {
  return (
    <div className="m-glass-chip">
      {Icon && <span className="m-glass-chip-icon"><Icon size={18} /></span>}
      <span>
        <strong>{title}</strong>
        {text && <small>{text}</small>}
      </span>
    </div>
  );
}

/* ---------- Card grid (icon cards) ---------- */
export function CardGrid({ items, cols = 3, numbered = true, dark = false }) {
  const { ref: driftRef, progress: driftProgress, enabled: driftOn } = useDrift();
  return (
    <div ref={driftRef} className={`m-cards m-cols-${cols}${dark ? " m-cards-dark" : ""}`}>
      {items.map(({ icon: Icon, title, text, tag, link }, i) => (
        <Drift key={title} progress={driftProgress} col={i % cols} enabled={driftOn && cols > 1}>
        <Reveal as="article" className="m-card" delay={(i % cols) * 0.07}>
          <div className="m-card-top">
            {Icon && <span className="m-icon"><Icon size={22} /></span>}
            {numbered && <span className="m-card-num">{String(i + 1).padStart(2, "0")}</span>}
          </div>
          {tag && <span className="m-card-tag">{tag}</span>}
          <h3>{title}</h3>
          <p>{text}</p>
          {link && (
            <SmartLink to={link.to} className="m-link m-card-link">
              {link.label} <ArrowUpRight size={16} />
            </SmartLink>
          )}
        </Reveal>
        </Drift>
      ))}
    </div>
  );
}

/* ---------- Numbered rows (benefits / lists) ---------- */
export function NumberList({ items, cols = 2 }) {
  return (
    <div className={`m-numlist m-cols-${cols}`}>
      {items.map(({ title, text, icon: Icon }, i) => (
        <Reveal key={title} className="m-numitem" delay={(i % cols) * 0.08}>
          <span className="m-numitem-n">{Icon ? <Icon size={20} /> : String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Step flow (connected process) ---------- */
export function StepFlow({ items, dark = false }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.35"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <ol ref={ref} className={`m-flow m-flow-${items.length}${dark ? " m-flow-dark" : ""}`}>
      {/* Line that draws itself between the steps as the section scrolls in */}
      <motion.li className="m-flow-line" aria-hidden="true" style={{ scaleX: reduce ? 1 : line }} />
      {items.map(({ icon: Icon, title, text }, i) => (
        <Reveal as="li" key={title} className="m-flow-step" delay={i * 0.1}>
          <div className="m-flow-marker">
            <span className="m-flow-icon">{Icon ? <Icon size={22} /> : i + 1}</span>
          </div>
          <span className="m-flow-n">Step {String(i + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </Reveal>
      ))}
    </ol>
  );
}

/* ---------- Check list ---------- */
export function CheckList({ items, light = false }) {
  return (
    <ul className={`m-checks${light ? " m-checks-light" : ""}`}>
      {items.map((it) => {
        const title = typeof it === "string" ? it : it.title;
        const text = typeof it === "string" ? null : it.text;
        return (
          <li key={title}>
            <CheckCircle2 size={20} />
            <span>
              <strong>{title}</strong>
              {text && <small>{text}</small>}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/* ---------- Note ---------- */
export function Note({ children }) {
  return <p className="m-note">{children}</p>;
}

/* ---------- FAQ accordion ---------- */
export function FaqAccordion({ items, idPrefix = "faq" }) {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <div className="m-faq-list">
      {items.map(({ q, a }, i) => {
        const open = openIndex === i;
        return (
          <div key={q} className={`m-faq${open ? " is-open" : ""}`}>
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`${idPrefix}-panel-${i}`}
                id={`${idPrefix}-btn-${i}`}
                onClick={() => setOpenIndex(open ? -1 : i)}
              >
                {q}
                <span className="m-faq-icon" aria-hidden="true"><Plus size={18} /></span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={`${idPrefix}-panel-${i}`}
                  role="region"
                  aria-labelledby={`${idPrefix}-btn-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="m-faq-panel"
                >
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Closing CTA band ---------- */
export function CtaBand({ eyebrow, title, lead, actions = [] }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const m = reduce ? 0 : 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  // The band grows into place as it arrives; decorations and copy move at their own depth
  const scale = useTransform(p, [0, 0.45], [1 - 0.12 * m, 1]);
  const radius = useTransform(p, [0, 0.45], [reduce ? 32 : 64, 32]);
  const copyY = useTransform(p, [0, 0.5], [50 * m, 0]);
  const ringY = useTransform(p, [0, 1], [90 * m, -90 * m]);
  const ringRotate = useTransform(p, [0, 1], [0, 40 * m]);
  const glowX = useTransform(p, [0, 1], ["-20%", reduce ? "-20%" : "20%"]);
  return (
    <section className="m-section m-cta-wrap" ref={ref}>
      <div className="m-container">
        <motion.div className="m-cta" style={{ scale, borderRadius: radius }}>
          <motion.span className="m-cta-glow" style={{ x: glowX }} aria-hidden="true" />
          <motion.span className="m-cta-ring" style={{ y: ringY, rotate: ringRotate }} aria-hidden="true" />
          <motion.div className="m-cta-copy" style={{ y: copyY }}>
            {eyebrow && <span className="m-eyebrow m-eyebrow-white">{eyebrow}</span>}
            <h2>{title}</h2>
            {lead && <p>{lead}</p>}
          </motion.div>
          <motion.div className="m-cta-actions" style={{ y: copyY }}>
            {actions.map((a, i) => (
              <Button key={a.label} to={a.to} variant={i === 0 ? "white" : "ghost"} icon={i === 0 ? ArrowUpRight : null}>
                {a.label}
              </Button>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
