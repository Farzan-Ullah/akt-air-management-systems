import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { QuoteForm } from "../../components/common/QuoteForm/QuoteForm";
import { SeoHead } from "../../components/common/SeoHead/SeoHead";
import { ROUTES } from "../../constants/routes";
import { SERVICES, SITE_SETTINGS } from "../../data/siteData";
import { PublicLayout } from "../../layouts/PublicLayout/PublicLayout";
import styles from "./ServiceDetail.module.css";

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <PublicLayout>
        <SeoHead
          title={`Product or Service Not Found | ${SITE_SETTINGS.companyName}`}
          canonicalPath={ROUTES.SERVICES}
          noindex
        />
        <div className="wrap section">
          <h1>Product / Service not found</h1>
          <Link to={ROUTES.SERVICES} className="btn btn-small" style={{ marginTop: 16 }}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to Products &amp; Services
          </Link>
        </div>
      </PublicLayout>
    );
  }

  const defaultQuoteOpt =
    service.group === "ducting"
      ? "HVAC Ducting Fabrication"
      : service.group === "steel"
      ? "Steel Fabrication & Handrails"
      : service.slug.includes("amc")
      ? "Central AC AMC"
      : "AHUs & Air Distribution";

  return (
    <PublicLayout>
      <SeoHead
        title={service.seo?.title || `${service.title} | ${SITE_SETTINGS.companyName}`}
        description={service.seo?.description || `${service.title} in Hyderabad — ${service.shortDescription}`}
        keywords={
          service.seo?.keywords ||
          `${service.title} Hyderabad, ${service.category} Telangana, ${SITE_SETTINGS.seo.defaultKeywords}`
        }
        image={service.imageUrl}
        imageAlt={`${service.title} by AKT Air Management Systems in Hyderabad`}
        canonicalPath={`${ROUTES.SERVICES}/${service.slug}`}
        pageType="ItemPage"
        breadcrumbs={[
          { name: "Home", url: ROUTES.HOME },
          { name: "Products & Services", url: ROUTES.SERVICES },
          { name: service.title, url: `${ROUTES.SERVICES}/${service.slug}` }
        ]}
        serviceSchema={{
          name: service.title,
          alternateName: service.seo?.alternateName,
          description: service.fullDescription,
          serviceType: service.seo?.serviceType || service.category,
          category: service.category
        }}
      />

      <section className="page-banner">
        <div className="wrap">
          <Link to={ROUTES.SERVICES} className="breadcrumb-back">
            <ArrowLeft size={14} aria-hidden="true" /> All Products &amp; Services
          </Link>
          <div className="eyebrow" style={{ marginTop: 14 }}>
            <span /> {service.groupLabel}
          </div>
          <h1>{service.title}</h1>
          <p>{service.shortDescription}</p>
        </div>
      </section>

      <section className="section wrap">
        <div className={styles.detailGrid}>
          <div>
            <div className={styles.detailHeroImg}>
              <img
                src={service.imageUrl}
                alt={`${service.title} — ${service.category} fabricated in Hyderabad`}
                decoding="async"
              />
            </div>
            {service.specifications && (
              <div className={styles.specChipBar}>{service.specifications}</div>
            )}
            <h2 className={styles.overviewTitle}>Overview &amp; Engineering Details</h2>
            <p className={styles.detailBodyText}>{service.fullDescription}</p>

            <div className={styles.detailListBlock}>
              <h3>Key Specifications &amp; Features</h3>
              <ul>
                {service.features.map((f) => (
                  <li key={f}>
                    <CheckCircle2 size={16} aria-hidden="true" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.detailListBlock}>
              <h3>Operational Benefits</h3>
              <ul>
                {service.benefits.map((b) => (
                  <li key={b}>
                    <CheckCircle2 size={16} aria-hidden="true" /> {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className={styles.quoteHeading}>Request a Quote for {service.title}</h3>
            <QuoteForm defaultService={defaultQuoteOpt} />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
