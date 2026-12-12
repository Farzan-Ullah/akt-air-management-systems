import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Mail, MapPin, ChevronDown } from "lucide-react";
import { ROUTES } from "../../../constants/routes";
import { NAV_LINKS, SITE_SETTINGS } from "../../../data/siteData";
import styles from "./Header.module.css";

function NavAnchor({ url, label, onClick }) {
  const target = url.startsWith("#") ? `/${url}` : url;
  return (
    <Link to={target} onClick={onClick}>
      {label}
    </Link>
  );
}

/** Sticky two-tier site header with responsive navigation drawer. */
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
    <header className={`${styles.siteHeader} no-print`}>
      <div className={styles.headerTop}>
        <div className={`wrap ${styles.headerTopInner}`}>
          <div className={styles.headerTopLeft}>
            <a href={`mailto:${SITE_SETTINGS.email}`} className={styles.topMetaItem}>
              <Mail size={13} aria-hidden="true" /> {SITE_SETTINGS.email}
            </a>
            <span className={styles.topMetaItem}>
              <MapPin size={13} aria-hidden="true" /> Hyderabad
            </span>
          </div>
        </div>
      </div>

      <div className={styles.headerMain}>
        <div className={`wrap ${styles.nav}`}>
          <Link to={ROUTES.HOME} className={styles.brand} aria-label={`${SITE_SETTINGS.companyName} Home`}>
            <img
              src="/images/akt-logo.png"
              alt="AKT Air Management Systems Pvt. Ltd. — HVAC Ducting & Steel Fabrication"
              className={styles.headerLogoImg}
              decoding="async"
            />
          </Link>

          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>

          <nav
            className={`${styles.navlinks} ${open ? styles.navlinksShow : ""}`}
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className={styles.navDropdown}
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    className={`${styles.navDropBtn} ${
                      pathname.startsWith(ROUTES.SERVICES) ? styles.navDropBtnActive : ""
                    }`}
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    aria-expanded={dropdownOpen}
                  >
                    {item.label} <ChevronDown size={14} aria-hidden="true" />
                  </button>
                  <div
                    className={`${styles.navDropMenu} ${
                      dropdownOpen ? styles.navDropMenuOpen : ""
                    }`}
                  >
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
                  className={pathname === item.url ? styles.navActive : undefined}
                >
                  <NavAnchor url={item.url} label={item.label} onClick={() => setOpen(false)} />
                </span>
              )
            )}
            <Link
              className={`btn btn-small ${styles.navCta}`}
              to="/#quote"
              onClick={() => setOpen(false)}
            >
              Request a Quote
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
