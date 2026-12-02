import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin, Building2, ArrowRight } from "lucide-react";
import { PublicLayout } from "../../components/PublicLayout";
import { SeoHead } from "../../components/SeoHead";
import { PROJECTS, SITE_SETTINGS } from "../../data/siteData";

export function ProjectsPage() {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];
  const filtered = category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <PublicLayout>
      <SeoHead
        title={`Projects & Capabilities | ${SITE_SETTINGS.companyName}`}
        description="Commercial, pharmaceutical, and industrial HVAC ducting and MS/SS steel fabrication installations executed by AKT Air Management Systems in Hyderabad."
        canonicalPath="/projects"
        pageType="CollectionPage"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Projects", url: "/projects" }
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

        <div className="project-grid" style={{ marginTop: 28 }}>
          {filtered.map((p) => (
            <Link to={`/projects/${p.slug}`} className="project-card" key={p.slug}>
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

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <PublicLayout>
        <SeoHead
          title={`Project Not Found | ${SITE_SETTINGS.companyName}`}
          canonicalPath="/projects"
          noindex
        />
        <div className="wrap section">
          <h1>Project not found</h1>
          <Link to="/projects" className="btn btn-small" style={{ marginTop: 16 }}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to Projects
          </Link>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <SeoHead
        title={`${project.title} | ${SITE_SETTINGS.companyName}`}
        description={project.description}
        image={project.imageUrl}
        imageAlt={`${project.title} — ${project.location}`}
        canonicalPath={`/projects/${project.slug}`}
        pageType="ItemPage"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Projects", url: "/projects" },
          { name: project.title, url: `/projects/${project.slug}` }
        ]}
      />

      <section className="page-banner">
        <div className="wrap">
          <Link to="/projects" className="breadcrumb-back">
            <ArrowLeft size={14} aria-hidden="true" /> All Projects
          </Link>
          <div className="eyebrow" style={{ marginTop: 14 }}>
            <span /> {project.category}
          </div>
          <h1>{project.title}</h1>
          <div className="project-meta-row">
            <span><Building2 size={15} aria-hidden="true" /> {project.clientName}</span>
            <span><MapPin size={15} aria-hidden="true" /> {project.location}</span>
            <span><Calendar size={15} aria-hidden="true" /> {project.completionDate}</span>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="detail-hero-img" style={{ maxHeight: 480 }}>
          <img src={project.imageUrl} alt={`${project.title} — ${project.location}`} decoding="async" />
        </div>
        <div style={{ maxWidth: 820, marginTop: 32 }}>
          <h2 style={{ fontFamily: "Roboto, sans-serif", fontSize: 28 }}>Project Scope &amp; Execution</h2>
          <p className="detail-body-text">{project.fullDescription}</p>
        </div>
        <div style={{ marginTop: 32 }}>
          <Link to="/#quote" className="btn">
            Discuss a Similar Requirement <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
