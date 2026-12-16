import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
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
import { QuoteForm } from "../../components/common/QuoteForm/QuoteForm";
import { SeoHead } from "../../components/common/SeoHead/SeoHead";
import { ROUTES } from "../../constants/routes";
import { PAGE_SEO, PRODUCTS_SOLUTIONS_DATA, SERVICES, SITE_SETTINGS } from "../../data/siteData";
import { PublicLayout } from "../../layouts/PublicLayout/PublicLayout";
import { toTelHref } from "../../utils/contact";
import styles from "./Services.module.css";

const VALID_GROUPS = ["all", "ducting", "steel", "hvac"];
const SERVICES_BREADCRUMBS = [
  { name: "Home", url: ROUTES.HOME },
  { name: "Products & Solutions", url: ROUTES.SERVICES }
];
const SERVICES_ITEM_LIST = {
  name: "AKT Air Management Systems HVAC & Steel Fabrication Services",
  items: SERVICES.map((s) => ({ name: s.title, url: `${ROUTES.SERVICES}/${s.slug}` }))
};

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
        title={PAGE_SEO.services.title}
        description={PAGE_SEO.services.description}
        keywords={PAGE_SEO.services.keywords}
        image={PAGE_SEO.services.image}
        imageAlt={PAGE_SEO.services.imageAlt}
        canonicalPath={ROUTES.SERVICES}
        pageType="CollectionPage"
        breadcrumbs={SERVICES_BREADCRUMBS}
        itemListSchema={SERVICES_ITEM_LIST}
        includeCatalog
      />

      <section className="page-banner">
        <div className="wrap">
          <div className="eyebrow">
            <span /> {hero.eyebrow}
          </div>
          <h1>{hero.title}</h1>
          <p>{hero.subtitle}</p>
          <div className={styles.bannerActions}>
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

      <section className={`section section-soft ${styles.productsIntroBand}`}>
        <div className={`wrap ${styles.productsIntroInner}`}>
          <div className="eyebrow dark">{intro.eyebrow}</div>
          <h2>{intro.heading}</h2>
          <p>{intro.description}</p>
        </div>
      </section>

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
            <h2 className={styles.groupHeading}>Comprehensive HVAC &amp; Fabrication Solutions</h2>
            <p className={styles.groupSub}>
              Explore our seven core product and engineering divisions manufactured to SMACNA, IS, and industrial plant standards.
            </p>

            <div className={styles.showcaseGrid}>
              {categories.map((cat) => (
                <article className={styles.serviceCard} key={cat.id}>
                  <div className={styles.cardThumb}>
                    <img
                      src={cat.imageUrl}
                      alt={`${cat.title} — AKT Air Management Systems Hyderabad`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3>{cat.title}</h3>
                  <p className={styles.productTagline}>{cat.tagline}</p>
                  <p>{cat.description}</p>
                  <p className={styles.productApps}>
                    <strong>Key Applications:</strong> {cat.applications}
                  </p>
                  <Link
                    to={cat.to}
                    className={`btn btn-small ${styles.productCtaBtn}`}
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
            <h2 className={styles.groupHeading}>HVAC Ducting Fabrication</h2>
            <p className={styles.groupSub}>
              We manufacture and install custom-engineered ducting systems designed for maximum airflow efficiency, low noise, and long-term corrosion resistance.
            </p>

            <div className={styles.specsTableWrap}>
              <table className={styles.specsTable}>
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
                        <Link to={`${ROUTES.SERVICES}/${item.slug}`} className={styles.tableLink}>
                          {item.title}
                        </Link>
                      </td>
                      <td>{item.shortDescription}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={styles.showcaseGrid}>
              {ductingItems.map((item) => (
                <article className={styles.serviceCard} key={item.slug}>
                  <div className={styles.cardThumb}>
                    <img
                      src={item.imageUrl}
                      alt={`${item.title} — ${item.category} in Hyderabad`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.shortDescription}</p>
                  <Link
                    to={`${ROUTES.SERVICES}/${item.slug}`}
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
            <h2 className={styles.groupHeading}>Steel Fabrication Works</h2>
            <p className={styles.groupSub}>
              Our structural and architectural steel fabrication division delivers high-strength Mild Steel (MS) and Stainless Steel (SS) assemblies built for safety, load-bearing reliability, and clean aesthetics.
            </p>
            <div className={styles.showcaseGrid}>
              {steelItems.map((item) => (
                <article className={styles.serviceCard} key={item.slug}>
                  <div className={styles.cardThumb}>
                    <img
                      src={item.imageUrl}
                      alt={`${item.title} — ${item.category} in Hyderabad`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.shortDescription}</p>
                  <Link
                    to={`${ROUTES.SERVICES}/${item.slug}`}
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
            <h2 className={styles.groupHeading}>Complete HVAC Systems &amp; Air Distribution</h2>
            <p className={styles.groupSub}>
              Beyond fabrication, we supply and maintain complete air management components including AHUs, TFAs, industrial evaporative coolers, aluminum diffusers, grilles, and Central AC AMC programs.
            </p>
            <div className={styles.showcaseGrid}>
              {hvacItems.map((item) => (
                <article className={styles.serviceCard} key={item.slug}>
                  <div className={styles.cardThumb}>
                    <img
                      src={item.imageUrl}
                      alt={`${item.title} — ${item.category} in Hyderabad`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.shortDescription}</p>
                  <Link
                    to={`${ROUTES.SERVICES}/${item.slug}`}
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

      <section className={styles.darkband} aria-labelledby="why-choose-products-heading">
        <div className="wrap">
          <div className="eyebrow">WHY CHOOSE AKT AIR MANAGEMENT SYSTEMS?</div>
          <h2 id="why-choose-products-heading">
            Engineered for <em>compliance &amp; reliability</em>
          </h2>
          <div className={styles.advantagesGrid4}>
            {advantages.map((adv, idx) => {
              const Icon = ADVANTAGE_ICONS[idx] || ShieldCheck;
              return (
                <article className={styles.advantageCard} key={adv.title}>
                  <div className={styles.advantageIcon} aria-hidden="true">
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

        <div className={styles.industryStripGrid}>
          {industries.map((ind) => {
            const Icon = INDUSTRY_ICONS[ind.id] || Building2;
            return (
              <div className={styles.industryStripItem} key={ind.id}>
                <span className="service-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span>{ind.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className={styles.contactStrip} aria-labelledby="products-cta-heading">
        <div className={`wrap ${styles.productsCtaBanner}`}>
          <div className={styles.productsCtaCopy}>
            <span>{bottomCta.eyebrow}</span>
            <h2 id="products-cta-heading">{bottomCta.heading}</h2>
            <p>{bottomCta.description}</p>
            <div className={styles.productsCtaMeta}>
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
                      <a href={toTelHref(num)}>{num}</a>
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

      <section className="section section-soft no-print" id="quote">
        <div className={`wrap ${styles.quoteLayout}`}>
          <div>
            <div className="eyebrow dark">SEND YOUR BOQ / INQUIRY</div>
            <h2>
              Request a <em>technical estimate.</em>
            </h2>
            <p>
              Share your CAD drawings, BOQ quantities, sheet gauges, or AHU/damper specifications for a fast quotation from our Hyderabad engineering team.
            </p>
            <div className={styles.contactPoints}>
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
                        <a href={toTelHref(num)}>{num}</a>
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
