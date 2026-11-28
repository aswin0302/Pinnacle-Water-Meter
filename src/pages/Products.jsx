import { ParallaxLayer } from "../components/Parallax";
import {
  Gauge,
  Radio,
  ShieldCheck,
  BatteryCharging,
  Activity,
  Database,
  Building2,
  Factory,
  House,
  Waves,
  FileText,
} from "lucide-react";
import {
  PageHero,
  ProductVisual,
  Section,
  SectionHead,
  CardGrid,
  NumberList,
  StepFlow,
  CheckList,
  FaqAccordion,
  CtaBand,
  Reveal,
  Button,
  Note,
  T,
} from "../components/ui";

const features = [
  { icon: Gauge, title: "Ultrasonic measurement", text: "Static ultrasonic technology designed for precise measurement of cold and hot water." },
  { icon: Radio, title: "Remote reading", text: "Radio-enabled remote reading supports walk-by, drive-by, passive drive-by, and fixed-network operation." },
  { icon: ShieldCheck, title: "IP68 protection", text: "IP68 protection rating, as specified in the supplied product datasheet." },
  { icon: BatteryCharging, title: "Long battery life", text: "Specified battery lifetime of up to 15 years, depending on operating and communication conditions." },
  { icon: Activity, title: "Display & alarms", text: "LCD display with measurement information, symbols, error codes, and alarm indications." },
  { icon: Database, title: "Data logging", text: "Logging capability for up to 4,000 daily values and six monthly values." },
];

const benefits = [
  { title: "Better water visibility", text: "Read water consumption information and flow-related indications directly from the meter display." },
  { title: "Flexible reading options", text: "Choose a supported remote-reading approach based on your installation and communication requirements." },
  { title: "Designed for long-term use", text: "A battery-powered meter with a specified lifetime of up to 15 years under suitable conditions." },
  { title: "Useful meter diagnostics", text: "Display indications can include reverse flow, low battery, leakage, radio status, and alarm information." },
];

const applications = [
  { icon: House, title: "Residential buildings", text: "Water consumption measurement for houses, apartments, and residential properties.", link: { label: "Apartments & villas", to: "/apartments" } },
  { icon: Building2, title: "Commercial properties", text: "Metering applications in commercial buildings and property developments.", link: { label: "Hotels & hospitality", to: "/hotels" } },
  { icon: Factory, title: "Industrial facilities", text: "Suitable water-metering applications selected according to flow, size, and installation requirements.", link: { label: "Industrial solutions", to: "/industries" } },
];

const steps = [
  { icon: Waves, title: "Measure", text: "Ultrasonic technology measures water flow through the selected meter configuration." },
  { icon: Gauge, title: "Display & record", text: "The meter displays measurement information and supports data logging and diagnostic indications." },
  { icon: Radio, title: "Read remotely", text: "Use a compatible supported interface and reading system for remote data access where configured." },
];

const specifications = [
  ["Measurement technology", "Ultrasonic static water meter"],
  ["Water application", "Cold and hot water"],
  ["Nominal diameter range", "DN 15–DN 50"],
  ["Protection class", "IP68"],
  ["Nominal pressure", "PN 16 bar"],
  ["Medium temperature range", "+0.1°C to +90°C"],
  ["Ambient operating temperature", "−10°C to +55°C"],
  ["Ambient storage temperature", "−10°C to +70°C"],
  ["Environmental class", "O — Outdoors"],
  ["Mechanical environmental class", "M2"],
  ["Electromagnetic environmental class", "E2"],
  ["Power supply", "3.6 V DC lithium battery"],
  ["Battery lifetime", "Up to 15 years, subject to operating conditions"],
  [
    "Communication interfaces",
    "M-Bus, Modbus, Pulse, BLE, NB-IoT, GSM and 5G; other options listed in the datasheet include LoRa, Wi-Fi and Bluetooth",
  ],
  ["Data storage", "Up to 4,000 daily values and 6 monthly values"],
  ["Display", "9-digit LCD with symbols and measurement indications"],
  ["Standards", "ISO 4064; OIML R49 listed for applicable meter configurations"],
];

