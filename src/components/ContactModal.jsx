import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, Send, Loader2 } from "lucide-react";
import SubmitResult from "./SubmitResult";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  subject: "Product Enquiry",
  message: "",
};

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState("");

  // Closing always brings the next visit back to a fresh form view
  const close = () => {
    onClose();
    setStatus("idle");
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "533a4ca8-2473-47db-b62f-38dad3afc816",
          ...formData,
          from_name: "Pinnacle Smart Water Meter Website",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData(initialForm);
      } else {
        setStatus("error");
        setErrorMessage(result.message || "Unable to submit your enquiry. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Please check your internet connection and try again.");
    }
  };

  return createPortal(
    <div
      className="cm-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        className="cm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={status === "success" || status === "error" ? "cm-result-title" : "cm-title"}
      >
        <button
          type="button"
          className="cm-close"
          aria-label="Close"
          onClick={close}
        >
          <X size={20} />
        </button>

        <AnimatePresence mode="wait" initial={false}>
        {status === "success" || status === "error" ? (
          <SubmitResult
            key={status}
            type={status}
            titleId="cm-result-title"
            title={status === "success" ? "Enquiry sent!" : "Your enquiry wasn't sent"}
            message={
              status === "success"
                ? "Thank you for reaching out. We've received your enquiry and our team will get back to you."
                : errorMessage
            }
            primary={
              status === "success"
                ? { label: "Done", onClick: close }
                : { label: "Try again", onClick: () => setStatus("idle") }
            }
            secondary={
              status === "success"
                ? { label: "Send another enquiry", onClick: () => setStatus("idle") }
                : { label: "Close", onClick: close }
            }
          />
        ) : (
        <motion.div
          key="form"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
        <span className="cm-eyebrow">GET IN TOUCH</span>
        <h3 id="cm-title">Send us an enquiry</h3>
        <p className="cm-sub">Fields marked with * are required.</p>

        <form onSubmit={handleSubmit}>
          <div className="cm-grid">
            <div className="cm-field">
              <label htmlFor="cm-name">Full name *</label>
              <input
                id="cm-name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                autoFocus
              />
            </div>

            <div className="cm-field">
              <label htmlFor="cm-email">Email address *</label>
              <input
                id="cm-email"
                name="email"
                type="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="cm-field">
              <label htmlFor="cm-phone">Phone number</label>
              <input
                id="cm-phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="cm-field">
              <label htmlFor="cm-org">Company / Organization</label>
              <input
                id="cm-org"
                name="organization"
                type="text"
                placeholder="Your company name"
                value={formData.organization}
                onChange={handleChange}
              />
            </div>

            <div className="cm-field cm-full">
              <label htmlFor="cm-subject">Enquiry type *</label>
              <select
                id="cm-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option>Product Enquiry</option>
                <option>Technical Support</option>
                <option>Bulk Order</option>
                <option>Project Discussion</option>
                <option>Other</option>
              </select>
            </div>

            <div className="cm-field cm-full">
              <label htmlFor="cm-message">Your message *</label>
              <textarea
                id="cm-message"
                name="message"
                rows="4"
                placeholder="Tell us about your requirements..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="cm-submit" disabled={status === "sending"}>
            {status === "sending" ? (
              <>
                <Loader2 size={17} className="m-spin" /> Sending…
              </>
            ) : (
              <>
                Submit Enquiry <Send size={17} />
              </>
            )}
          </button>
        </form>
        </motion.div>
        )}
        </AnimatePresence>
      </div>
    </div>,
    document.body
  );
}
