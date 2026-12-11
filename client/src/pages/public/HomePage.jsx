import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Building2,
  Factory,
  Globe
} from "lucide-react";
import { GallerySection } from "../../components/GallerySection";
import { PublicLayout } from "../../components/PublicLayout";
import { QuoteForm } from "../../components/QuoteForm";
import { SeoHead } from "../../components/SeoHead";
import {
  CORE_CAPABILITIES,
  CORE_VALUE_STRIP,
  FAQS,
  HERO_SLIDES,
  INDUSTRIES,
  PRODUCTS_SOLUTIONS_DATA,
  PROJECTS,
  SERVICES,
  SITE_SETTINGS,
  WHY_CHOOSE_AKT
} from "../../data/siteData";

const GROUP_TABS = [
  { id: "all", label: "All Products & Solutions" },
  { id: "ducting", label: "HVAC Ducting Fabrication" },
  { id: "steel", label: "Steel Fabrication Works" },
  { id: "hvac", label: "HVAC Systems & Air Distribution" }
];

export function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeGroup, setActiveGroup] = useState("all");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  const activeServices = SERVICES.filter((s) => s.group === activeGroup);
  const { hero, intro, categories, bottomCta } = PRODUCTS_SOLUTIONS_DATA;

  return (
    <PublicLayout>
      <SeoHead
        canonicalPath="/"
        faqSchema={FAQS}
        imageAlt="Precision GI HVAC spiral ductwork fabricated by AKT Air Management Systems in Hyderabad"
      />

      {/* Centered Faded Hero Slideshow */}
      <section className="hero hero-centered" aria-label="HVAC ducting and steel fabrication showcase">
        <div className="hero-slides" aria-hidden="true">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.src}
              className={`hero-slide ${idx === slideIndex ? "is-active" : ""}`}
              style={{ backgroundImage: `url("${slide.src}")` }}
              role="img"
              aria-label={slide.alt}
            />
          ))}
          <div className="hero-overlay" />
        </div>

        <button
          type="button"
          className="hero-arrow hero-arrow-left"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="hero-arrow hero-arrow-right"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>

        <div className="wrap hero-inner hero-inner-centered">
          <div className="eyebrow eyebrow-centered">
            <span /> {HERO_SLIDES[slideIndex].eyebrow} <span />
          </div>
          <h1>{hero.title}</h1>
          <p>{hero.subtitle}</p>
          <div className="hero-actions hero-actions-centered">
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

          <div className="hero-dots hero-dots-centered" aria-label="Hero slideshow controls">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                className={`hero-dot ${idx === slideIndex ? "active" : ""}`}
                onClick={() => setSlideIndex(idx)}
                aria-label={`Slide ${idx + 1}: ${slide.alt}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Core Value Strip (4 highlights) */}
      <section className="trustbar" aria-label="Core manufacturing strengths">
        <div className="wrap trustgrid">
          {CORE_VALUE_STRIP.map((item) => (
            <div key={item.title}>
              <b>{item.title}</b>
              <span>{item.description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section wrap intro" id="about">
        <div className="intro-image">
          <img
            src={SITE_SETTINGS.aboutImageUrl}
            alt="Commercial Air Handling Units and HVAC ducting manufactured in Hyderabad"
            loading="lazy"
            decoding="async"
          />
          <div className="image-label">
            <Factory size={22} aria-hidden="true" />
            <span>
              Patancheru, Hyderabad
              <br />
              M.G. Road, Telangana
            </span>
          </div>
        </div>
        <div className="intro-copy">
          <div className="eyebrow dark">{intro.eyebrow}</div>
          <h2>
            Engineered for Airflow Efficiency, <em>Built for Industrial Durability</em>
          </h2>
          <p>{intro.description}</p>
          <div className="inline-links-row">
            <Link
              to="/about"
              className="btn btn-small"
              aria-label="Read more about AKT Air Management Systems Pvt. Ltd."
            >
              READ MORE <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="text-link" style={{ marginTop: 0 }}>
              Talk to our engineers <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Core Capabilities Snapshot */}
      <section className="section section-soft angled-top" id="capabilities">
        <div className="wrap">
          <div className="section-head-centered">
            <div className="eyebrow dark eyebrow-centered">
              <span /> CORE CAPABILITIES SNAPSHOT <span />
            </div>
            <h2>
              Integrated Fabrication &amp; <em>Turnkey Air Solutions</em>
            </h2>
            <p>
              Combining in-house sheet metal HVAC duct manufacturing and MS/SS structural fabrication under one roof.
            </p>
            <Link to="/contact" className="btn btn-small" style={{ marginTop: 14 }}>
              CONTACT US
            </Link>
          </div>

          <div className="cap-grid">
            {CORE_CAPABILITIES.map((cap) => (
              <Link
                to={cap.url}
                className="cap-card"
                key={cap.title}
                aria-label={`Read more about ${cap.title}`}
              >
                <div className="cap-card-img">
                  <img src={cap.imageUrl} alt={`${cap.title} — AKT Air Management Systems Hyderabad`} loading="lazy" decoding="async" />
                </div>
                <div className="cap-card-body">
                  <h3>{cap.title}</h3>
                  <p>{cap.description}</p>
                  <span className="cap-readmore">READ MORE →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Core Product Categories Showcase */}
      <section className="section wrap" id="services">
        <div className="section-head">
          <div>
            <div className="eyebrow dark">CORE PRODUCT CATEGORIES</div>
            <h2>
              Engineered for <em>performance &amp; durability</em>
            </h2>
          </div>
          <p>Browse our SMACNA-standard HVAC ducting, AHUs &amp; TFAs, dampers, insulation, ventilation blowers, and steel fabrication solutions.</p>
        </div>

        <div className="filter-pills no-print" style={{ marginBottom: 24 }} role="tablist" aria-label="Product and service categories">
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
        ) : (
          <>
            <div className="showcase-grid">
              {activeServices.map((item) => (
                <article className="service-card" key={item.slug}>
                  <div className="card-thumb">
                    <img src={item.imageUrl} alt={`${item.title} — ${item.category} in Hyderabad`} loading="lazy" decoding="async" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.shortDescription}</p>
                  <Link
                    to={`/services/${item.slug}`}
                    className="text-link"
                    aria-label={`View specifications for ${item.title}`}
                  >
                    View specifications <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>

            {activeGroup === "ducting" && (
              <div className="specs-table-wrap">
                <h3>HVAC Ducting Fabrication Specifications</h3>
                <table className="specs-table">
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
                          <Link to={`/services/${row.slug}`} className="table-link">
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
          <Link to="/services" className="btn btn-small">
            View Full Products &amp; Services Catalog <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Why Choose AKT Air Management Systems? */}
      <section className="darkband" id="why-us">
        <div className="wrap darkband-inner">
          <div>
            <div className="eyebrow">WHY CHOOSE AKT AIR MANAGEMENT SYSTEMS?</div>
            <h2>
              Unique. Precision.
              <br />
              <em>Built to Standard.</em>
            </h2>
            <p style={{ color: "#d5d9df", lineHeight: 1.8, marginTop: 14, fontSize: 14 }}>
              From site survey and fabrication in Patancheru/Hyderabad to installation, testing, and commissioning, we maintain strict compliance with SMACNA and IS standards.
            </p>
            <Link to="/about" className="btn btn-small" style={{ marginTop: 18 }}>
              Our Manufacturing Edge <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="steps">
            {WHY_CHOOSE_AKT.map((item, i) => (
              <div key={item.title} style={{ alignItems: "flex-start" }}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <div>
                  <strong style={{ display: "block", marginBottom: 4 }}>{item.title}</strong>
                  <span style={{ fontSize: 12, color: "#cfd5dc" }}>{item.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="section section-soft" id="industries">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow dark">INDUSTRIES WE SERVE</div>
              <h2>
                Solutions across <em>critical sectors</em>
              </h2>
            </div>
            <p>Tailored HVAC ducting, cleanroom setups, and custom steel fabrication across Telangana and South India.</p>
          </div>
          <div className="industries-grid-6">
            {INDUSTRIES.map((ind) => (
              <article className="industry-card" key={ind.slug}>
                <div className="industry-img">
                  <img src={ind.imageUrl} alt={`${ind.title} HVAC ducting and steel fabrication`} loading="lazy" decoding="async" />
                </div>
                <div className="industry-body">
                  <div className="industry-title-row">
                    <Building2 size={17} aria-hidden="true" />
                    <h3>{ind.title}</h3>
                  </div>
                  <p>{ind.description}</p>
                  <div className="tag-list">
                    {ind.servicesOffered.map((sv) => (
                      <span className="tag-pill" key={sv}>
                        {sv}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Projects & Installations */}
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
        <div className="project-grid">
          {PROJECTS.map((p) => (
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

      {/* Workshop & Site Gallery */}
      <GallerySection />

      {/* FAQs */}
      <section className="section faq-band" id="faq">
        <div className="wrap faq">
          <div>
            <div className="eyebrow dark">FREQUENTLY ASKED</div>
            <h2>
              Technical <em>questions</em>
            </h2>
            <p>Have a CAD drawing, BOQ, or custom steel specification? Reach out to our Hyderabad engineering team.</p>
            <a href="#quote" className="text-link">
              Submit a Quick Inquiry <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="faq-list">
            {FAQS.map((f) => (
              <details key={f.question}>
                <summary>
                  {f.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Inquiry & Quote Section */}
      <section className="section section-soft no-print" id="quote">
        <div className="wrap quote-layout">
          <div>
            <div className="eyebrow dark">REQUEST A QUOTE</div>
            <h2>
              Get in touch for <em>technical consultations.</em>
            </h2>
            <p>
              Have a BOQ, CAD drawing, or site requirement for ducting or steel fabrication? Reach out to our engineering
              team for a fast, competitive estimate.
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
              <p>
                <Clock aria-hidden="true" /> {SITE_SETTINGS.businessHours}
              </p>
              <p>
                <ShieldCheck aria-hidden="true" /> Adhering to SMACNA / IS standards
              </p>
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="contact-strip" id="contact">
        <div className="wrap products-cta-banner">
          <div className="products-cta-copy">
            <span>{bottomCta.eyebrow}</span>
            <h2>{bottomCta.heading}</h2>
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
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a className="btn btn-light" href="#quote">
              {bottomCta.ctaLabel} <ArrowRight size={17} aria-hidden="true" />
            </a>
            <Link className="btn btn-outline" to="/contact">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
