import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Gauge, Radio, MonitorSmartphone, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Gauge,
    title: "Measure",
    text: "The meter records water consumption using its ultrasonic measurement technology.",
  },
  {
    icon: Radio,
    title: "Transmit",
    text: "Where supported, readings travel through a compatible communication system.",
  },
  {
    icon: MonitorSmartphone,
    title: "Monitor",
    text: "Access readings on a compatible monitoring platform and act on the data.",
  },
];

export default function HowSteps() {
  return (
    <section id="how-it-works" className="m-section m-section-dark">
      <div className="m-container">
        <header className="m-section-head m-head-split">
          <div>
            <span className="m-eyebrow m-eyebrow-light">How it works</span>
            <h2 className="m-title">From every drop to better decisions.</h2>
          </div>
          <div>
            <p className="m-lead">
              Three simple stages take you from measurement to insight. Data
              transmission depends on the meter model and communication system.
            </p>
            <Link to="/how-it-works" className="m-link m-link-light">
              See the full process <ArrowRight size={16} />
            </Link>
          </div>
        </header>

        <ol className="m-steps">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title}
              className="m-step"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="m-step-top">
                <span className="m-step-icon">
                  <Icon size={24} />
                </span>
                <span className="m-step-num">0{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
