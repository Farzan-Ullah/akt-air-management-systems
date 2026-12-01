import { useEffect, useState, ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Wind,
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

function NavAnchor({
  url,
  label,
  onClick
}: {
  url: string;
  label: string;
  onClick: () => void;
}) {
  if (url.startsWith("#") || url.startsWith("/#")) {
    return (
      <a href={url.startsWith("#") ? `/${url}` : url} onClick={onClick}>
        {label}
      </a>
    );
  }
  return (
    <Link to={url} onClick={onClick}>
      {label}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="wrap header-top-inner">
          <div className="header-top-left">
            <span className="top-meta-item">
              <Clock size={13} /> {SITE_SETTINGS.businessHours}
            </span>
            <a href={`mailto:${SITE_SETTINGS.email}`} className="top-meta-item">
              <Mail size={13} /> {SITE_SETTINGS.email}
            </a>
            <span className="top-meta-item top-meta-hide-sm">
              <MapPin size={13} /> Patancheru, Hyderabad
            </span>
          </div>
          <Link to="/contact" className="header-top-cta">
            CONTACT US
          </Link>
        </div>
      </div>

      <div className="header-main">
        <div className="wrap nav">
          <Link to="/" className="brand">
            <span className="brandmark">
              <Wind />
            </span>
            <span>
              {SITE_SETTINGS.shortName}
              <small>PVT. LTD. · DUCTING &amp; STEEL FABRICATION</small>
            </span>
          </Link>

          <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>

          <nav className={open ? "navlinks show" : "navlinks"}>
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
                  >
                    {item.label} <ChevronDown size={14} />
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
            <a className="btn btn-small" href="/#quote" onClick={() => setOpen(false)}>
              Request a Quote
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer-dark">
      <div className="wrap footer-dark-grid">
        <div>
          <div className="brand footer-brand-dark">
            <span className="brandmark">
              <Wind />
            </span>
            <span>
              {SITE_SETTINGS.shortName}
              <small>PRIVATE LIMITED</small>
            </span>
          </div>
          <p className="footer-dark-desc">{SITE_SETTINGS.footerDescription}</p>
          <Link to="/about" className="footer-readmore">
            Read More →
          </Link>
        </div>

        <div>
          <h4>Our Address</h4>
          <p className="footer-dark-item">
            <MapPin size={15} />
            <span>{SITE_SETTINGS.address}</span>
          </p>
          <a
            href={SITE_SETTINGS.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-readmore"
          >
            Get Directions →
          </a>
        </div>

        <div>
          <h4>Our Contacts</h4>
          {SITE_SETTINGS.phone && (
            <p className="footer-dark-item">
              <Phone size={15} /> <span>{SITE_SETTINGS.phone}</span>
            </p>
          )}
          <p className="footer-dark-item">
            <Mail size={15} />
            <a href={`mailto:${SITE_SETTINGS.email}`}>{SITE_SETTINGS.email}</a>
          </p>
          <p className="footer-dark-item">
            <Globe size={15} />
            <span>{SITE_SETTINGS.website}</span>
          </p>
          <p className="footer-dark-item">
            <Clock size={15} />
            <span>{SITE_SETTINGS.businessHours}</span>
          </p>
        </div>

        <div>
          <h4>Important Links</h4>
          <div className="footer-dark-links">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services?group=ducting">HVAC Ducting Fabrication</Link>
            <Link to="/services?group=steel">Steel Fabrication Works</Link>
            <Link to="/services?group=hvac">AHUs &amp; Air Distribution</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="wrap footer-bottom-inner">
          <span>
            © {new Date().getFullYear()} {SITE_SETTINGS.companyName}. All Rights Reserved.
          </span>
          <span>Patancheru Industrial Hub, Hyderabad, Telangana</span>
        </div>
      </div>

      <a
        href={SITE_SETTINGS.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="float-direction-btn"
        aria-label="Directions to Patancheru workshop"
        title="Directions to Patancheru Workshop"
      >
        <Navigation size={20} />
      </a>
    </footer>
  );
}

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
