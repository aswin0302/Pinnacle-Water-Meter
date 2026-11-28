import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ParallaxImg } from "./Parallax";

const sectors = [
  {
    to: "/apartments",
    title: "Apartments",
    text: "Individual unit metering for fair, transparent billing.",
    img: "images/apartments-building.png",
  },
  {
    to: "/villas",
    title: "Villas",
    text: "Clear consumption readings for independent homes.",
    img: "images/indian-villa.jpg",
  },
  {
    to: "/hotels",
    title: "Hotels",
    text: "Usage visibility across rooms, kitchens and amenities.",
    img: "images/hotel-building.jpg",
  },
  {
    to: "/industries",
    title: "Industries",
    text: "Measurement for industrial and commercial facilities.",
    img: "images/industrial-facility.jpg",
  },
];

export default function Solutions() {
  return (
    <section id="applications" className="m-section m-section-tint">
      <div className="m-container">
        <header className="m-section-head m-head-split">
          <div>
            <span className="m-eyebrow">Solutions</span>
            <h2 className="m-title">Built for the places water matters.</h2>
          </div>
          <p className="m-lead">
            Explore how Pinnacle smart metering fits your property type. Confirm
            suitability with the specifications of your selected meter model.
          </p>
        </header>

        <div className="m-sectors">
          {sectors.map(({ to, title, text, img }, i) => (
            <motion.div
              key={to}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link to={to} className="m-sector">
                <ParallaxImg src={`${import.meta.env.BASE_URL}${img}`} amount={9} loading="lazy" />
                <div className="m-sector-body">
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="m-sector-cta">
                    Explore {title.toLowerCase()} <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