const keySpecs = [
  ["DN 15–50", "Nominal diameter"],
  ["PN 16", "Nominal pressure (bar)"],
  ["IP68", "Protection class"],
  ["0.1–90°C", "Medium temperature"],
];

const faqs = [
  { q: "What is the Pinnacle Smart Water Meter?", a: "It is a static ultrasonic water meter designed to measure cold and hot water consumption. The datasheet lists meter sizes from DN 15 to DN 50." },
  { q: "Can the meter be read remotely?", a: "Yes. The datasheet describes radio-enabled remote reading through walk-by, drive-by, passive drive-by, and fixed-network operation. Confirm the communication interface supported by your selected model." },
  { q: "Which communication options are supported?", a: "The datasheet lists M-Bus, Modbus, Pulse, BLE, NB-IoT, GSM, and 5G in its technical data. It also discusses LoRa, Wi-Fi, and Bluetooth. Availability depends on the selected configuration." },
  { q: "What is the meter's battery life?", a: "The datasheet specifies a battery lifetime of up to 15 years. Actual lifetime depends on factors such as transmission frequency, transmitted data, and ambient temperature." },
  { q: "Is the water meter waterproof?", a: "The supplied datasheet specifies an IP68 protection class. Confirm the installation requirements with the Pinnacle team before selecting a model." },
  { q: "How do I choose the correct meter size?", a: "The datasheet covers DN 15, DN 20, DN 25, DN 40, and DN 50 configurations. The correct size depends on your required flow rate, pipe connection, and installation conditions. Contact our team for selection assistance." },
];

