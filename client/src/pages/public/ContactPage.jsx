import { Phone, Mail, MapPin, Clock, Globe, ExternalLink } from "lucide-react";
import { PublicLayout } from "../../components/PublicLayout";
import { QuoteForm } from "../../components/QuoteForm";
import { SeoHead } from "../../components/SeoHead";
import { SITE_SETTINGS } from "../../data/siteData";

export function ContactPage() {
  return (
    <PublicLayout>
      <SeoHead
        title={`Contact Us | ${SITE_SETTINGS.companyName}`}
        description="Contact AKT Air Management Systems Pvt. Ltd. at M G Road, Patancheru, Hyderabad for GI/SS HVAC ducting, MS/SS steel fabrication, AHU & Central AC AMC quotes."
        canonicalPath="/contact"
        pageType="ContactPage"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Contact Us", url: "/contact" }
        ]}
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
        <div className="wrap quote-layout">
          <div>
            <div className="eyebrow dark">HEAD OFFICE &amp; WORKSHOP</div>
            <h2>
              {SITE_SETTINGS.shortName} <em>Pvt. Ltd.</em>
            </h2>
            <p>
              Visit our Patancheru manufacturing facility or send your project specifications and drawings.
            </p>
            <div className="contact-points">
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
                          href={`tel:${num.replace(/\s+/g, "")}`}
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
                  Open Patancheru Location in Google Maps <ExternalLink size={14} aria-hidden="true" />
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
