import { useState } from "react";
import { Link } from "react-router-dom";
import { SeoHead } from "../../components/common/SeoHead/SeoHead";
import { ROUTES } from "../../constants/routes";
import { PAGE_SEO, PROJECTS } from "../../data/siteData";
import { PublicLayout } from "../../layouts/PublicLayout/PublicLayout";
import styles from "./Projects.module.css";

const PROJECTS_BREADCRUMBS = [
  { name: "Home", url: ROUTES.HOME },
  { name: "Projects", url: ROUTES.PROJECTS }
];
const PROJECTS_ITEM_LIST = {
  name: "AKT Air Management Systems Hyderabad & Telangana Projects",
  items: PROJECTS.map((p) => ({ name: p.title, url: `${ROUTES.PROJECTS}/${p.slug}` }))
};

export function ProjectsPage() {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];
  const filtered = category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <PublicLayout>
      <SeoHead
        title={PAGE_SEO.projects.title}
        description={PAGE_SEO.projects.description}
        keywords={PAGE_SEO.projects.keywords}
        image={PAGE_SEO.projects.image}
        imageAlt={PAGE_SEO.projects.imageAlt}
        canonicalPath={ROUTES.PROJECTS}
        pageType="CollectionPage"
        breadcrumbs={PROJECTS_BREADCRUMBS}
        itemListSchema={PROJECTS_ITEM_LIST}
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