export default function Products() {
  return (
    <main className="m-page">
      <PageHero
        crumbs={[{ label: "Products" }]}
        eyebrow="Pinnacle smart meters"
        title={<T hl="starts here.">Smarter water measurement</T>}
        lead="Discover Pinnacle's ultrasonic smart water meter for cold and hot water applications, with remote-reading capabilities and flexible communication options."
        actions={[
          { label: "Explore the meter", to: "#product-overview" },
          { label: "Talk to our team", to: "/contact" },
        ]}
        stats={[
          { value: "DN 15–50", label: "Meter sizes" },
          { value: "IP68", label: "Protection class" },
          { value: "Up to 15 yrs", label: "Specified battery life" },
        ]}
        visual={
          <ProductVisual
            src="images/water-meter02.png"
            alt="Pinnacle ultrasonic smart water meter"
            chip={{ icon: Waves, title: "Ultrasonic technology", text: "Cold & hot water metering" }}
          />
        }
      />

      {/* Overview */}
      <Section id="product-overview">
        <div className="m-split">
          <Reveal className="m-media-card">
            <ParallaxLayer speed={-100} className="m-layer-center">
              <img src={`${import.meta.env.BASE_URL}images/water-meter01.png`} alt="Pinnacle Smart Water Meter product view" loading="lazy" />
            </ParallaxLayer>
            <span className="m-media-caption">Designed for cold and hot water applications</span>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="m-eyebrow">Product overview</span>
            <h2 className="m-title"><T hl="Smarter metering.">Clearer water insights.</T></h2>
            <p className="m-lead">
              The Pinnacle Smart Water Meter uses static ultrasonic measuring technology for cold and hot water
              applications. Its integrated radio capabilities support remote reading and alarm transmission through
              supported reading systems.
            </p>
            <p className="m-lead">
              With display diagnostics, data logging, and a range of communication interfaces listed in the datasheet,
              it offers flexible options for different metering needs. Available interfaces and technical values vary
              by model.
            </p>
            <CheckList items={["Ultrasonic measurement", "Remote-reading options", "Display and alarm indications"]} />
          </Reveal>
        </div>
      </Section>

      {/* Features */}
      <Section tone="tint">
        <SectionHead
          split
          eyebrow="Built for smart metering"
          title={<T hl="make a difference.">Features that</T>}
          lead="Explore the main capabilities described in the Pinnacle Smart Water Meter datasheet."
        />
        <CardGrid items={features} cols={3} />
      </Section>

      {/* Benefits */}
      <Section>
        <div className="m-sticky-split">
          <Reveal className="m-sticky-intro">
            <span className="m-eyebrow">Why Pinnacle</span>
            <h2 className="m-title"><T hl="better water management.">Technology for</T></h2>
            <p className="m-lead">
              Make use of measurement information, remote-reading capabilities, and meter diagnostics to support your
              water-management workflow.
            </p>
            <Button to="/contact" className="m-mt">Discuss your requirements</Button>
          </Reveal>
          <NumberList items={benefits} cols={2} />
        </div>
      </Section>

      {/* How it works */}
      <Section tone="dark">
        <SectionHead
          center
          light
          eyebrow="How it works"
          title="From water flow to useful information."
          lead="A simplified overview of the meter's measurement and reading process."
        />
        <StepFlow items={steps} dark />
        <Note>Remote reading and integration depend on the selected meter, communication interface, and compatible system.</Note>
      </Section>

      {/* Applications */}
      <Section>
        <SectionHead
          split
          eyebrow="Applications"
          title={<T hl="Different needs.">One metering solution.</T>}
          lead="Explore potential application settings and select a meter configuration suited to your requirements."
        />
        <CardGrid items={applications} cols={3} numbered={false} />
      </Section>

      {/* Specifications */}
      <Section tone="tint" id="specifications">
        <SectionHead
          split
          eyebrow="Technical specifications"
          title={<T hl="at a glance.">Product details</T>}
          lead="Specifications transcribed from the supplied Pinnacle Smart Water Meter datasheet. Confirm model-specific values before installation or purchase."
        />
        <div className="m-specs">
          <Reveal className="m-specs-side">
            <div className="m-specs-keys">
              {keySpecs.map(([v, l]) => (
                <div key={l}>
                  <strong>{v}</strong>
                  <span>{l}</span>
                </div>
              ))}
            </div>
            <div className="m-specs-help">
              <span className="m-icon m-icon-light"><FileText size={20} /></span>
              <h3>Need the full datasheet?</h3>
              <p>
                Ask Pinnacle for the detailed flow-rate, connection, and dimension tables for your selected nominal
                diameter.
              </p>
              <Button to="/contact" variant="white">Request datasheet</Button>
            </div>
          </Reveal>
          <Reveal className="m-table-wrap" delay={0.1}>
            <table className="m-table">
              <caption className="m-sr-only">Pinnacle Smart Water Meter specifications</caption>
              <tbody>
                {specifications.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
        <Note>
          Communication options, flow rates, dimensions, connections, approvals, and other performance values can differ
          by model. Please request the relevant technical sheet from Pinnacle before specifying a meter.
        </Note>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="m-faq-layout">
          <div className="m-faq-intro">
            <span className="m-eyebrow">FAQ</span>
            <h2 className="m-title"><T hl="our smart meter?">Questions about</T></h2>
            <p className="m-lead">
              Find answers to common questions about the meter's specifications, communication, and applications.
            </p>
            <Button to="/contact" variant="outline">Ask another question</Button>
          </div>
          <FaqAccordion items={faqs} idPrefix="product-faq" />
        </div>
      </Section>

      <CtaBand
        eyebrow="Let's talk water management"
        title="Looking for the right smart water meter?"
        lead="Tell us about your application, required meter size, and communication needs. Our team can help you explore a suitable configuration."
        actions={[
          { label: "Enquire now", to: "/contact" },
          { label: "How it works", to: "/how-it-works" },
        ]}
      />
    </main>
  );
}
