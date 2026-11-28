import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Gauge,
  Radio,
  ShieldCheck,
  BatteryCharging,
  ThermometerSun,
  ArrowUpRight,
  BarChart3,
} from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Tile({ className = "", index = 0, children }) {
  return (
    <motion.article
      className={`m-tile ${className}`}
      variants={reveal}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      {children}
    </motion.article>
  );
}

export default function Capabilities() {
  return (
    <section id="about" className="m-section">
      <div className="m-container">
        <header className="m-section-head">
          <span className="m-eyebrow">Why Pinnacle</span>
          <h2 className="m-title">
            One meter. Every detail <span className="m-gradient-text">engineered.</span>
          </h2>
          <p className="m-lead">
            Pinnacle's ultrasonic smart water meter combines precise measurement,
            rugged protection and remote-reading options in one compact unit.
          </p>
        </header>

        <div className="m-bento" id="technology">
          <Tile className="m-tile-hero" index={0}>
            <div className="m-tile-body">
              <span className="m-icon m-icon-light">
                <Gauge size={22} />
              </span>
              <h3>Ultrasonic measurement</h3>
              <p>
                Measures consumption using ultrasonic technology. Accuracy
                specifications are listed per model in the datasheet.
              </p>
              <Link to="/products" className="m-link m-link-light">
                View product details <ArrowUpRight size={16} />
              </Link>
            </div>
            <img
              src={`${import.meta.env.BASE_URL}images/water-meter01.png`}
              alt="Pinnacle ultrasonic water meter"
              loading="lazy"
            />
          </Tile>

          <Tile className="m-tile-wide" index={1}>
            <span className="m-icon">
              <Radio size={22} />
            </span>
            <div>
              <h3>Remote reading options</h3>
              <p>
                Compatible models and communication systems let you read
                meters without on-site visits.
              </p>
            </div>
            <div className="m-signal" aria-hidden="true">
              <span /><span /><span />
            </div>
          </Tile>

          <Tile index={2}>
            <span className="m-icon">
              <ShieldCheck size={22} />
            </span>
            <strong className="m-stat">IP68</strong>
            <p>Protection rating, as specified in the datasheet.</p>
          </Tile>

          <Tile index={3}>
            <span className="m-icon">
              <BatteryCharging size={22} />
            </span>
            <strong className="m-stat">
              15<small> yrs</small>
            </strong>
            <p>Battery life of up to 10 or 15 years, depending on model.</p>
          </Tile>

          <Tile className="m-tile-wide" index={4}>
            <span className="m-icon">
              <BarChart3 size={22} />
            </span>
            <div>
              <h3>Clear usage visibility</h3>
              <p>
                Readable consumption data helps residents, managers and
                facility teams make informed decisions.
              </p>
            </div>
            <div className="m-bars" aria-hidden="true">
              {[40, 65, 50, 80, 58, 92, 70].map((h, i) => (
                <span key={i} style={{ "--h": `${h}%` }} />
              ))}
            </div>
          </Tile>

          <Tile className="m-tile-wide m-tile-accent" index={5}>
            <span className="m-icon m-icon-light">
              <ThermometerSun size={22} />
            </span>
            <div>
              <h3>Hot &amp; cold water</h3>
              <p>
                Suitable for cold and hot water applications. Not sure which
                model fits your site? We'll help you choose.
              </p>
            </div>
            <a href="#contact" className="m-btn m-btn-white">
              Talk to an expert <ArrowUpRight size={16} />
            </a>
          </Tile>
        </div>
      </div>
    </section>
  );
}
