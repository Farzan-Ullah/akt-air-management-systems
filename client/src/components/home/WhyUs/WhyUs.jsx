import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "../../../constants/routes";
import { WHY_CHOOSE_AKT } from "../../../data/siteData";
import styles from "./WhyUs.module.css";

/** Dark four-pillar section explaining AKT engineering and execution advantages. */
export function WhyUs() {
  return (
    <section className={styles.darkband} id="why-us">
      <div className={`wrap ${styles.darkbandInner}`}>
        <div>
          <div className="eyebrow">WHY CHOOSE AKT AIR MANAGEMENT SYSTEMS?</div>
          <h2>
            Unique. Precision.
            <br />
            <em>Built to Standard.</em>
          </h2>
          <p className={styles.leadCopy}>
            From site survey and fabrication in Patancheru/Hyderabad to installation, testing, and commissioning, we maintain strict compliance with SMACNA and IS standards.
          </p>
          <Link to={ROUTES.ABOUT} className="btn btn-small" style={{ marginTop: 18 }}>
            Our Manufacturing Edge <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.steps}>
          {WHY_CHOOSE_AKT.map((item, i) => (
            <div key={item.title}>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <div>
                <strong className={styles.stepTitle}>{item.title}</strong>
                <span className={styles.stepDesc}>{item.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
