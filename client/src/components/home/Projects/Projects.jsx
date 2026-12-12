import { Link } from "react-router-dom";
import { ROUTES } from "../../../constants/routes";
import { PROJECTS } from "../../../data/siteData";
import styles from "./Projects.module.css";

/** Home page projects and fabrication installations showcase grid. */
export function Projects() {
  return (
    <section className="section wrap" id="projects">
      <div className="section-head">
        <div>
          <div className="eyebrow dark">OUR WORK</div>
          <h2>
            Projects &amp; <em>capabilities</em>
          </h2>
        </div>
        <p>Integrated sheet metal ducting and MS/SS steel fabrication installations across Hyderabad and Telangana.</p>
      </div>
      <div className={styles.projectGrid}>
        {PROJECTS.map((p) => (
          <Link to={`${ROUTES.PROJECTS}/${p.slug}`} className={styles.projectCard} key={p.slug}>
            <img src={p.imageUrl} alt={`${p.title} — ${p.location}`} loading="lazy" decoding="async" />
            <div>
              <span>{p.category}</span>
              <h3>{p.title}</h3>
              <p>{p.location}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
