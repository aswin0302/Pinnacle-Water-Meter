import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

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
      setError("Something went wrong. Please check your connection and try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="m-form-success" role="status">
        <CheckCircle2 size={44} />
        <h3>Thank you, your enquiry is on its way.</h3>
        <p>Our team will get back to you shortly.</p>
        <button type="button" className="m-btn m-btn-outline" onClick={() => setStatus("idle")}>
          Send another enquiry
        </button>
      </div>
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

      {status === "error" && (
        <p className="m-form-error" role="alert">
          <AlertCircle size={16} /> {error}
        </p>
      )}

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
