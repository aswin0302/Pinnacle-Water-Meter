import { Droplets, Target, Lightbulb, ShieldCheck, MapPin, Factory, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Drift } from "../components/Parallax";
import { useDrift } from "../components/parallaxHooks";
import {
  PageHero,
  ProductVisual,
  Section,
  SectionHead,
  CardGrid,
  CtaBand,
  Reveal,
  T,
} from "../components/ui";

const values = [
  { icon: Target, title: "Our mission", text: "Make water measurement easier to understand through practical smart metering solutions." },
  { icon: Lightbulb, title: "Our approach", text: "Focus on useful technology, clear product information, and solutions shaped around customer needs." },
  { icon: ShieldCheck, title: "Our commitment", text: "Help customers understand product capabilities and choose suitable water meters for their applications." },
];

const locations = [
  { icon: MapPin, label: "Head office", name: "PINNACLE INFOSYS PTE LTD", place: "Singapore" },
  { icon: Factory, label: "Manufacturing facility", name: "NISKO PINNACLE TELEMATICS PVT LTD", place: "Coimbatore, India" },
];

export default function AboutPage() {
  const { ref: driftRef, progress: driftProgress, enabled: driftOn } = useDrift();
  return (
    <main className="m-page">
      <PageHero
        crumbs={[{ label: "About us" }]}
        eyebrow="About Pinnacle"
        title={<T hl="water measurement.">A smarter approach to</T>}
        lead="Discover smart water metering technology designed to support better measurement, clearer insights, and more informed water management."
        actions={[
          { label: "Explore our products", to: "/products" },
          { label: "Contact us", to: "/contact" },
        ]}
        points={["Smart metering solutions", "Customer-focused approach"]}
        visual={
          <ProductVisual
            src="images/water-meter01.png"
            alt="Pinnacle smart water meter"
            chip={{ icon: Droplets, title: "Smart water technology", text: "Designed for modern water measurement" }}
          />
        }
      />

      {/* Story */}
      <Section>
        <div className="m-story">
          <Reveal>
            <span className="m-eyebrow">Who we are</span>
            <h2 className="m-title"><T hl="easier to understand.">Making water measurement</T></h2>
          </Reveal>
          <Reveal delay={0.1} className="m-story-body">
            <p>
              Water measurement plays an important role in understanding consumption and managing usage. Smart
              metering technology can make readings more accessible when the appropriate communication features are
              supported.
            </p>
            <p>
              At Pinnacle, our focus is on smart water meter products and their practical applications. We aim to help
              customers explore product features, understand available options, and identify solutions suited to their
              requirements.
            </p>
            <Link to="/products" className="m-link">
              Discover our products <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="m-locations" ref={driftRef}>
          {locations.map(({ icon: Icon, label, name, place }, i) => (
            <Drift key={label} progress={driftProgress} col={i} enabled={driftOn}>
            <Reveal className="m-location" delay={i * 0.08}>
              <span className="m-icon"><Icon size={22} /></span>
              <div>
                <small>{label}</small>
                <strong>{name}</strong>
                <span>{place}</span>
              </div>
            </Reveal>
            </Drift>
          ))}
          <Drift progress={driftProgress} col={locations.length} enabled={driftOn}>
          <Reveal className="m-location m-location-link" delay={0.16}>
            <Link to="/contact">
              Addresses & contact details <ArrowUpRight size={16} />
            </Link>
          </Reveal>
          </Drift>
        </div>
      </Section>

      {/* Values */}
      <Section tone="tint">
        <SectionHead
          split
          eyebrow="What guides us"
          title={<T hl="and values.">Our focus</T>}
          lead="A customer-focused approach to exploring smart water measurement solutions."
        />
        <CardGrid items={values} cols={3} numbered={false} />
      </Section>

      <CtaBand
        eyebrow="Let's connect"
        title="Looking for the right water meter?"
        lead="Talk to our team about your water measurement requirements and available product options."
        actions={[
          { label: "Contact us", to: "/contact" },
          { label: "How it works", to: "/how-it-works" },
        ]}
      />
    </main>
  );
}
