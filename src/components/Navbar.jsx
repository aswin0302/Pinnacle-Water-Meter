import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Building2,
  House,
  Factory,
  Hotel,
} from "lucide-react";
import ContactModal from "./ContactModal";
import ThemeToggle from "./ThemeToggle";

const solutionLinks = [
  { label: "Apartments", to: "/apartments", icon: Building2, hint: "Unit-level metering for residential blocks" },
  { label: "Villas", to: "/villas", icon: House, hint: "Metering for independent homes" },
  { label: "Industries", to: "/industries", icon: Factory, hint: "Water measurement for facilities" },
  { label: "Hotels", to: "/hotels", icon: Hotel, hint: "Usage visibility across properties" },
];

const mainLinks = [
  { label: "Home", to: "/", end: true },
  { label: "Products", to: "/products" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const solutionActive = solutionLinks.some((l) => location.pathname === l.to);

  const closeMenu = () => {
    setOpen(false);
    setSolutionsOpen(false);
  };

  // Close menus whenever the route changes
  const [lastPath, setLastPath] = useState(location.pathname);
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    setOpen(false);
    setSolutionsOpen(false);
  }

  // Compact, shadowed bar once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on outside click / Escape
  useEffect(() => {
    const onPointer = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setSolutionsOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.classList.toggle("m-menu-open", open);
    return () => document.body.classList.remove("m-menu-open");
  }, [open]);

  const navClass = ({ isActive }) => (isActive ? "is-active" : undefined);

  return (
    <header className={`navbar m-navbar${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <Link to="/" className="brand" aria-label="Pinnacle Smart Water Meter Home">
        <img
          src={`${import.meta.env.BASE_URL}images/SMART-METER-LOGO-Web.png`}
          alt="Pinnacle Smart Water Meter"
          className="brand-logo"
        />
      </Link>

      <nav
        id="primary-navigation"
        className={open ? "nav-links open" : "nav-links"}
        aria-label="Primary"
      >
        {mainLinks.slice(0, 2).map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className={navClass}>
            {l.label}
          </NavLink>
        ))}

        <div className="nav-dropdown" ref={dropdownRef}>
          <button
            type="button"
            className={`nav-dropdown-toggle${solutionActive ? " is-active" : ""}`}
            aria-expanded={solutionsOpen}
            aria-haspopup="true"
            onClick={() => setSolutionsOpen(!solutionsOpen)}
          >
            Solutions
            <ChevronDown size={16} />
          </button>

          <div className={solutionsOpen ? "nav-dropdown-menu show" : "nav-dropdown-menu"}>
            {solutionLinks.map(({ label, to, icon: Icon, hint }) => (
              <NavLink key={to} to={to} className={navClass}>
                <span className="m-dd-icon">
                  <Icon size={18} strokeWidth={1.9} />
                </span>
                <span className="m-dd-text">
                  <strong>{label}</strong>
                  <small>{hint}</small>
                </span>
              </NavLink>
            ))}
          </div>
        </div>

        {mainLinks.slice(2).map((l) => (
          <NavLink key={l.to} to={l.to} className={navClass}>
            {l.label}
          </NavLink>
        ))}

        <button
          type="button"
          className="nav-cta"
          onClick={() => {
            closeMenu();
            setContactOpen(true);
          }}
        >
          Get in Touch
          <ArrowUpRight size={16} />
        </button>
      </nav>

      <div className="m-nav-tools">
        <ThemeToggle />
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </header>
  );
}
