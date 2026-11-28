import { ArrowUp, Phone, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Capabilities from "./components/Capabilities";
import Showcase from "./components/Showcase";
import { ScrollText } from "./components/Parallax";
import HowSteps from "./components/HowSteps";
import Solutions from "./components/Solutions";
import Faq from "./components/Faq";
import ContactSection from "./components/ContactSection";
import Products from "./pages/Products";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import Apartments from "./pages/Apartments";
import Villas from "./pages/Villas";
import Industries from "./pages/Industries";
import Hotels from "./pages/Hotels";
import HowItWorks from "./pages/HowItWorks";

// ========================================
// HOME PAGE
// ========================================
function HomePage() {
  return (
    <main id="home">
      <Hero />
      <section id="intro" className="m-statement" aria-label="Introduction">
        <div className="m-container">
          <ScrollText
            text="Water is too valuable to estimate. Pinnacle meters measure every drop with ultrasonic precision, so every apartment, villa, hotel and facility can see exactly what it uses."
            highlight={["ultrasonic", "precision"]}
          />
        </div>
      </section>
      <Showcase />
      <Capabilities />
      <HowSteps />
      <Solutions />
      <Faq />
      <ContactSection />
    </main>
  );
}

// ========================================
// SHARED BACK TO TOP BUTTON
// ========================================
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      className={`back-to-top m-back-to-top${visible ? " is-visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp size={20} />
    </button>
  );
}

// ========================================
// SHARED FOOTER
// ========================================
function Footer() {
  return (
    <footer className="m-footer">
      <div className="m-container">
        <div className="m-footer-main">
          <div className="m-footer-brand">
            <Link to="/" aria-label="Pinnacle home">
              <img
                src={`${import.meta.env.BASE_URL}images/SMART-METER-LOGO-Web.png`}
                alt="Pinnacle Smart Water Meter"
                className="m-footer-logo"
              />
            </Link>
            <p>
              Smarter water management through innovative metering technology,
              accurate monitoring and connected solutions.
            </p>
          </div>

          <nav className="m-footer-col" aria-label="Company">
            <h3>Company</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About us</Link>
            <Link to="/products">Products</Link>
            <Link to="/how-it-works">How it works</Link>
          </nav>

          <nav className="m-footer-col" aria-label="Solutions">
            <h3>Solutions</h3>
            <Link to="/apartments">Apartments</Link>
            <Link to="/villas">Villas</Link>
            <Link to="/hotels">Hotels</Link>
            <Link to="/industries">Industries</Link>
          </nav>

          <div className="m-footer-col">
            <h3>Get in touch</h3>
            <a href="tel:+919833395772"><Phone size={15} /> +91 98333 95772</a>
            <a href="mailto:sales@pinnnacleinfosys.com"><Mail size={15} /> sales@pinnnacleinfosys.com</a>
            <Link to="/contact">Contact page</Link>
          </div>
        </div>

        <div className="m-footer-bottom">
          <p>© {new Date().getFullYear()} Pinnacle. All rights reserved.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}

// ========================================
// SHARED APP LAYOUT
// ========================================
export default function App() {
  const { pathname, hash } = useLocation();

  // Scroll to top on page change, or to the #section when a hash is given
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      // "instant" overrides the global CSS scroll-behavior: smooth, so the
      // jump lands reliably when arriving from another page.
      const t = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      }, 60);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    return undefined;
  }, [pathname, hash]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="m-skip-link">Skip to content</a>
      <Navbar />

      <div id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/apartments" element={<Apartments />} />
          <Route path="/villas" element={<Villas />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
        </Routes>
      </div>

      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
