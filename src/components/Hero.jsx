import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Droplets,
  ShieldCheck,
  Gauge,
  BatteryCharging,
  ThermometerSun,
  ChevronDown,
} from "lucide-react";
import { useMediaQuery } from "./parallaxHooks";

const specs = [
  { icon: Gauge, value: "Ultrasonic", label: "Measurement technology" },
  { icon: ShieldCheck, value: "IP68", label: "Protection rating" },
  { icon: BatteryCharging, value: "Up to 15 yrs", label: "Battery life, model-dependent" },
  { icon: ThermometerSun, value: "Hot & cold", label: "Water applications" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const SMOOTH = { stiffness: 140, damping: 30, mass: 0.35 };
const POINTER = { stiffness: 90, damping: 18, mass: 0.5 };

// 0 → 1 between 5% and 75% of the pinned scroll, eased in and out
const glide = (v) => {
  const k = Math.min(1, Math.max(0, (v - 0.05) / 0.7));
  return k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
};

/* Pick the output range for the current mode:
   pinned = sticky cinematic hero (large screens), flow = layered parallax. */
function useMode(progress, pinned, pinnedMap, flowMap) {
  const [input, output] = pinned ? pinnedMap : flowMap;
  return useTransform(progress, input, output);
}

export default function Hero() {
  const wrapRef = useRef(null);
  const heroRef = useRef(null);
  const visualRef = useRef(null);
  const reduce = useReducedMotion();
  const roomy = useMediaQuery("(min-width: 861px) and (min-height: 720px)");
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const pinned = roomy && !reduce;
  const tilt = finePointer && !reduce;

  /* ---------- Scroll progress (spring-smoothed) ---------- */
  const { scrollYProgress: pinP } = useScroll({ target: wrapRef, offset: ["start start", "end end"] });
  const { scrollYProgress: flowP } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const pinSmooth = useSpring(pinP, SMOOTH);
  const flowSmooth = useSpring(flowP, SMOOTH);
  const still = useMotionValue(0);
  const p = reduce ? still : pinned ? pinSmooth : flowSmooth;

  /* Distance from the product's resting spot to the centre of the screen */
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  useLayoutEffect(() => {
    const hero = heroRef.current;
    const visual = visualRef.current;
    if (!hero || !visual) return undefined;
    const measure = () => {
      const h = hero.getBoundingClientRect();
      const v = visual.getBoundingClientRect();
      const nav = parseFloat(getComputedStyle(hero).getPropertyValue("--m-nav-h")) || 76;
      dx.set(h.width / 2 - (v.left - h.left + v.width / 2));
      dy.set(nav / 2 + h.height / 2 - (v.top - h.top + v.height / 2));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(hero);
    ro.observe(visual);
    return () => ro.disconnect();
  }, [dx, dy, pinned]);

  /* ---------- Pointer depth (desktop) ---------- */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, POINTER);
  const sy = useSpring(my, POINTER);
  const onPointerMove = (e) => {
    if (!tilt) return;
    const r = heroRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };
  const meshPX = useTransform(sx, (v) => v * -40);
  const meshPY = useTransform(sy, (v) => v * -40);
  const ringPX = useTransform(sx, (v) => v * 18);
  const ringPY = useTransform(sy, (v) => v * 18);
  const chipPX = useTransform(sx, (v) => v * 56);
  const chipPY = useTransform(sy, (v) => v * 56);
  const tiltY = useTransform(sx, (v) => v * 16);
  const tiltX = useTransform(sy, (v) => v * -12);

  /* ---------- Scroll choreography ---------- */
  // Copy recedes
  const copyY = useMode(p, pinned, [[0, 0.45], [0, -90]], [[0, 1], [0, 150]]);
  const copyScale = useMode(p, pinned, [[0, 0.45], [1, 0.93]], [[0, 1], [1, 1]]);
  const copyOpacity = useMode(p, pinned, [[0, 0.32], [1, 0]], [[0, 0.65], [1, 0]]);
  // Spec strip drops away, scroll cue disappears first
  const specsY = useMode(p, pinned, [[0, 0.3], [0, 70]], [[0, 1], [0, 0]]);
  const specsOpacity = useMode(p, pinned, [[0, 0.24], [1, 0]], [[0, 1], [1, 1]]);
  const cueOpacity = useTransform(p, [0, 0.08], [1, 0]);
  // Product glides to centre stage and grows (pinned) or lags behind (flow)
  const stageX = useTransform([p, dx], ([v, d]) => (pinned ? d * glide(v) : 0));
  const stageY = useTransform([p, dy], ([v, d]) => (pinned ? d * glide(v) : v * 90));
  const stageScale = useMode(p, pinned, [[0.05, 0.8], [1, 1.5]], [[0, 1], [1, 1.06]]);
  const stageRotate = useMode(p, pinned, [[0, 0.8], [0, -6]], [[0, 1], [0, 0]]);
  // Rings open outward like a lens
  const ringScale = useMode(p, pinned, [[0, 0.85], [1, 1.75]], [[0, 1], [1, 1.25]]);
  const ringOpacity = useMode(p, pinned, [[0.35, 0.9], [1, 0.25]], [[0, 1], [1, 1]]);
  // Chips fly apart
  const chipAX = useTransform([p, chipPX], ([v, q]) => (pinned ? -240 : -90) * Math.min(1, v / 0.45) + q);
  const chipAY = useTransform([p, chipPY], ([v, q]) => (pinned ? -150 : -60) * Math.min(1, v / 0.45) + q);
  const chipBX = useTransform([p, chipPX], ([v, q]) => (pinned ? 240 : 90) * Math.min(1, v / 0.45) - q * 0.7);
  const chipBY = useTransform([p, chipPY], ([v, q]) => (pinned ? 170 : 50) * Math.min(1, v / 0.45) - q * 0.7);
  const chipOpacity = useMode(p, pinned, [[0.08, 0.38], [1, 0]], [[0.1, 0.45], [1, 0]]);
  // Background: glow swells and the grid zooms through
  const meshScale = useTransform(p, [0, 1], [1, 1.35]);
  const meshY = useMode(p, pinned, [[0, 1], [0, -40]], [[0, 1], [0, 220]]);
  const meshYAll = useTransform([meshY, meshPY], ([a, b]) => a + b);
  const gridScale = useMode(p, pinned, [[0, 1], [1, 1.25]], [[0, 1], [1, 1]]);
  const gridOpacity = useMode(p, pinned, [[0, 1], [1, 0.35]], [[0, 1], [1, 1]]);
  const gridY = useMode(p, pinned, [[0, 1], [0, 0]], [[0, 1], [0, 100]]);

  return (
    <section ref={wrapRef} className={`m-hero-wrap${pinned ? " is-pinned" : ""}`}>
      <div
        className="m-hero"
        ref={heroRef}
        id="top"
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <motion.div
          className="m-hero-mesh"
          style={{ x: meshPX, y: meshYAll, scale: meshScale }}
          aria-hidden="true"
        />
        <motion.div
          className="m-hero-grid"
          style={{ y: gridY, scale: gridScale, opacity: gridOpacity }}
          aria-hidden="true"
        />

        <div className="m-hero-inner">
          <motion.div
            className="m-hero-copy"
            initial="hidden"
            animate="show"
            style={{ y: copyY, scale: copyScale, opacity: copyOpacity }}
          >
            <motion.span className="m-pill" variants={fadeUp} custom={0}>
              <span className="m-pill-dot" />
              <Droplets size={14} />
              Smart water technology
            </motion.span>

            <motion.h1 variants={fadeUp} custom={1}>
              Every drop.
              <br />
              <span className="m-gradient-text">Measured smarter.</span>
            </motion.h1>

            <motion.p className="m-hero-lead" variants={fadeUp} custom={2}>
              Precision-engineered ultrasonic water meters for apartments, villas,
              hotels and industry, built for accurate measurement and clearer
              water management.
            </motion.p>

            <motion.div className="m-hero-actions" variants={fadeUp} custom={3}>
              <Link to="/products" className="m-btn m-btn-primary">
                Explore products
                <ArrowRight size={18} />
              </Link>
              <a href="#contact" className="m-btn m-btn-ghost">
                Request a quote
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            ref={visualRef}
            className="m-hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="m-hero-stage"
              style={{ x: stageX, y: stageY, scale: stageScale, rotate: stageRotate }}
            >
              <motion.div
                className="m-hero-ring m-hero-ring-1"
                style={{ x: ringPX, y: ringPY, scale: ringScale, opacity: ringOpacity }}
                aria-hidden="true"
              />
              <motion.div
                className="m-hero-ring m-hero-ring-2"
                style={{ scale: ringScale, opacity: ringOpacity }}
                aria-hidden="true"
              />
              <motion.div
                className="m-hero-product-wrap"
                style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/water-meter04.png`}
                  alt="Pinnacle ultrasonic smart water meter"
                  className="m-hero-product"
                  fetchPriority="high"
                />
              </motion.div>
            </motion.div>

            <motion.div className="m-float-chip m-chip-a" style={{ x: chipAX, y: chipAY, opacity: chipOpacity }}>
              <ShieldCheck size={16} />
              <span>
                <strong>IP68</strong> rated
              </span>
            </motion.div>
            <motion.div className="m-float-chip m-chip-b" style={{ x: chipBX, y: chipBY, opacity: chipOpacity }}>
              <Gauge size={16} />
              <span>
                <strong>Ultrasonic</strong> sensing
              </span>
            </motion.div>
          </motion.div>
        </div>

        <motion.ul
          className="m-hero-specs"
          initial="hidden"
          animate="show"
          style={{ y: specsY, opacity: specsOpacity }}
          aria-label="Key specifications"
        >
          {specs.map(({ icon: Icon, value, label }, i) => (
            <motion.li key={label} variants={fadeUp} custom={4 + i}>
              <span className="m-spec-icon">
                <Icon size={18} />
              </span>
              <span>
                <strong>{value}</strong>
                <small>{label}</small>
              </span>
            </motion.li>
          ))}
        </motion.ul>

        <motion.a href="#intro" className="m-scroll-cue" style={{ opacity: cueOpacity }} aria-label="Scroll to content">
          <ChevronDown size={18} />
        </motion.a>
      </div>
    </section>
  );
}
