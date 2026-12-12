import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  Globe,
  Navigation
} from "lucide-react";
import { NAV_LINKS, SITE_SETTINGS } from "../data/siteData";

function WhatsAppIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.33 4.97L2 22l5.25-1.38c1.46.79 3.1 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2Zm5.76 14.08c-.24.68-1.42 1.31-1.97 1.39-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.04.9 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.49.22.57.35.07.12.07.72-.17 1.4Z" />
    </svg>
  );
}

function getWhatsAppHref() {
  const digits = (SITE_SETTINGS.whatsapp || SITE_SETTINGS.phone || "").replace(/\D/g, "");
  if (!digits) return null;
  const text = encodeURIComponent(SITE_SETTINGS.whatsappMessage || "");
  return text ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/${digits}`;
}

function NavAnchor({ url, label, onClick }) {
  const target = url.startsWith("#") ? `/${url}` : url;
  return (
    <Link to={target} onClick={onClick}>
      {label}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    setOpen(false);
    setDropdownOpen(false);
  }, [pathname, search, hash]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="wrap header-top-inner">
          <div className="header-top-left">
            <a href={`mailto:${SITE_SETTINGS.email}`} className="top-meta-item">
              <Mail size={13} aria-hidden="true" /> {SITE_SETTINGS.email}
            </a>
            <span className="top-meta-item">
              <MapPin size={13} aria-hidden="true" /> Hyderabad
            </span>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="wrap nav">
          <Link to="/" className="brand" aria-label={`${SITE_SETTINGS.companyName} Home`}>
            <img
              src="/images/akt-logo.png"
              alt="AKT Air Management Systems Pvt. Ltd. — HVAC Ducting & Steel Fabrication"
              className="header-logo-img"
              decoding="async"
            />
          </Link>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>

          <nav className={open ? "navlinks show" : "navlinks"} aria-label="Primary navigation">
            {NAV_LINKS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="nav-dropdown"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    className={`nav-drop-btn ${pathname.startsWith("/services") ? "active" : ""}`}
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    aria-expanded={dropdownOpen}
                  >
                    {item.label} <ChevronDown size={14} aria-hidden="true" />
                  </button>
                  <div className={`nav-drop-menu ${dropdownOpen ? "open" : ""}`}>
                    {item.children.map((sub) => (
                      <Link key={sub.url} to={sub.url} onClick={() => setOpen(false)}>
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <span
                  key={item.url}
                  className={pathname === item.url ? "nav-active" : undefined}
                >
                  <NavAnchor url={item.url} label={item.label} onClick={() => setOpen(false)} />
                </span>
              )
            )}
            <Link className="btn btn-small" to="/#quote" onClick={() => setOpen(false)}>
              Request a Quote
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const whatsappHref = getWhatsAppHref();

  return (
    <footer className="site-footer-dark">
      <div className="wrap footer-dark-grid">
        <div>
          <Link to="/" className="footer-logo-link" aria-label={`${SITE_SETTINGS.companyName} Home`}>
            <img
              src="/images/akt-logo.png"
              alt="AKT Air Management Systems Pvt. Ltd. — Hyderabad"
              className="footer-logo-img"
              loading="lazy"
              decoding="async"
            />
          </Link>
          <p className="footer-dark-desc">{SITE_SETTINGS.footerDescription}</p>
          <Link
            to="/about"
            className="footer-readmore"
            aria-label="Read more about AKT Air Management Systems Pvt. Ltd."
          >
            Read More →
          </Link>
        </div>

        <div>
          <h4>Our Address</h4>
          <p className="footer-dark-item">
            <MapPin size={15} aria-hidden="true" />
            <span>{SITE_SETTINGS.address}</span>
          </p>
          <a
            href={SITE_SETTINGS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-readmore"
            aria-label="Get directions to AKT Air Management Systems Patancheru, Hyderabad location on Google Maps"
          >
            Get Directions →
          </a>
        </div>

        <div>
          <h4>Our Contacts</h4>
          {SITE_SETTINGS.phones?.length > 0 && (
            <div className="footer-dark-item">
              <Phone size={15} aria-hidden="true" />
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {SITE_SETTINGS.phones.map((num) => (
                  <a key={num} href={`tel:${num.replace(/\s+/g, "")}`}>
                    {num}
                  </a>
                ))}
              </div>
            </div>
          )}
          <p className="footer-dark-item">
            <Mail size={15} aria-hidden="true" />
            <a href={`mailto:${SITE_SETTINGS.email}`}>{SITE_SETTINGS.email}</a>
          </p>
          <p className="footer-dark-item">
            <Globe size={15} aria-hidden="true" />
            <span>{SITE_SETTINGS.website}</span>
          </p>
          <p className="footer-dark-item">
            <Clock size={15} aria-hidden="true" />
            <span>{SITE_SETTINGS.businessHours}</span>
          </p>
        </div>

        <div>
          <h4>Important Links</h4>
          <nav className="footer-dark-links" aria-label="Footer navigation">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services?group=ducting">HVAC Ducting Fabrication</Link>
            <Link to="/services?group=steel">Steel Fabrication Works</Link>
            <Link to="/services?group=hvac">AHUs &amp; Air Distribution</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact Us</Link>
          </nav>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="wrap footer-bottom-inner">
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
        className="float-direction-btn"
        aria-label="Directions to Patancheru, Hyderabad office"
        title="Directions to Patancheru, Hyderabad"
      >
        <Navigation size={20} aria-hidden="true" />
      </a>

      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="float-whatsapp-btn no-print"
          aria-label={`Chat on WhatsApp (${SITE_SETTINGS.phone})`}
          title="Chat with us on WhatsApp"
        >
          <WhatsAppIcon size={32} />
        </a>
      )}
    </footer>
  );
}

export function PublicLayout({ children }) {
  return (
    <>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
