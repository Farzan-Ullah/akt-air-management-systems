import { useState, FormEvent, ChangeEvent } from "react";
import { ArrowRight, CheckCircle2, Mail, Paperclip } from "lucide-react";
import { SITE_SETTINGS } from "../data/siteData";

const INQUIRY_SERVICE_OPTIONS = [
  "HVAC Ducting Fabrication",
  "Steel Fabrication & Handrails",
  "AHUs & Air Distribution",
  "Central AC AMC",
  "Other"
];

export function QuoteForm({ defaultService = "" }: { defaultService?: string }) {
  const [submitted, setSubmitted] = useState<Record<string, string> | null>(null);
  const [boqFileName, setBoqFileName] = useState("");
  const [error, setError] = useState("");

  function onBoqChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setBoqFileName(file ? file.name : "");
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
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
      <div className="success">
        <CheckCircle2 size={32} />
        <h3>Inquiry Summary Ready — {submitted.name}</h3>
        <p>
          Click below to send your specifications (and attach your CAD/BOQ file if applicable) directly to{" "}
          <strong>{SITE_SETTINGS.email}</strong>.
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a className="btn" href={mailHref}>
            <Mail size={16} /> Send via Email ({SITE_SETTINGS.email})
          </a>
          <button className="btn btn-ghost" type="button" onClick={() => setSubmitted(null)}>
            Prepare another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          Full Name / Company Name *
          <input name="name" required placeholder="Your name or company" />
        </label>
        <label>
          Phone Number *
          <input name="phone" required placeholder="+91 98XXXXXXXX" />
        </label>
        <label>
          Email Address
          <input name="email" type="email" placeholder="you@company.com" />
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

      <div className="form-grid">
        <label>
          Project Location &amp; Approximate Quantity
          <input
            name="locationQty"
            placeholder="e.g., Patancheru · 5,000 sq.ft GI ducting / 200 mtr SS railing"
          />
        </label>
        <label>
          BOQ / CAD Drawing Reference (optional)
          <div className="file-input-wrap">
            <Paperclip size={15} />
            <input type="file" accept=".pdf,.dwg,.dxf,.xls,.xlsx,.doc,.docx,image/*" onChange={onBoqChange} />
          </div>
          {boqFileName && <small className="file-selected-name">Selected: {boqFileName}</small>}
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

      {error && <p className="error">{error}</p>}

      <button className="btn" type="submit">
        Request Technical Estimate <ArrowRight size={17} />
      </button>
      <p className="fineprint">
        Or email your BOQ / CAD drawings directly to {SITE_SETTINGS.email}.
      </p>
    </form>
  );
}
