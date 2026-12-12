import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Globe, Navigation } from "lucide-react";
import { ROUTES } from "../../../constants/routes";
import { SITE_SETTINGS } from "../../../data/siteData";
import { toTelHref } from "../../../utils/contact";
import { WhatsAppFloat } from "../WhatsAppFloat/WhatsAppFloat";
import styles from "./Footer.module.css";

/** Dark site footer with contact details, navigation links, and floating CTAs. */
export function Footer() {
  return (
    <footer className={`${styles.siteFooterDark} no-print`}>
      <div className={`wrap ${styles.footerDarkGrid}`}>
        <div>
          <Link to={ROUTES.HOME} className={styles.footerLogoLink} aria-label={`${SITE_SETTINGS.companyName} Home`}>
            <img
              src="/images/akt-logo.png"
              alt="AKT Air Management Systems Pvt. Ltd. — Hyderabad"
              className={styles.footerLogoImg}
              loading="lazy"
              decoding="async"
            />
          </Link>
          <p className={styles.footerDarkDesc}>{SITE_SETTINGS.footerDescription}</p>
          <Link
            to={ROUTES.ABOUT}
            className={styles.footerReadmore}
            aria-label="Read more about AKT Air Management Systems Pvt. Ltd."
          >
            Read More →
          </Link>
        </div>

        <div>
          <h4>Our Address</h4>
          <p className={styles.footerDarkItem}>
            <MapPin size={15} aria-hidden="true" />
            <span>{SITE_SETTINGS.address}</span>
          </p>
          <a
            href={SITE_SETTINGS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footerReadmore}
            aria-label="Get directions to AKT Air Management Systems Patancheru, Hyderabad location on Google Maps"
          >
            Get Directions →
          </a>
        </div>

        <div>
          <h4>Our Contacts</h4>
          {SITE_SETTINGS.phones?.length > 0 && (
            <div className={styles.footerDarkItem}>
              <Phone size={15} aria-hidden="true" />
              <div className={styles.footerPhoneList}>
                {SITE_SETTINGS.phones.map((num) => (
                  <a key={num} href={toTelHref(num)}>
                    {num}
                  </a>
                ))}
              </div>
            </div>
          )}
          <p className={styles.footerDarkItem}>
            <Mail size={15} aria-hidden="true" />
            <a href={`mailto:${SITE_SETTINGS.email}`}>{SITE_SETTINGS.email}</a>
          </p>
          <p className={styles.footerDarkItem}>
            <Globe size={15} aria-hidden="true" />
            <span>{SITE_SETTINGS.website}</span>
          </p>
          <p className={styles.footerDarkItem}>
            <Clock size={15} aria-hidden="true" />
            <span>{SITE_SETTINGS.businessHours}</span>
          </p>
        </div>

        <div>
          <h4>Important Links</h4>
          <nav className={styles.footerDarkLinks} aria-label="Footer navigation">
            <Link to={ROUTES.HOME}>Home</Link>
            <Link to={ROUTES.ABOUT}>About Us</Link>
            <Link to={`${ROUTES.SERVICES}?group=ducting`}>HVAC Ducting Fabrication</Link>
            <Link to={`${ROUTES.SERVICES}?group=steel`}>Steel Fabrication Works</Link>
            <Link to={`${ROUTES.SERVICES}?group=hvac`}>AHUs &amp; Air Distribution</Link>
            <Link to={ROUTES.PROJECTS}>Projects</Link>
            <Link to={ROUTES.CONTACT}>Contact Us</Link>
          </nav>
        </div>
      </div>

      <div className={styles.footerBottomBar}>
        <div className={`wrap ${styles.footerBottomInner}`}>
          <span>
            © {new Date().getFullYear()} {SITE_SETTINGS.companyName}. All Rights Reserved.
          </span>
          <span>Patancheru, Hyderabad, Telangana, India</span>
        </div>
      </div>

      <a
        href={SITE_SETTINGS.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.floatDirectionBtn} no-print`}
        aria-label="Directions to Patancheru, Hyderabad office"
        title="Directions to Patancheru, Hyderabad"
      >
        <Navigation size={20} aria-hidden="true" />
      </a>

      <WhatsAppFloat />
    </footer>
  );
}
