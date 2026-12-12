import { Building2 } from "lucide-react";
import { INDUSTRIES } from "../../../data/siteData";
import styles from "./Industries.module.css";

/** Six-sector grid highlighting served industries and offered HVAC/steel services. */
export function Industries() {
  return (
    <section className="section section-soft" id="industries">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow dark">INDUSTRIES WE SERVE</div>
            <h2>
              Solutions across <em>critical sectors</em>
            </h2>
          </div>
          <p>Tailored HVAC ducting, cleanroom setups, and custom steel fabrication across Telangana and South India.</p>
        </div>
        <div className={styles.industriesGrid6}>
          {INDUSTRIES.map((ind) => (
            <article className={styles.industryCard} key={ind.slug}>
              <div className={styles.industryImg}>
                <img
                  src={ind.imageUrl}
                  alt={`${ind.title} HVAC ducting and steel fabrication`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className={styles.industryBody}>
                <div className={styles.industryTitleRow}>
                  <Building2 size={17} aria-hidden="true" />
                  <h3>{ind.title}</h3>
                </div>
                <p>{ind.description}</p>
                <div className="tag-list">
                  {ind.servicesOffered.map((sv) => (
                    <span className="tag-pill" key={sv}>
                      {sv}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
