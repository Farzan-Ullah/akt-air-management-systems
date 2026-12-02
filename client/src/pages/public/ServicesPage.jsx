import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { PublicLayout } from "../../components/PublicLayout";
import { QuoteForm } from "../../components/QuoteForm";
import { SeoHead } from "../../components/SeoHead";
import { SERVICES, SITE_SETTINGS } from "../../data/siteData";

const VALID_GROUPS = ["all", "ducting", "steel", "hvac"];

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialGroup = searchParams.get("group") || "all";
  const [group, setGroup] = useState(
    VALID_GROUPS.includes(initialGroup) ? initialGroup : "all"
  );

  useEffect(() => {
    const param = searchParams.get("group") || "all";
    if (VALID_GROUPS.includes(param)) setGroup(param);
  }, [searchParams]);

  const selectGroup = (g) => {
    setGroup(g);
    if (g === "all") setSearchParams({});
    else setSearchParams({ group: g });
  };

  const ductingItems = SERVICES.filter((s) => s.group === "ducting");
  const steelItems = SERVICES.filter((s) => s.group === "steel");
  const hvacItems = SERVICES.filter((s) => s.group === "hvac");

  const showDucting = group === "all" || group === "ducting";
  const showSteel = group === "all" || group === "steel";
  const showHvac = group === "all" || group === "hvac";

  return (
    <PublicLayout>
      <SeoHead
        title={`Products & Services | ${SITE_SETTINGS.companyName}`}
        description="GI, SS 304/316 & Aluminum HVAC ducting fabrication, MS/SS handrails, industrial steel platforms, AHUs, aluminum diffusers, grilles, and Central AC AMC in Hyderabad."
        canonicalPath="/services"
        pageType="CollectionPage"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Products & Services", url: "/services" }
        ]}
      />

      <section className="page-banner">
        <div className="wrap">
          <div className="eyebrow">
            <span /> PRODUCTS &amp; SERVICES
          </div>
          <h1>HVAC Ducting, Steel Fabrication &amp; Air Systems</h1>
          <p>
            Custom-engineered sheet metal ducting, MS/SS architectural &amp; industrial steelwork, and complete air distribution components.
          </p>
        </div>
      </section>

      <section className="section wrap">
        <div className="filter-pills" role="group" aria-label="Filter products and services">
          <button
            type="button"
            aria-pressed={group === "all"}
            className={`pill-btn ${group === "all" ? "active" : ""}`}
            onClick={() => selectGroup("all")}
          >
            All Products &amp; Services
          </button>
          <button
            type="button"
            aria-pressed={group === "ducting"}
            className={`pill-btn ${group === "ducting" ? "active" : ""}`}
            onClick={() => selectGroup("ducting")}
          >
            A. HVAC Ducting Fabrication
          </button>
          <button
            type="button"
            aria-pressed={group === "steel"}
            className={`pill-btn ${group === "steel" ? "active" : ""}`}
            onClick={() => selectGroup("steel")}
          >
            B. Steel Fabrication Works
          </button>
          <button
            type="button"
            aria-pressed={group === "hvac"}
            className={`pill-btn ${group === "hvac" ? "active" : ""}`}
            onClick={() => selectGroup("hvac")}
          >
            C. HVAC Systems &amp; Air Distribution
          </button>
        </div>

        {showDucting && (
          <div style={{ marginTop: 42 }}>
            <div className="eyebrow dark">CORE SPECIALTY A</div>
            <h2 className="group-heading">HVAC Ducting Fabrication</h2>
            <p className="group-sub">
              We manufacture and install custom-engineered ducting systems designed for maximum airflow efficiency, low noise, and long-term corrosion resistance.
            </p>

            <div className="specs-table-wrap" style={{ marginTop: 18, marginBottom: 28 }}>
              <table className="specs-table">
                <thead>
                  <tr>
                    <th scope="col">Ducting Category</th>
                    <th scope="col">Specifications &amp; Applications</th>
                  </tr>
                </thead>
                <tbody>
                  {ductingItems.map((item) => (
                    <tr key={item.slug}>
                      <td>
                        <Link to={`/services/${item.slug}`} className="table-link">
                          {item.title}
                        </Link>
                      </td>
                      <td>{item.shortDescription}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="showcase-grid">
              {ductingItems.map((item, i) => (
                <article className="service-card" key={item.slug}>
                  <div className="card-thumb">
                    <img src={item.imageUrl} alt={`${item.title} — ${item.category} in Hyderabad`} loading="lazy" decoding="async" />
                  </div>
                  <span className="card-number-badge">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.shortDescription}</p>
                  <Link
                    to={`/services/${item.slug}`}
                    className="text-link"
                    aria-label={`Explore specifications for ${item.title}`}
                  >
                    Explore specifications <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}

        {showSteel && (
          <div style={{ marginTop: 56 }}>
            <div className="eyebrow dark">CORE SPECIALTY B</div>
            <h2 className="group-heading">Steel Fabrication Works</h2>
            <p className="group-sub">
              Our structural and architectural steel fabrication division delivers high-strength Mild Steel (MS) and Stainless Steel (SS) assemblies built for safety, load-bearing reliability, and clean aesthetics.
            </p>
            <div className="showcase-grid">
              {steelItems.map((item, i) => (
                <article className="service-card" key={item.slug}>
                  <div className="card-thumb">
                    <img src={item.imageUrl} alt={`${item.title} — ${item.category} in Hyderabad`} loading="lazy" decoding="async" />
                  </div>
                  <span className="card-number-badge">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.shortDescription}</p>
                  <Link
                    to={`/services/${item.slug}`}
                    className="text-link"
                    aria-label={`Explore specifications for ${item.title}`}
                  >
                    Explore specifications <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}

        {showHvac && (
          <div style={{ marginTop: 56 }}>
            <div className="eyebrow dark">DIVISION C</div>
            <h2 className="group-heading">Complete HVAC Systems &amp; Air Distribution</h2>
            <p className="group-sub">
              Beyond fabrication, we supply and maintain complete air management components including AHUs, aluminum diffusers, grilles, and Central AC AMC programs.
            </p>
            <div className="showcase-grid">
              {hvacItems.map((item, i) => (
                <article className="service-card" key={item.slug}>
                  <div className="card-thumb">
                    <img src={item.imageUrl} alt={`${item.title} — ${item.category} in Hyderabad`} loading="lazy" decoding="async" />
                  </div>
                  <span className="card-number-badge">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.shortDescription}</p>
                  <Link
                    to={`/services/${item.slug}`}
                    className="text-link"
                    aria-label={`Explore specifications for ${item.title}`}
                  >
                    Explore specifications <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </PublicLayout>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <PublicLayout>
        <SeoHead
          title={`Product or Service Not Found | ${SITE_SETTINGS.companyName}`}
          canonicalPath="/services"
          noindex
        />
        <div className="wrap section">
          <h1>Product / Service not found</h1>
          <Link to="/services" className="btn btn-small" style={{ marginTop: 16 }}>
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
        title={`${service.title} | ${SITE_SETTINGS.companyName}`}
        description={`${service.title} in Patancheru, Hyderabad — ${service.shortDescription}`}
        keywords={`${service.title} Hyderabad, ${service.category} Patancheru, ${SITE_SETTINGS.seo.defaultKeywords}`}
        image={service.imageUrl}
        imageAlt={`${service.title} by AKT Air Management Systems in Hyderabad`}
        canonicalPath={`/services/${service.slug}`}
        pageType="ItemPage"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Products & Services", url: "/services" },
          { name: service.title, url: `/services/${service.slug}` }
        ]}
        serviceSchema={{
          name: service.title,
          description: service.fullDescription,
          category: service.category
        }}
      />

      <section className="page-banner">
        <div className="wrap">
          <Link to="/services" className="breadcrumb-back">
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
        <div className="detail-grid">
          <div>
            <div className="detail-hero-img">
              <img src={service.imageUrl} alt={`${service.title} — ${service.category} fabricated in Patancheru, Hyderabad`} decoding="async" />
            </div>
            {service.specifications && (
              <div className="spec-chip-bar">{service.specifications}</div>
            )}
            <h2 style={{ fontFamily: "Roboto, sans-serif", fontSize: 28, marginTop: 20 }}>
              Overview &amp; Engineering Details
            </h2>
            <p className="detail-body-text">{service.fullDescription}</p>

            <div className="detail-list-block">
              <h3>Key Specifications &amp; Features</h3>
              <ul>
                {service.features.map((f) => (
                  <li key={f}>
                    <CheckCircle2 size={16} aria-hidden="true" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-list-block">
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
            <h3 style={{ fontFamily: "Roboto, sans-serif", marginBottom: 14 }}>
              Request a Quote for {service.title}
            </h3>
            <QuoteForm defaultService={defaultQuoteOpt} />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
