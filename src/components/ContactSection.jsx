import { Phone, Mail, Clock } from "lucide-react";
import EnquiryForm from "./EnquiryForm";

export default function ContactSection() {
  return (
    <section id="contact" className="m-section m-section-tint">
      <div className="m-container">
        <div className="m-contact">
          <aside className="m-contact-info">
            <span className="m-eyebrow m-eyebrow-light">Contact us</span>
            <h2 className="m-title">Let's discuss your water metering needs.</h2>
            <p className="m-lead">
              Tell us about your property and requirements. Our team will help
              you find the right meter and communication setup.
            </p>

            <ul className="m-contact-list">
              <li>
                <span className="m-icon m-icon-glass"><Phone size={18} /></span>
                <span>
                  <small>Call us</small>
                  <a href="tel:+919833395772">+91 98333 95772</a>
                </span>
              </li>
              <li>
                <span className="m-icon m-icon-glass"><Mail size={18} /></span>
                <span>
                  <small>Email</small>
                  <a href="mailto:sales@pinnnacleinfosys.com">sales@pinnnacleinfosys.com</a>
                </span>
              </li>
              <li>
                <span className="m-icon m-icon-glass"><Clock size={18} /></span>
                <span>
                  <small>Response</small>
                  We reply to enquiries by email or phone
                </span>
              </li>
            </ul>
          </aside>

          <div className="m-contact-form-wrap">
            <EnquiryForm source="Home page enquiry" phoneRequired />
          </div>
        </div>
      </div>
    </section>
  );
}
