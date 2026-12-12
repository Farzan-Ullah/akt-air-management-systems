import { Link } from "react-router-dom";
import { ArrowRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { ROUTES } from "../../../constants/routes";
import { PRODUCTS_SOLUTIONS_DATA, SITE_SETTINGS } from "../../../data/siteData";
import { toTelHref } from "../../../utils/contact";
import styles from "./CtaBanner.module.css";

/** Full-width BOQ inquiry and contact CTA strip. */
export function CtaBanner() {
  const { bottomCta } = PRODUCTS_SOLUTIONS_DATA;

  return (
    <section className={styles.contactStrip} id="contact">
      <div className={`wrap ${styles.productsCtaBanner}`}>
        <div className={styles.productsCtaCopy}>
          <span>{bottomCta.eyebrow}</span>
          <h2>{bottomCta.heading}</h2>
          <p>{bottomCta.description}</p>
          <div className={styles.productsCtaMeta}>
            <span>
              <MapPin size={14} aria-hidden="true" /> {SITE_SETTINGS.address}
            </span>
            <span>
              <Mail size={14} aria-hidden="true" />{" "}
              <a href={`mailto:${SITE_SETTINGS.email}`}>{SITE_SETTINGS.email}</a>
            </span>
            <span>
              <Globe size={14} aria-hidden="true" /> {SITE_SETTINGS.website}
            </span>
            {SITE_SETTINGS.phones?.length > 0 && (
              <span>
                <Phone size={14} aria-hidden="true" />{" "}
                {SITE_SETTINGS.phones.map((num, idx) => (
                  <span key={num}>
                    <a href={toTelHref(num)}>{num}</a>
                    {idx < SITE_SETTINGS.phones.length - 1 ? " / " : ""}
                  </span>
                ))}
              </span>
            )}
          </div>
        </div>
        <div className={styles.ctaActions}>
          <a className="btn btn-light" href="#quote">
            {bottomCta.ctaLabel} <ArrowRight size={17} aria-hidden="true" />
          </a>
          <Link className="btn btn-outline" to={ROUTES.CONTACT}>
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
