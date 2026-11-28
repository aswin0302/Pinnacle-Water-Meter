import {
  Droplets,
  Gauge,
  Radio,
  BarChart3,
  Waves,
  Database,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import {
  PageHero,
  ProductVisual,
  Section,
  SectionHead,
  CardGrid,
  StepFlow,
  CheckList,
  CtaBand,
  Reveal,
  Button,
  Note,
  T,
} from "../components/ui";

const processSteps = [
  { icon: Droplets, title: "Water flows through the meter", text: "The meter is installed in the water supply line and measures the water passing through it." },
  { icon: Waves, title: "Ultrasonic measurement", text: "Ultrasonic technology measures water flow without relying on traditional mechanical measuring parts." },
  { icon: Radio, title: "Reading collection", text: "The measured consumption data can be collected through the meter's supported reading interface or communication option." },
  { icon: BarChart3, title: "Access usage information", text: "Collected readings can be reviewed through a compatible reading system, helping users understand water consumption." },
];

const journey = [
  { icon: Droplets, title: "Water flow", text: "Water passes through the installed meter." },
  { icon: Gauge, title: "Measurement", text: "The meter measures water consumption." },
  { icon: Radio, title: "Reading collection", text: "Readings are collected using a supported method." },
  { icon: BarChart3, title: "Usage information", text: "Consumption records can be reviewed in a compatible system." },
];

const components = [
  { icon: Waves, title: "Ultrasonic sensor", text: "Measures water flow using ultrasonic technology." },
  { icon: Gauge, title: "Measurement unit", text: "Processes the measurement signals to determine water consumption." },
  { icon: Radio, title: "Communication interface", text: "Supports reading collection through the communication option available in the selected meter configuration." },
  { icon: Database, title: "Reading system", text: "Allows collected meter readings to be accessed through a compatible reading solution." },
];

function PipeDiagram() {
  return (
    <div className="m-pipe-card" role="img" aria-label="Diagram: ultrasonic signals travel through water flowing in a pipe">
      <div className="m-pipe-top">
        <span>Measurement technology</span>
        <span className="m-live"><span className="m-pill-dot" /> Measuring</span>
      </div>
      <div className="m-pipe">
        <div className="m-pipe-flow" />
        <span className="m-transducer m-tx-a" />
        <span className="m-transducer m-tx-b" />
        <span className="m-beam" />
      </div>
      <div className="m-pipe-labels">
        <span><ArrowRight size={14} /> Water flow</span>
        <span><Waves size={14} /> Ultrasonic signal</span>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <main className="m-page">
      <PageHero
        crumbs={[{ label: "How it works" }]}
        eyebrow="How it works"
        title={<T hl="Measured smarter.">Every drop.</T>}
        lead="Discover how Pinnacle Smart Water Meter technology measures water consumption and helps make water usage information easier to access and understand."
        actions={[
          { label: "Explore products", to: "/products" },
          { label: "Talk to our team", to: "/contact" },
        ]}
        points={["Accurate measurement", "Smarter visibility"]}
        visual={
          <ProductVisual
            src="images/water-meter05.png"
            alt="Pinnacle smart water meter"
            chip={{ icon: Waves, title: "Ultrasonic measurement", text: "No traditional mechanical measuring parts" }}
          />
        }
      />

      {/* Process */}
      <Section>
        <SectionHead
          center
          eyebrow="The working process"
          title={<T hl="to useful information.">From water flow</T>}
          lead="A straightforward process that brings together water measurement, reading collection and consumption information."
        />
        <StepFlow items={processSteps} />
      </Section>

      {/* Technology */}
      <Section tone="dark">
        <div className="m-split">
          <Reveal>
            <PipeDiagram />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="m-eyebrow m-eyebrow-light">The technology</span>
            <h2 className="m-title"><T hl="ultrasonic measurement.">Understanding</T></h2>
            <p className="m-lead">
              Ultrasonic water meters use sound waves to measure the movement of water through a pipe. The meter
              processes measurement signals to determine water consumption.
            </p>
            <CheckList
              light
              items={[
                "Measures water flow using ultrasonic technology",
                "Processes measurement signals electronically",
                "Provides consumption readings for supported applications",
              ]}
            />
            <Button to="/products" variant="white" className="m-mt">Discover the meter</Button>
          </Reveal>
        </div>
      </Section>

      {/* Reading journey */}
      <Section tone="tint">
        <SectionHead
          split
          eyebrow="The reading journey"
          title={<T hl="to water usage information.">From measurement</T>}
          lead="Understand how a meter reading can move from measurement to an accessible consumption record."
        />
        <ol className="m-journey">
          {journey.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.08} className="m-journey-step">
              <span className="m-icon"><Icon size={22} /></span>
              <div>
                <small>Step {String(i + 1).padStart(2, "0")}</small>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              {i < journey.length - 1 && <ArrowRight className="m-journey-arrow" size={20} aria-hidden="true" />}
            </Reveal>
          ))}
        </ol>
        <Note>Reading and communication methods depend on the selected meter model and system configuration.</Note>
      </Section>

      {/* Components */}
      <Section>
        <SectionHead
          split
          eyebrow="Inside the system"
          title={<T hl="behind the process.">The key components</T>}
          lead="Each component contributes to the measurement and reading process of a compatible smart water metering solution."
        >
          <Button to="/products#specifications" variant="outline" icon={ArrowUpRight} className="m-mt-sm">See specifications</Button>
        </SectionHead>
        <CardGrid items={components} cols={4} />
      </Section>

      <CtaBand
        eyebrow="Take the next step"
        title="Ready to understand smarter water measurement?"
        lead="Explore Pinnacle water meter solutions or connect with our team to find the right option for your application."
        actions={[
          { label: "Contact our team", to: "/contact" },
          { label: "Explore products", to: "/products" },
        ]}
      />
    </main>
  );
}
