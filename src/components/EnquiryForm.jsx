import { useState } from "react";
import { Send, Loader2 } from "lucide-react";
import SubmitResult from "./SubmitResult";

const SUBJECTS = ["Product Enquiry", "Technical Support", "Bulk Order", "Project Discussion", "Other"];

/* Shared enquiry form (home page + contact page). Submits via Web3Forms. */
export default function EnquiryForm({ source = "Website enquiry", withSubject = false, phoneRequired = false }) {
  const initial = { name: "", email: "", phone: "", company: "", subject: SUBJECTS[0], message: "" };
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [error, setError] = useState("");

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "533a4ca8-2473-47db-b62f-38dad3afc816",
          from_name: "Pinnacle Smart Water Meter Website",
          ...form,
          subject: withSubject ? form.subject : source,
          source,
        }),
      });
      const result = await res.json();
      if (result.success) {
        setStatus("success");
        setForm(initial);
      } else {
        setStatus("error");
        setError(result.message || "Unable to submit your enquiry. Please try again.");
      }
    } catch {
      setStatus("error");
      setError("Please check your internet connection and try again.");
    }
  };

  if (status === "success" || status === "error") {
    const ok = status === "success";
    return (
      <SubmitResult
        type={status}
        title={ok ? "Enquiry sent!" : "Your enquiry wasn't sent"}
        message={
          ok
            ? "Thank you for reaching out. We've received your enquiry and our team will get back to you."
            : error
        }
        primary={{ label: ok ? "Send another enquiry" : "Try again", onClick: () => setStatus("idle") }}
      />
    );
  }

  return (
    <form className="m-form" onSubmit={onSubmit}>
      <div className="m-form-grid">
        <label className="m-field">
          <span>Full name <em>*</em></span>
          <input name="name" value={form.name} onChange={onChange} autoComplete="name" required />
        </label>
        <label className="m-field">
          <span>Email <em>*</em></span>
          <input type="email" name="email" value={form.email} onChange={onChange} autoComplete="email" required />
        </label>
        <label className="m-field">
          <span>Phone {phoneRequired ? <em>*</em> : <small>(optional)</small>}</span>
          <input type="tel" name="phone" value={form.phone} onChange={onChange} autoComplete="tel" required={phoneRequired} />
        </label>
        <label className="m-field">
          <span>Company <small>(optional)</small></span>
          <input name="company" value={form.company} onChange={onChange} autoComplete="organization" />
        </label>
      </div>

      {withSubject && (
        <fieldset className="m-field m-chips-field">
          <legend>Enquiry type <em>*</em></legend>
          <div className="m-chips">
            {SUBJECTS.map((s) => (
              <label key={s} className={`m-chip${form.subject === s ? " is-on" : ""}`}>
                <input type="radio" name="subject" value={s} checked={form.subject === s} onChange={onChange} />
                {s}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <label className="m-field">
        <span>Your requirements <em>*</em></span>
        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={onChange}
          placeholder="Property type, number of units, pipe size, location…"
          required
        />
      </label>

      <button type="submit" className="m-btn m-btn-primary m-btn-block" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <Loader2 size={18} className="m-spin" /> Sending…
          </>
        ) : (
          <>
            Submit enquiry <Send size={17} />
          </>
        )}
      </button>
      <p className="m-form-note">Your information will be used to respond to your enquiry. Please don't include sensitive personal information.</p>
    </form>
  );
}
