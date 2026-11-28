/* Apple-style pinned product story: the stage sticks to the viewport while
   scrolling drives the product zoom, its side-to-side moves and the captions. */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Gauge, ShieldCheck, BatteryCharging, ThermometerSun, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useMediaQuery } from "./parallaxHooks";

const IMG = `${import.meta.env.BASE_URL}images/water-meter04.png`;

const features = [
  {
    icon: Gauge,
    kicker: "Measurement",
    title: "Ultrasonic, through and through.",
    text: "Static ultrasonic technology designed for precise measurement of cold and hot water.",
  },
  {
    icon: ShieldCheck,
    kicker: "Protection",
    title: "Sealed to IP68.",
    text: "An IP68 protection class, as specified in the product datasheet.",
  },
  {
    icon: BatteryCharging,
    kicker: "Power",
    title: "Up to 15 years on one battery.",
    text: "Specified battery lifetime, depending on operating and communication conditions.",
  },
  {
    icon: ThermometerSun,
    kicker: "Applications",
    title: "Hot water. Cold water.",
    text: "Built for both, with meter sizes from DN 15 to DN 50 listed in the datasheet.",
  },
];

// Timeline (0 → 1 across the pinned scroll)
const INTRO_END = 0.18;
const FEAT_START = 0.2;
const FEAT_LEN = 0.16;
const OUTRO_START = FEAT_START + FEAT_LEN * features.length; // 0.84

function Feature({ progress, index, mobile, feature }) {
  const s = FEAT_START + index * FEAT_LEN;
  const e = s + FEAT_LEN;
  const opacity = useTransform(progress, [s, s + 0.035, e - 0.035, e], [0, 1, 1, 0]);
  const y = useTransform(progress, [s, s + 0.035, e - 0.035, e], [48, 0, 0, -48]);
  const Icon = feature.icon;
  // Desktop: text sits opposite the product, which alternates left / right.
  const side = mobile ? "bottom" : index % 2 === 0 ? "right" : "left";
  return (
    <motion.div className={`m-show-feat m-show-feat-${side}`} style={{ opacity, y }} aria-hidden="true">
      <div className="m-show-feat-card">
        <span className="m-show-kicker">
          <Icon size={16} /> {feature.kicker}
        </span>
        <h3>{feature.title}</h3>
        <p>{feature.text}</p>
      </div>
    </motion.div>
  );
}

function StaticShowcase() {
  return (
    <section className="m-show-static" aria-labelledby="show-title">
      <div className="m-container">
        <h2 id="show-title" className="m-title">Precision, engineered in.</h2>
        <img src={IMG} alt="Pinnacle ultrasonic smart water meter" loading="lazy" />
        <div className="m-show-static-grid">
          {features.map(({ icon: Icon, kicker, title, text }) => (
            <div key={title} className="m-show-feat-card">
              <span className="m-show-kicker"><Icon size={16} /> {kicker}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Showcase() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const mobile = useMediaQuery("(max-width: 860px)");
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Product: arrives huge from below, settles, then swaps sides per feature.
  const L = mobile ? "0vw" : "-21vw";
  const R = mobile ? "0vw" : "21vw";
  const xIn = [0, FEAT_START];
  const xOut = ["0vw", "0vw"];
  features.forEach((_, i) => {
    const s = FEAT_START + i * FEAT_LEN;
    xIn.push(s + 0.03, s + FEAT_LEN - 0.03);
    const v = i % 2 === 0 ? L : R;
    xOut.push(v, v);
  });
  xIn.push(OUTRO_START + 0.04, 1);
  xOut.push("0vw", "0vw");

  const x = useTransform(p, xIn, xOut);
  const scale = useTransform(
    p,
    [0, INTRO_END, OUTRO_START, 1],
    mobile ? [1.45, 0.78, 0.78, 0.66] : [1.75, 1, 1, 0.8],
  );
  const y = useTransform(
    p,
    [0, INTRO_END, OUTRO_START, 1],
    mobile ? ["30vh", "-13vh", "-13vh", "-12vh"] : ["32vh", "2vh", "2vh", "-9vh"],
  );
  const rotate = useTransform(p, [INTRO_END, OUTRO_START], [-7, 7]);

  const glowScale = useTransform(p, [0, INTRO_END, 1], [0.6, 1.1, 1.35]);
  const glowOpacity = useTransform(p, [0, INTRO_END, OUTRO_START, 1], [0.35, 1, 1, 0.7]);

  const introOpacity = useTransform(p, [0, INTRO_END * 0.55, INTRO_END], [1, 1, 0]);
  const introY = useTransform(p, [0, INTRO_END], [0, -80]);
  const introScale = useTransform(p, [0, INTRO_END], [1, 0.92]);

  const outroOpacity = useTransform(p, [OUTRO_START + 0.03, OUTRO_START + 0.1], [0, 1]);
  const outroY = useTransform(p, [OUTRO_START + 0.03, OUTRO_START + 0.1], [40, 0]);
  const outroPointer = useTransform(p, (v) => (v > OUTRO_START + 0.05 ? "auto" : "none"));

  const bar = useTransform(p, [FEAT_START, OUTRO_START], [0, 1]);

  if (reduce) return <StaticShowcase />;

  return (
    <section ref={ref} className="m-show" aria-labelledby="show-title">
      <div className="m-show-sticky">
        <motion.div className="m-show-glow" style={{ scale: glowScale, opacity: glowOpacity }} aria-hidden="true" />
        <div className="m-show-grid" aria-hidden="true" />

        <motion.header className="m-show-intro" style={{ opacity: introOpacity, y: introY, scale: introScale }}>
          <span className="m-eyebrow m-eyebrow-light">Inside every Pinnacle meter</span>
          <h2 id="show-title" className="m-show-title">
            Precision, <span className="m-gradient-text">engineered in.</span>
          </h2>
        </motion.header>

        <motion.img
          src={IMG}
          alt="Pinnacle ultrasonic smart water meter"
          className="m-show-product"
          style={{ x, y, scale, rotate }}
          loading="lazy"
        />

        {features.map((f, i) => (
          <Feature key={f.title} progress={p} index={i} mobile={mobile} feature={f} />
        ))}

        {/* Screen readers get the feature list once, without the animation */}
        <ul className="m-sr-only">
          {features.map((f) => (
            <li key={f.title}>{f.title} {f.text}</li>
          ))}
        </ul>

        <motion.div className="m-show-outro" style={{ opacity: outroOpacity, y: outroY, pointerEvents: outroPointer }}>
          <p>One meter. Every property type.</p>
          <Link to="/products" className="m-btn m-btn-primary">
            Explore the meter <ArrowRight size={18} />
          </Link>
        </motion.div>

        <div className="m-show-progress" aria-hidden="true">
          <motion.span style={{ scaleY: bar }} />
        </div>
      </div>
    </section>
  );
}
