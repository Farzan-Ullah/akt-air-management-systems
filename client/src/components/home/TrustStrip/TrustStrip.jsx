import { CORE_VALUE_STRIP } from "../../../data/siteData";
import styles from "./TrustStrip.module.css";

/** Four-column core manufacturing value highlight strip. */
export function TrustStrip() {
  return (
    <section className={styles.trustbar} aria-label="Core manufacturing strengths">
      <div className={`wrap ${styles.trustgrid}`}>
        {CORE_VALUE_STRIP.map((item) => (
          <div key={item.title}>
            <b>{item.title}</b>
            <span>{item.description}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
