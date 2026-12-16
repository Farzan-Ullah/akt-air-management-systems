import { Phone, Mail, MapPin, Clock, Globe, ExternalLink } from "lucide-react";
import { QuoteForm } from "../../components/common/QuoteForm/QuoteForm";
import { SeoHead } from "../../components/common/SeoHead/SeoHead";
import { ROUTES } from "../../constants/routes";
import { PAGE_SEO, SITE_SETTINGS } from "../../data/siteData";
import { PublicLayout } from "../../layouts/PublicLayout/PublicLayout";
import { toTelHref } from "../../utils/contact";
import styles from "./Contact.module.css";

const CONTACT_BREADCRUMBS = [
  { name: "Home", url: ROUTES.HOME },
  { name: "Contact Us", url: ROUTES.CONTACT }
];

export function ContactPage() {
  return (
    <PublicLayout>
      <SeoHead
        title={PAGE_SEO.contact.title}
        description={PAGE_SEO.contact.description}
        keywords={PAGE_SEO.contact.keywords}
        image={PAGE_SEO.contact.image}
        imageAlt={PAGE_SEO.contact.imageAlt}
        canonicalPath={ROUTES.CONTACT}
        pageType="ContactPage"
        breadcrumbs={CONTACT_BREADCRUMBS}
      />

      <section className="page-banner">
        <div className="wrap">
          <div className="eyebrow">
            <span /> CONTACT US
          </div>
          <h1>Get in Touch for Quotes &amp; Technical Consultations</h1>
          <p>
            Have a BOQ, CAD drawing, or site requirement for ducting or steel fabrication? Reach out to our
            engineering team for a fast, competitive estimate.
          </p>
        </div>
      </section>

      <section className="section section-soft">
        <div className={`wrap ${styles.quoteLayout}`}>
          <div>
            <div className="eyebrow dark">HEAD OFFICE &amp; WORKSHOP</div>
            <h2>
              {SITE_SETTINGS.shortName} <em>Pvt. Ltd.</em>
            </h2>
            <p>
              Visit our Hyderabad manufacturing facility or send your project specifications and drawings.
            </p>
            <div className={styles.contactPoints}>
              <p>
                <MapPin aria-hidden="true" />
                <span>
                  <strong>Office Address:</strong>
                  <br />
                  {SITE_SETTINGS.address}
                </span>
              </p>
              <p>
                <Mail aria-hidden="true" />
                <span>
                  <strong>Email:</strong>{" "}
                  <a href={`mailto:${SITE_SETTINGS.email}`} className="text-link" style={{ marginTop: 0 }}>
                    {SITE_SETTINGS.email}
                  </a>
                </span>
              </p>
              {SITE_SETTINGS.phones?.length > 0 && (
                <p>
                  <Phone aria-hidden="true" />
                  <span>
                    <strong>Phone:</strong>{" "}
                    {SITE_SETTINGS.phones.map((num, idx) => (
                      <span key={num}>
                        <a
                          href={toTelHref(num)}
                          className="text-link"
                          style={{ marginTop: 0 }}
                        >
                          {num}
                        </a>
                        {idx < SITE_SETTINGS.phones.length - 1 ? " / " : ""}
                      </span>
                    ))}
                  </span>
                </p>
              )}
              <p>
                <Globe aria-hidden="true" />
                <span>
                  <strong>Website:</strong> {SITE_SETTINGS.website}
                </span>
              </p>
              <p>
                <Clock aria-hidden="true" />
                <span>
                  <strong>Working Hours:</strong> {SITE_SETTINGS.businessHours}
                </span>
              </p>
              <p>
                <MapPin aria-hidden="true" />
                <a
                  href={SITE_SETTINGS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                  style={{ marginTop: 0 }}
                >
                  Open Patancheru, Hyderabad Location in Google Maps <ExternalLink size={14} aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>

          <QuoteForm />
        </div>
      </section>
    </PublicLayout>
  );
}
