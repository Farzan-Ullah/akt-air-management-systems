import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { SITE_SETTINGS } from "../../../data/siteData";
import { toTelHref } from "../../../utils/contact";
import { QuoteForm } from "../../common/QuoteForm/QuoteForm";
import styles from "./QuoteSection.module.css";

/** Embedded inquiry section with Hyderabad contact info and QuoteForm. */
export function QuoteSection() {
  return (
    <section className="section section-soft no-print" id="quote">
      <div className={`wrap ${styles.quoteLayout}`}>
        <div>
          <div className="eyebrow dark">REQUEST A QUOTE</div>
          <h2>
            Get in touch for <em>technical consultations.</em>
          </h2>
          <p>
            Have a BOQ, CAD drawing, or site requirement for ducting or steel fabrication? Reach out to our engineering
            team for a fast, competitive estimate.
          </p>
          <div className={styles.contactPoints}>
            <p>
              <MapPin aria-hidden="true" />
              <span>{SITE_SETTINGS.address}</span>
            </p>
            <p>
              <Mail aria-hidden="true" />
              <a href={`mailto:${SITE_SETTINGS.email}`}>{SITE_SETTINGS.email}</a>
            </p>
            {SITE_SETTINGS.phones?.length > 0 && (
              <p>
                <Phone aria-hidden="true" />
                <span>
                  {SITE_SETTINGS.phones.map((num, idx) => (
                    <span key={num}>
                      <a href={toTelHref(num)}>{num}</a>
                      {idx < SITE_SETTINGS.phones.length - 1 ? " / " : ""}
                    </span>
                  ))}
                </span>
              </p>
            )}
            <p>
              <Clock aria-hidden="true" /> {SITE_SETTINGS.businessHours}
            </p>
            <p>
              <ShieldCheck aria-hidden="true" /> Adhering to SMACNA / IS standards
            </p>
          </div>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
