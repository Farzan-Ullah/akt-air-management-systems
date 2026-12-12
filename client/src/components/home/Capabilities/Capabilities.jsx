import { Link } from "react-router-dom";
import { ROUTES } from "../../../constants/routes";
import { CORE_CAPABILITIES } from "../../../data/siteData";
import styles from "./Capabilities.module.css";

/** Elevated three-column snapshot of core fabrication and air handling capabilities. */
export function Capabilities() {
  return (
    <section className={`section section-soft ${styles.angledTop}`} id="capabilities">
      <div className="wrap">
        <div className="section-head-centered">
          <div className="eyebrow dark eyebrow-centered">
            <span /> CORE CAPABILITIES SNAPSHOT <span />
          </div>
          <h2>
            Integrated Fabrication &amp; <em>Turnkey Air Solutions</em>
          </h2>
          <p>
            Combining in-house sheet metal HVAC duct manufacturing and MS/SS structural fabrication under one roof.
          </p>
          <Link to={ROUTES.CONTACT} className="btn btn-small" style={{ marginTop: 14 }}>
            CONTACT US
          </Link>
        </div>

        <div className={styles.capGrid}>
          {CORE_CAPABILITIES.map((cap) => (
            <Link
              to={cap.url}
              className={styles.capCard}
              key={cap.title}
              aria-label={`Read more about ${cap.title}`}
            >
              <div className={styles.capCardImg}>
                <img
                  src={cap.imageUrl}
                  alt={`${cap.title} — AKT Air Management Systems Hyderabad`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className={styles.capCardBody}>
                <h3>{cap.title}</h3>
                <p>{cap.description}</p>
                <span className={styles.capReadmore}>READ MORE →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
