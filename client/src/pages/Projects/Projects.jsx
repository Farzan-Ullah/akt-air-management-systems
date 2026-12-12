import { useState } from "react";
import { Link } from "react-router-dom";
import { SeoHead } from "../../components/common/SeoHead/SeoHead";
import { ROUTES } from "../../constants/routes";
import { PROJECTS, SITE_SETTINGS } from "../../data/siteData";
import { PublicLayout } from "../../layouts/PublicLayout/PublicLayout";
import styles from "./Projects.module.css";

export function ProjectsPage() {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];
  const filtered = category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <PublicLayout>
      <SeoHead
        title={`Projects & Capabilities | ${SITE_SETTINGS.companyName}`}
        description="Commercial, pharmaceutical, and industrial HVAC ducting and MS/SS steel fabrication installations executed by AKT Air Management Systems in Hyderabad."
        canonicalPath={ROUTES.PROJECTS}
        pageType="CollectionPage"
        breadcrumbs={[
          { name: "Home", url: ROUTES.HOME },
          { name: "Projects", url: ROUTES.PROJECTS }
        ]}
      />

      <section className="page-banner">
        <div className="wrap">
          <div className="eyebrow">
            <span /> PORTFOLIO
          </div>
          <h1>Projects &amp; Fabrication Installations</h1>
          <p>Integrated HVAC ducting, cleanroom airflow, and custom steel fabrication across Telangana.</p>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="sr-only">Project Installations Portfolio</h2>
        <div className="filter-pills" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              className={`pill-btn ${category === cat ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.projectGrid}>
          {filtered.map((p) => (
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
    </PublicLayout>
  );
}
