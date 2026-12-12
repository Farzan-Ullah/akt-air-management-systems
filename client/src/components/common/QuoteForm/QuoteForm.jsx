import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail, Paperclip } from "lucide-react";
import { SITE_SETTINGS } from "../../../data/siteData";
import styles from "./QuoteForm.module.css";

const INQUIRY_SERVICE_OPTIONS = [
  "HVAC Ducting Fabrication",
  "Steel Fabrication & Handrails",
  "AHUs & Air Distribution",
  "Central AC AMC",
  "Other"
];

export function QuoteForm({ defaultService = "" }) {
  const [submitted, setSubmitted] = useState(null);
  const [boqFileName, setBoqFileName] = useState("");
  const [error, setError] = useState("");

  function onBoqChange(e) {
    const file = e.target.files?.[0];
    setBoqFileName(file ? file.name : "");
  }

  function submit(e) {
    e.preventDefault();
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (!data.name?.trim() || !data.phone?.trim()) {
      setError("Full Name / Company Name and Phone Number are required.");
      return;
    }
    setSubmitted({ ...data, boqFileName });
    setBoqFileName("");
    e.currentTarget.reset();
  }

  if (submitted) {
    const bodyText = [
      `Name / Company: ${submitted.name}`,
      `Phone: ${submitted.phone}`,
      submitted.email ? `Email: ${submitted.email}` : "",
      submitted.service ? `Service Required: ${submitted.service}` : "",
      submitted.locationQty ? `Project Location & Approx. Quantity: ${submitted.locationQty}` : "",
      submitted.boqFileName ? `BOQ / Drawing Selected: ${submitted.boqFileName} (please attach in email)` : "",
      submitted.message ? `Specifications / Message:\n${submitted.message}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    const mailHref = `mailto:${SITE_SETTINGS.email}?subject=${encodeURIComponent(
      `Quote & Technical Consultation - ${submitted.name}`
    )}&body=${encodeURIComponent(bodyText)}`;

    return (
      <div className={styles.success} role="status" aria-live="polite">
        <CheckCircle2 size={32} aria-hidden="true" />
        <h3>Inquiry Summary Ready — {submitted.name}</h3>
        <p>
          Click below to send your specifications (and attach your CAD/BOQ file if applicable) directly to{" "}
          <strong>{SITE_SETTINGS.email}</strong>.
        </p>
        <div className={styles.successActions}>
          <a className="btn" href={mailHref}>
            <Mail size={16} aria-hidden="true" /> Send via Email ({SITE_SETTINGS.email})
          </a>
          <button className="btn btn-ghost" type="button" onClick={() => setSubmitted(null)}>
            Prepare another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.quoteForm} onSubmit={submit} aria-label="Request a technical quote">
      <div className={styles.formGrid}>
        <label>
          Full Name / Company Name *
          <input name="name" required autoComplete="organization" placeholder="Your name or company" />
        </label>
        <label>
          Phone Number *
          <input name="phone" type="tel" required autoComplete="tel" placeholder="+91 98XXXXXXXX" />
        </label>
        <label>
          Email Address
          <input name="email" type="email" autoComplete="email" placeholder="you@company.com" />
        </label>
        <label>
          Service Required
          <select name="service" defaultValue={defaultService || ""}>
            <option value="">Select service required</option>
            {INQUIRY_SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.formGrid}>
        <label>
          Project Location &amp; Approximate Quantity
          <input
            name="locationQty"
            placeholder="e.g., Hyderabad · 5,000 sq.ft GI ducting / 200 mtr SS railing"
          />
        </label>
        <label>
          BOQ / CAD Drawing Reference (optional)
          <div className={styles.fileInputWrap}>
            <Paperclip size={15} aria-hidden="true" />
            <input type="file" accept=".pdf,.dwg,.dxf,.xls,.xlsx,.doc,.docx,image/*" onChange={onBoqChange} />
          </div>
          {boqFileName && <small className={styles.fileSelectedName}>Selected: {boqFileName}</small>}
        </label>
      </div>

      <label>
        Message / Specifications
        <textarea
          name="message"
          rows={4}
          placeholder="Share sheet gauge, steel grade (MS / SS 304 / SS 316), AHU CFM, or project schedule..."
        />
      </label>

      {error && <p className={styles.error} role="alert">{error}</p>}

      <button className="btn" type="submit">
        Request Technical Estimate <ArrowRight size={17} aria-hidden="true" />
      </button>
      <p className={styles.fineprint}>
        Or email your BOQ / CAD drawings directly to {SITE_SETTINGS.email}.
      </p>
    </form>
  );
}
