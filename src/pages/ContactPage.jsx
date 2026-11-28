import { Mail, Phone, MapPin, Globe, Building2, Clock, PackageSearch, ClipboardList, ArrowUpRight } from "lucide-react";
import EnquiryForm from "../components/EnquiryForm";
import { PageHero, Section, SectionHead, Reveal, T } from "../components/ui";
import { Drift } from "../components/Parallax";
import { useDrift } from "../components/parallaxHooks";

const quick = [
  {
    icon: Phone,
    label: "Call us",
    links: [
      { text: "+91 98333 95772", href: "tel:+919833395772" },
      { text: "+65 9878 7519", href: "tel:+6598787519" },
    ],
  },
  { icon: Mail, label: "Email us", links: [{ text: "sales@pinnnacleinfosys.com", href: "mailto:sales@pinnnacleinfosys.com" }] },
  { icon: Globe, label: "Visit our website", links: [{ text: "www.pinnacleinfosys.com", href: "https://www.pinnacleinfosys.com", external: true }] },
];

const help = [
  { icon: Mail, title: "Email enquiries", text: "Use the enquiry form to contact our team." },
  { icon: PackageSearch, title: "Product assistance", text: "Ask about product options and technical specifications." },
  { icon: ClipboardList, title: "Project enquiries", text: "Tell us about your location and application requirements in the message." },
];

const locations = [
  {
    icon: MapPin,
    label: "Head office",
    name: "PINNACLE INFOSYS PTE LTD",
    lines: ["Blk 3 Ang Mo Kio Industrial Park 2A,", "#03-06 AMK Tech park 1,", "Singapore - 568 050."],
    country: "Singapore",
  },
  {
    icon: Building2,
    label: "Manufacturing facility",
    name: "NISKO PINNACLE TELEMATICS PVT LTD",
    lines: ["No.952, Patel Street, Veeriampalayam,", "Coimbatore - Tamil Nadu,", "India - 641 048."],
    country: "Coimbatore, India",
  },
];

const mapsUrl = (lines) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lines.join(" "))}`;

function QuickContact() {
  return (
    <div className="m-quick">
      {quick.map(({ icon: Icon, label, links }) => (
        <div key={label} className="m-quick-item">
          <span className="m-icon"><Icon size={20} /></span>
          <div>
            <small>{label}</small>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {l.text}
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ContactPage() {
  const { ref: driftRef, progress: driftProgress, enabled: driftOn } = useDrift();
  return (
    <main className="m-page">
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Contact Pinnacle"
        title={<T hl="smarter water management.">Let's talk about</T>}
        lead="Have questions about our smart water meters? Tell us what you need, and let's explore the right solution for your application."
        actions={[{ label: "Send an enquiry", to: "#contact-form" }]}
        visual={<QuickContact />}
      />

      {/* Form + help */}
      <Section id="contact-form">
        <div className="m-contact-page">
          <Reveal className="m-form-card">
            <span className="m-eyebrow">Contact form</span>
            <h2 className="m-title m-title-sm">Send us an enquiry</h2>
            <p className="m-muted">Fields marked with * are required.</p>
            <EnquiryForm source="Contact page enquiry" withSubject />
          </Reveal>

          <Reveal className="m-help" delay={0.1}>
            <span className="m-eyebrow">We're here to help</span>
            <h2 className="m-title m-title-sm">How can we help you?</h2>
            <p className="m-muted">
              Contact us about product specifications, suitable applications, or your water metering needs.
            </p>
            <ul className="m-help-list">
              {help.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className="m-icon"><Icon size={20} /></span>
                  <div>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="m-help-note">
              <Clock size={18} />
              Please provide accurate contact details so our team can follow up on your enquiry.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Locations */}
      <Section tone="tint">
        <SectionHead
          split
          eyebrow="Our locations"
          title={<T hl="Pinnacle.">Connect with</T>}
          lead="Reach our head office or manufacturing facility for product and business enquiries."
        />
        <div className="m-address-grid" ref={driftRef}>
          {locations.map(({ icon: Icon, label, name, lines, country }, i) => (
            <Drift key={label} progress={driftProgress} col={i % 2} step={70} enabled={driftOn}>
            <Reveal as="article" className="m-address" delay={i * 0.08}>
              <div className="m-card-top">
                <span className="m-icon"><Icon size={22} /></span>
                <span className="m-card-tag">{country}</span>
              </div>
              <small>{label}</small>
              <h3>{name}</h3>
              <address>
                {lines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </address>
              <a className="m-link" href={mapsUrl(lines)} target="_blank" rel="noreferrer">
                Open in Google Maps <ArrowUpRight size={16} />
              </a>
            </Reveal>
            </Drift>
          ))}
        </div>
      </Section>
    </main>
  );
}
