import { MessageCircle } from "lucide-react";
import { FaqAccordion } from "./ui";

const faqs = [
  {
    q: "What is a smart water meter?",
    a: "A smart water meter measures water consumption. Depending on the model, it may also support electronic reading or communication features.",
  },
  {
    q: "Can I monitor water usage remotely?",
    a: "Remote monitoring depends on the selected meter model, its communication capabilities, and a compatible system.",
  },
  {
    q: "How do I choose the right meter?",
    a: "Consider your installation requirements, pipe size, expected flow range, and the technical specifications of the meter. Our team can help you choose.",
  },
  {
    q: "Where can I get product specifications?",
    a: "Contact the Pinnacle team to request the datasheet and available features for your required meter model.",
  },
  {
    q: "How can I contact Pinnacle?",
    a: "Use the enquiry form below, or the Get in Touch button at the top of any page.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="m-section">
      <div className="m-container m-faq-layout">
        <div className="m-faq-intro">
          <span className="m-eyebrow">FAQ</span>
          <h2 className="m-title">Questions about smart water meters?</h2>
          <p className="m-lead">
            Quick answers on specifications, installation and communication
            options. Can't find what you need?
          </p>
          <a href="#contact" className="m-btn m-btn-outline">
            <MessageCircle size={17} />
            Ask our team
          </a>
        </div>
        <FaqAccordion items={faqs} idPrefix="home-faq" />
      </div>
    </section>
  );
}
