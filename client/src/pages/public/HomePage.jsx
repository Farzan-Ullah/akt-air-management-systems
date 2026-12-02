import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Wind,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Building2,
  Factory,
  Wrench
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
  PROJECTS,
  SERVICES,
  SITE_SETTINGS,
  WHY_CHOOSE_AKT
} from "../../data/siteData";

const GROUP_TABS = [
  { id: "ducting", label: "A. HVAC Ducting Fabrication" },
  { id: "steel", label: "B. Steel Fabrication Works" },
  { id: "hvac", label: "C. HVAC Systems & Air Distribution" }
];

export function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeGroup, setActiveGroup] = useState("ducting");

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

  return (
    <PublicLayout>
      <SeoHead
        canonicalPath="/"
        faqSchema={FAQS}
        imageAlt="Precision GI HVAC spiral ductwork fabricated by AKT Air Management Systems in Patancheru, Hyderabad"
      />

      {/* Centered Faded Hero Slideshow matching msairsystems.com */}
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
          <h1>Precision Ducting &amp; Custom Steel Fabrication in Hyderabad</h1>
          <p>{SITE_SETTINGS.tagline}</p>
          <div className="hero-actions hero-actions-centered">
            <a className="btn" href="#quote">
              Request a Quote <ArrowRight size={17} aria-hidden="true" />
            </a>
            <Link className="btn btn-outline" to="/services">
              Explore Our Capabilities
            </Link>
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

      {/* Angled Divider + Company Overview */}
      <section className="section wrap intro" id="about">
        <div className="intro-image">
          <img
            src={SITE_SETTINGS.aboutImageUrl}
            alt="Commercial Air Handling Units and HVAC ducting manufactured in Patancheru, Hyderabad"
            loading="lazy"
            decoding="async"
          />
          <div className="image-label">
            <Factory size={22} aria-hidden="true" />
            <span>
              Patancheru Hub
              <br />
              M G Road, Hyderabad
            </span>
          </div>
        </div>
        <div className="intro-copy">
          <div className="eyebrow dark">ENGINEERING &amp; MANUFACTURING PARTNER</div>
          <h2>
            Sheet metal HVAC ducting &amp; <em>custom steel fabrication.</em>
          </h2>
          <p>{SITE_SETTINGS.description}</p>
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

      {/* Core Capabilities Snapshot (msairsystems.com elevated cards style) */}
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
            {CORE_CAPABILITIES.map((cap, i) => (
              <Link
                to={cap.url}
                className="cap-card"
                key={cap.title}
                aria-label={`Read more about ${cap.title}`}
              >
                <div className="cap-card-img">
                  <img src={cap.imageUrl} alt={`${cap.title} — AKT Air Management Systems Hyderabad`} loading="lazy" decoding="async" />
                  <span className="cap-badge" aria-hidden="true">
                    {i === 0 ? <Wind size={18} /> : i === 1 ? <Wrench size={18} /> : <Factory size={18} />}
                  </span>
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

      {/* Numbered Products & Services Showcase (matching msairsystems.com 1..N showcase) */}
      <section className="section wrap" id="services">
        <div className="section-head">
          <div>
            <div className="eyebrow dark">PRODUCTS &amp; SERVICES</div>
            <h2>
              Engineered for <em>performance &amp; durability</em>
            </h2>
          </div>
          <p>Browse our HVAC ducting, structural/architectural steel fabrication, and air distribution solutions.</p>
        </div>

        <div className="filter-pills" style={{ marginBottom: 24 }} role="tablist" aria-label="Product and service categories">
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

        <div className="showcase-grid">
          {activeServices.map((item, idx) => (
            <article className="service-card" key={item.slug}>
              <div className="card-thumb">
                <img src={item.imageUrl} alt={`${item.title} — ${item.category} in Hyderabad`} loading="lazy" decoding="async" />
              </div>
              <span className="card-number-badge">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3>
                {idx + 1} – {item.title}
              </h3>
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
              From our Patancheru manufacturing hub on M G Road, we maintain strict control over raw material sourcing,
              cutting, bending, TIG/MIG welding, and finishing.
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
          <div className="industries-grid-5">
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
            <p>Have a CAD drawing, BOQ, or custom steel specification? Reach out to our Patancheru engineering team.</p>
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
      <section className="section section-soft" id="quote">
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
              {SITE_SETTINGS.phone && (
                <p>
                  <Phone aria-hidden="true" /> {SITE_SETTINGS.phone}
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
        <div className="wrap contact-strip-inner">
          <div>
            <span>PATANCHERU WORKSHOP · HYDERABAD</span>
            <h2>Precision Ducting &amp; Steel Fabrication Delivered On Time.</h2>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a className="btn btn-light" href="#quote">
              <CheckCircle2 size={17} aria-hidden="true" /> Request a Quote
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
