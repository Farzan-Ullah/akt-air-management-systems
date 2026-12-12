import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "../../../constants/routes";
import { PRODUCTS_SOLUTIONS_DATA, SERVICES } from "../../../data/siteData";
import styles from "./ServicesShowcase.module.css";

const GROUP_TABS = [
  { id: "all", label: "All Products & Solutions" },
  { id: "ducting", label: "HVAC Ducting Fabrication" },
  { id: "steel", label: "Steel Fabrication Works" },
  { id: "hvac", label: "HVAC Systems & Air Distribution" }
];

/** Interactive Core Product Categories showcase with group tabs and ducting table. */
export function ServicesShowcase() {
  const [activeGroup, setActiveGroup] = useState("all");
  const activeServices = SERVICES.filter((s) => s.group === activeGroup);
  const { categories } = PRODUCTS_SOLUTIONS_DATA;

  return (
    <section className="section wrap" id="services">
      <div className="section-head">
        <div>
          <div className="eyebrow dark">CORE PRODUCT CATEGORIES</div>
          <h2>
            Engineered for <em>performance &amp; durability</em>
          </h2>
        </div>
        <p>
          Browse our SMACNA-standard HVAC ducting, AHUs &amp; TFAs, dampers, insulation, ventilation blowers, and steel fabrication solutions.
        </p>
      </div>

      <div
        className="filter-pills no-print"
        style={{ marginBottom: 24 }}
        role="tablist"
        aria-label="Product and service categories"
      >
        {GROUP_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeGroup === t.id}
            className={`pill-btn ${activeGroup === t.id ? "active" : ""}`}
            onClick={() => setActiveGroup(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeGroup === "all" ? (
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
      ) : (
        <>
          <div className={styles.showcaseGrid}>
            {activeServices.map((item) => (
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
                  aria-label={`View specifications for ${item.title}`}
                >
                  View specifications <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          {activeGroup === "ducting" && (
            <div className={styles.specsTableWrap}>
              <h3>HVAC Ducting Fabrication Specifications</h3>
              <table className={styles.specsTable}>
                <thead>
                  <tr>
                    <th scope="col">Ducting Category</th>
                    <th scope="col">Specifications &amp; Applications</th>
                  </tr>
                </thead>
                <tbody>
                  {activeServices.map((row) => (
                    <tr key={row.slug}>
                      <td>
                        <Link to={`${ROUTES.SERVICES}/${row.slug}`} className={styles.tableLink}>
                          {row.title}
                        </Link>
                      </td>
                      <td>{row.shortDescription}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <div className="section-cta-center">
        <Link to={ROUTES.SERVICES} className="btn btn-small">
          View Full Products &amp; Services Catalog <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
