import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
  Download,
  ShieldCheck,
  Ruler,
  Wrench,
  Clock,
  FlaskConical,
  Building2,
  HeartPulse,
  Warehouse,
  Factory,
  ShoppingBag,
  Mail,
  Phone,
  Globe,
  MapPin
} from "lucide-react";
import { PublicLayout } from "../../components/PublicLayout";
import { QuoteForm } from "../../components/QuoteForm";
import { SeoHead } from "../../components/SeoHead";
import { PRODUCTS_SOLUTIONS_DATA, SERVICES, SITE_SETTINGS } from "../../data/siteData";

const VALID_GROUPS = ["all", "ducting", "steel", "hvac"];

const ADVANTAGE_ICONS = [ShieldCheck, Ruler, Wrench, Clock];
const INDUSTRY_ICONS = {
  pharma: FlaskConical,
  commercial: Building2,
  healthcare: HeartPulse,
  warehouses: Warehouse,
  manufacturing: Factory,
  hospitality: ShoppingBag
};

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

  const { hero, intro, categories, advantages, industries, bottomCta } =
    PRODUCTS_SOLUTIONS_DATA;

  return (
    <PublicLayout>
      <SeoHead
        title={`Products & Solutions | ${SITE_SETTINGS.companyName}`}
        description="Precision-engineered SMACNA GI ducting, AHUs & TFAs, aluminum air grilles & diffusers, VCD & fire dampers, Class O nitrile rubber foam insulation, evaporative coolers, and custom steel fabrication in Hyderabad."
        canonicalPath="/services"
        pageType="CollectionPage"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Products & Solutions", url: "/services" }
        ]}
      />

      {/* 1. Hero Banner / Page Header */}
      <section className="page-banner">
        <div className="wrap">
          <div className="eyebrow">
            <span /> {hero.eyebrow}
          </div>
          <h1>{hero.title}</h1>
          <p>{hero.subtitle}</p>
          <div className="hero-actions banner-actions">
            <a className="btn" href="#quote">
              {hero.primaryCta} <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              className="btn btn-outline no-print"
              href={hero.brochureUrl}
              download="AKT-Air-Management-Systems-Product-Brochure.pdf"
              aria-label="Download AKT Air Management Systems Product Brochure PDF"
            >
              <Download size={16} aria-hidden="true" /> {hero.secondaryCta}
            </a>
          </div>
        </div>
      </section>

      {/* 2. Introduction Section */}
      <section className="section section-soft products-intro-band">
        <div className="wrap products-intro-inner">
          <div className="eyebrow dark">{intro.eyebrow}</div>
          <h2>{intro.heading}</h2>
          <p>{intro.description}</p>
        </div>
      </section>

      {/* 3. Core Product Categories & Filterable Catalog */}
      <section className="section wrap">
        <div className="filter-pills no-print" role="group" aria-label="Filter products and services">
          <button
            type="button"
            aria-pressed={group === "all"}
            className={`pill-btn ${group === "all" ? "active" : ""}`}
            onClick={() => selectGroup("all")}
          >
            All Products &amp; Solutions
          </button>
          <button
            type="button"
            aria-pressed={group === "ducting"}
            className={`pill-btn ${group === "ducting" ? "active" : ""}`}
            onClick={() => selectGroup("ducting")}
          >
            HVAC Ducting Fabrication
          </button>
          <button
            type="button"
            aria-pressed={group === "steel"}
            className={`pill-btn ${group === "steel" ? "active" : ""}`}
            onClick={() => selectGroup("steel")}
          >
            Steel Fabrication Works
          </button>
          <button
            type="button"
            aria-pressed={group === "hvac"}
            className={`pill-btn ${group === "hvac" ? "active" : ""}`}
            onClick={() => selectGroup("hvac")}
          >
            HVAC Systems &amp; Air Distribution
          </button>
        </div>

        {group === "all" && (
          <div style={{ marginTop: 38 }}>
            <div className="eyebrow dark">CORE PRODUCT CATEGORIES</div>
            <h2 className="group-heading">Comprehensive HVAC &amp; Fabrication Solutions</h2>
            <p className="group-sub">
              Explore our seven core product and engineering divisions manufactured to SMACNA, IS, and industrial plant standards.
            </p>

            <div className="showcase-grid">
              {categories.map((cat) => (
                <article className="service-card product-solution-card" key={cat.id}>
                  <div className="card-thumb">
                    <img
                      src={cat.imageUrl}
                      alt={`${cat.title} — AKT Air Management Systems Hyderabad`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3>{cat.title}</h3>
                  <p className="product-tagline">{cat.tagline}</p>
                  <p>{cat.description}</p>
                  <p className="product-apps">
                    <strong>Key Applications:</strong> {cat.applications}
                  </p>
                  <Link
                    to={cat.to}
                    className="btn btn-small product-cta-btn"
                    aria-label={`${cat.ctaLabel} — ${cat.title}`}
                  >
                    {cat.ctaLabel} <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}

        {group === "ducting" && (
          <div style={{ marginTop: 42 }}>
            <div className="eyebrow dark">CORE SPECIALTY</div>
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
              {ductingItems.map((item) => (
                <article className="service-card" key={item.slug}>
                  <div className="card-thumb">
                    <img src={item.imageUrl} alt={`${item.title} — ${item.category} in Hyderabad`} loading="lazy" decoding="async" />
                  </div>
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

        {group === "steel" && (
          <div style={{ marginTop: 42 }}>
            <div className="eyebrow dark">CORE SPECIALTY</div>
            <h2 className="group-heading">Steel Fabrication Works</h2>
            <p className="group-sub">
              Our structural and architectural steel fabrication division delivers high-strength Mild Steel (MS) and Stainless Steel (SS) assemblies built for safety, load-bearing reliability, and clean aesthetics.
            </p>
            <div className="showcase-grid">
              {steelItems.map((item) => (
                <article className="service-card" key={item.slug}>
                  <div className="card-thumb">
                    <img src={item.imageUrl} alt={`${item.title} — ${item.category} in Hyderabad`} loading="lazy" decoding="async" />
                  </div>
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

        {group === "hvac" && (
          <div style={{ marginTop: 42 }}>
            <div className="eyebrow dark">HVAC DIVISION</div>
            <h2 className="group-heading">Complete HVAC Systems &amp; Air Distribution</h2>
            <p className="group-sub">
              Beyond fabrication, we supply and maintain complete air management components including AHUs, TFAs, industrial evaporative coolers, aluminum diffusers, grilles, and Central AC AMC programs.
            </p>
            <div className="showcase-grid">
              {hvacItems.map((item) => (
                <article className="service-card" key={item.slug}>
                  <div className="card-thumb">
                    <img src={item.imageUrl} alt={`${item.title} — ${item.category} in Hyderabad`} loading="lazy" decoding="async" />
                  </div>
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

      {/* 4. Why Choose AKT Air Management Systems? (4-Column Feature Strip) */}
      <section className="darkband" aria-labelledby="why-choose-products-heading">
        <div className="wrap">
          <div className="eyebrow">WHY CHOOSE AKT AIR MANAGEMENT SYSTEMS?</div>
          <h2 id="why-choose-products-heading">
            Engineered for <em>compliance &amp; reliability</em>
          </h2>
          <div className="advantages-grid-4">
            {advantages.map((adv, idx) => {
              const Icon = ADVANTAGE_ICONS[idx] || ShieldCheck;
              return (
                <article className="advantage-card" key={adv.title}>
                  <div className="advantage-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3>{adv.title}</h3>
                  <p>{adv.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Industries We Serve (6-Item Icon / Tag Strip) */}
      <section className="section wrap" aria-labelledby="products-industries-heading">
        <div className="section-head" style={{ marginBottom: 28 }}>
          <div>
            <div className="eyebrow dark">INDUSTRIES WE SERVE</div>
            <h2 id="products-industries-heading">
              Proven across <em>industrial &amp; commercial sectors</em>
            </h2>
          </div>
          <p>Custom air distribution, cleanroom handling, and steel supports tailored for critical facilities.</p>
        </div>

        <div className="industry-strip-grid">
          {industries.map((ind) => {
            const Icon = INDUSTRY_ICONS[ind.id] || Building2;
            return (
              <div className="industry-strip-item" key={ind.id}>
                <span className="service-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span>{ind.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Bottom Call-to-Action (CTA) Banner */}
      <section className="contact-strip" aria-labelledby="products-cta-heading">
        <div className="wrap products-cta-banner">
          <div className="products-cta-copy">
            <span>{bottomCta.eyebrow}</span>
            <h2 id="products-cta-heading">{bottomCta.heading}</h2>
            <p>{bottomCta.description}</p>
            <div className="products-cta-meta">
              <span>
                <MapPin size={14} aria-hidden="true" /> {SITE_SETTINGS.address}
              </span>
              <span>
                <Mail size={14} aria-hidden="true" />{" "}
                <a href={`mailto:${SITE_SETTINGS.email}`}>{SITE_SETTINGS.email}</a>
              </span>
              <span>
                <Globe size={14} aria-hidden="true" /> {SITE_SETTINGS.website}
              </span>
              {SITE_SETTINGS.phones?.length > 0 && (
                <span>
                  <Phone size={14} aria-hidden="true" />{" "}
                  {SITE_SETTINGS.phones.map((num, idx) => (
                    <span key={num}>
                      <a href={`tel:${num.replace(/\s+/g, "")}`}>{num}</a>
                      {idx < SITE_SETTINGS.phones.length - 1 ? " / " : ""}
                    </span>
                  ))}
                </span>
              )}
            </div>
          </div>
          <a className="btn btn-light" href="#quote">
            {bottomCta.ctaLabel} <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Embedded Technical Quote / BOQ Form */}
      <section className="section section-soft no-print" id="quote">
        <div className="wrap quote-layout">
          <div>
            <div className="eyebrow dark">SEND YOUR BOQ / INQUIRY</div>
            <h2>
              Request a <em>technical estimate.</em>
            </h2>
            <p>
              Share your CAD drawings, BOQ quantities, sheet gauges, or AHU/damper specifications for a fast quotation from our Hyderabad engineering team.
            </p>
            <div className="contact-points">
              <p>
                <MapPin aria-hidden="true" />
                <span>{SITE_SETTINGS.address}</span>
              </p>
              <p>
                <Mail aria-hidden="true" />
                <a href={`mailto:${SITE_SETTINGS.email}`}>{SITE_SETTINGS.email}</a>
              </p>
              {SITE_SETTINGS.phones?.length > 0 && (
                <p>
                  <Phone aria-hidden="true" />
                  <span>
                    {SITE_SETTINGS.phones.map((num, idx) => (
                      <span key={num}>
                        <a href={`tel:${num.replace(/\s+/g, "")}`}>{num}</a>
                        {idx < SITE_SETTINGS.phones.length - 1 ? " / " : ""}
                      </span>
                    ))}
                  </span>
                </p>
              )}
            </div>
          </div>
          <QuoteForm />
        </div>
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
        description={`${service.title} in Hyderabad — ${service.shortDescription}`}
        keywords={`${service.title} Hyderabad, ${service.category} Telangana, ${SITE_SETTINGS.seo.defaultKeywords}`}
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
              <img src={service.imageUrl} alt={`${service.title} — ${service.category} fabricated in Hyderabad`} decoding="async" />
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
