import { motion } from "framer-motion";
import { ArrowUpRight, Gauge, Radio, ShieldCheck } from "lucide-react";
import { ParallaxImg, ParallaxLayer } from "./Parallax";
import {
  PageHero,
  PhotoVisual,
  Section,
  SectionHead,
  CardGrid,
  NumberList,
  StepFlow,
  CheckList,
  CtaBand,
  Reveal,
  Button,
  T,
} from "./ui";

/* One template for Apartments, Villas, Hotels and Industries.
   Content lives in src/data/solutions.js */
export default function SolutionPage({ data }) {
  const { hero, challenge, solution, capabilities, extra, benefits, cta } = data;

  return (
    <main className="m-page">
      <PageHero
        crumbs={[{ label: "Solutions" }, { label: hero.crumb }]}
        eyebrow={hero.eyebrow}
        title={<T hl={hero.hl}>{hero.title}</T>}
        lead={hero.lead}
        actions={[hero.primary, { label: "Explore products", to: "/products" }]}
        points={hero.points}
        visual={<PhotoVisual src={hero.image} alt={hero.alt} chip={hero.chip} />}
      />

      {/* Challenge */}
      <Section>
        <SectionHead split eyebrow={challenge.eyebrow} title={<T hl={challenge.hl}>{challenge.title}</T>} lead={challenge.lead} />
        <CardGrid items={challenge.items} cols={3} />
      </Section>

      {/* Solution (dark split) */}
      <Section tone="dark">
        <div className="m-split">
          <Reveal className="m-solution-visual">
            <div className="m-solution-stage">
              {/* Depth layers: rings sink, meter rises, tags trail behind */}
              <ParallaxLayer speed={60} className="m-layer-fill" aria-hidden="true">
                <div className="m-hero-ring m-hero-ring-1" />
                <div className="m-hero-ring m-hero-ring-2" />
              </ParallaxLayer>
              <ParallaxLayer speed={-110} className="m-layer-center">
                <motion.img
                  src={`${import.meta.env.BASE_URL}images/water-meter02.png`}
                  alt="Pinnacle smart water meter"
                  loading="lazy"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </ParallaxLayer>
            </div>
            <ParallaxLayer speed={40} className="m-solution-tags">
              <span><Gauge size={15} /> Ultrasonic</span>
              <span><Radio size={15} /> Remote reading*</span>
              <span><ShieldCheck size={15} /> IP68</span>
            </ParallaxLayer>
            <small className="m-solution-foot">*Where a compatible communication system is configured.</small>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="m-eyebrow m-eyebrow-light">{solution.eyebrow}</span>
            <h2 className="m-title"><T hl={solution.hl}>{solution.title}</T></h2>
            <p className="m-lead">{solution.lead}</p>
            <CheckList items={solution.points} light />
            <Button to={solution.link.to} variant="white" icon={ArrowUpRight} className="m-mt">
              {solution.link.label}
            </Button>
          </Reveal>
        </div>
      </Section>

      {/* Capabilities */}
      <Section tone="tint">
        <SectionHead split eyebrow={capabilities.eyebrow} title={<T hl={capabilities.hl}>{capabilities.title}</T>} lead={capabilities.lead} />
        <CardGrid items={capabilities.items} cols={capabilities.items.length > 4 ? 3 : capabilities.items.length} />
      </Section>

      {/* Applications or process */}
      <Section>
        <SectionHead
          split={extra.type === "applications"}
          center={extra.type === "process"}
          eyebrow={extra.eyebrow}
          title={<T hl={extra.hl}>{extra.title}</T>}
          lead={extra.lead}
        />
        {extra.type === "process" ? (
          <StepFlow items={extra.items} />
        ) : (
          <div className="m-apps">
            <Reveal className="m-apps-feature">
              <ParallaxImg src={`${import.meta.env.BASE_URL}${hero.image}`} amount={10} loading="lazy" />
              <div className="m-apps-feature-body">
                <span className="m-card-tag m-card-tag-light">{extra.feature.tag}</span>
                <h3>{extra.feature.title}</h3>
                <p>{extra.feature.text}</p>
              </div>
            </Reveal>
            <NumberList items={extra.items} cols={1} />
          </div>
        )}
      </Section>

      {/* Benefits */}
      <Section tone="tint">
        <div className="m-sticky-split">
          <Reveal className="m-sticky-intro">
            <span className="m-eyebrow">{benefits.eyebrow}</span>
            <h2 className="m-title"><T hl={benefits.hl}>{benefits.title}</T></h2>
            <p className="m-lead">{benefits.lead}</p>
            <Button to="/contact" variant="primary" className="m-mt">Discuss your requirements</Button>
          </Reveal>
          <NumberList items={benefits.items} cols={2} />
        </div>
      </Section>

      <CtaBand
        eyebrow={cta.eyebrow}
        title={cta.title}
        lead={cta.lead}
        actions={[{ label: "Talk to our team", to: "/contact" }, { label: "Explore products", to: "/products" }]}
      />
    </main>
  );
}
