import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin, Building2, ArrowRight } from "lucide-react";
import { SeoHead } from "../../components/common/SeoHead/SeoHead";
import { ROUTES } from "../../constants/routes";
import { PAGE_SEO, PROJECTS, SITE_SETTINGS } from "../../data/siteData";
import { PublicLayout } from "../../layouts/PublicLayout/PublicLayout";
import styles from "./ProjectDetail.module.css";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <PublicLayout>
        <SeoHead
          title={`Project Not Found | ${SITE_SETTINGS.companyName}`}
          canonicalPath={ROUTES.PROJECTS}
          noindex
        />
        <div className="wrap section">
          <h1>Project not found</h1>
          <Link to={ROUTES.PROJECTS} className="btn btn-small" style={{ marginTop: 16 }}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to Projects
          </Link>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <SeoHead
        title={project.seo?.title || `${project.title} | ${SITE_SETTINGS.companyName}`}
        description={project.seo?.description || project.description}
        keywords={project.seo?.keywords || PAGE_SEO.projects.keywords}
        image={project.imageUrl}
        imageAlt={`${project.title} — ${project.location}`}
        canonicalPath={`${ROUTES.PROJECTS}/${project.slug}`}
        pageType="ItemPage"
        breadcrumbs={[
          { name: "Home", url: ROUTES.HOME },
          { name: "Projects", url: ROUTES.PROJECTS },
          { name: project.title, url: `${ROUTES.PROJECTS}/${project.slug}` }
        ]}
      />

      <section className="page-banner">
        <div className="wrap">
          <Link to={ROUTES.PROJECTS} className="breadcrumb-back">
            <ArrowLeft size={14} aria-hidden="true" /> All Projects
          </Link>
          <div className="eyebrow" style={{ marginTop: 14 }}>
            <span /> {project.category}
          </div>
          <h1>{project.title}</h1>
          <div className={styles.projectMetaRow}>
            <span><Building2 size={15} aria-hidden="true" /> {project.clientName}</span>
            <span><MapPin size={15} aria-hidden="true" /> {project.location}</span>
            <span><Calendar size={15} aria-hidden="true" /> {project.completionDate}</span>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className={styles.detailHeroImg}>
          <img src={project.imageUrl} alt={`${project.title} — ${project.location}`} decoding="async" />
        </div>
        <div className={styles.scopeWrap}>
          <h2 className={styles.scopeHeading}>Project Scope &amp; Execution</h2>
          <p className={styles.detailBodyText}>{project.fullDescription}</p>
        </div>
        <div className={styles.ctaWrap}>
          <Link to="/#quote" className="btn">
            Discuss a Similar Requirement <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
