import { Link } from "react-router-dom";
import { ArrowRight, Factory } from "lucide-react";
import { ROUTES } from "../../../constants/routes";
import { PRODUCTS_SOLUTIONS_DATA, SITE_SETTINGS } from "../../../data/siteData";
import styles from "./IntroAbout.module.css";

/** Home page introduction and company manufacturing overview section. */
export function IntroAbout() {
  const { intro } = PRODUCTS_SOLUTIONS_DATA;

  return (
    <section className={`section wrap ${styles.intro}`} id="about">
      <div className={styles.introImage}>
        <img
          src={SITE_SETTINGS.aboutImageUrl}
          alt="Commercial Air Handling Units and HVAC ducting manufactured in Hyderabad"
          loading="lazy"
          decoding="async"
        />
        <div className={styles.imageLabel}>
          <Factory size={22} aria-hidden="true" />
          <span>
            Patancheru, Hyderabad
            <br />
            M.G. Road, Telangana
          </span>
        </div>
      </div>
      <div className={styles.introCopy}>
        <div className="eyebrow dark">{intro.eyebrow}</div>
        <h2>
          Engineered for Airflow Efficiency, <em>Built for Industrial Durability</em>
        </h2>
        <p>{intro.description}</p>
        <div className={styles.inlineLinksRow}>
          <Link
            to={ROUTES.ABOUT}
            className="btn btn-small"
            aria-label="Read more about AKT Air Management Systems Pvt. Ltd."
          >
            READ MORE <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to={ROUTES.CONTACT} className="text-link" style={{ marginTop: 0 }}>
            Talk to our engineers <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
