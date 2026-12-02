import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Target, Eye, Factory } from "lucide-react";
import { PublicLayout } from "../../components/PublicLayout";
import { SeoHead } from "../../components/SeoHead";
import { ABOUT_DATA, SITE_SETTINGS, WHY_CHOOSE_AKT } from "../../data/siteData";

export function AboutPage() {
  return (
    <PublicLayout>
      <SeoHead
        title={`About Us | ${SITE_SETTINGS.companyName}`}
        description="Learn about AKT Air Management Systems Pvt. Ltd. in Patancheru, Hyderabad — in-house HVAC ducting fabrication and MS/SS structural steel manufacturing."
        image={ABOUT_DATA.heroImageUrl}
        imageAlt="AKT Air Management Systems HVAC ducting and steel fabrication workshop in Patancheru, Hyderabad"
        canonicalPath="/about"
        pageType="AboutPage"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about" }
        ]}
      />

      <section
        className="page-banner"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(26,25,25,.90),rgba(26,25,25,.72)),url("${ABOUT_DATA.heroImageUrl}")`
        }}
      >
        <div className="wrap">
          <div className="eyebrow">
            <span /> {ABOUT_DATA.eyebrow}
          </div>
          <h1>{ABOUT_DATA.title}</h1>
          <p>{ABOUT_DATA.subtitle}</p>
        </div>
      </section>

      <section className="section wrap intro">
        <div className="intro-image">
          <img
            src={ABOUT_DATA.introImageUrl}
            alt="HVAC ductwork fabrication by AKT Air Management Systems in Patancheru, Hyderabad"
            loading="lazy"
            decoding="async"
          />
          <div className="image-label">
            <Factory size={22} aria-hidden="true" />
            <span>
              Patancheru Hub
              <br />
              M G Road Workshop
            </span>
          </div>
        </div>
        <div className="intro-copy">
          <div className="eyebrow dark">WHO WE ARE</div>
          <h2>
            Precision fabrication &amp; <em>HVAC engineering</em>
          </h2>
          <p>{ABOUT_DATA.whoWeAre}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
            <Link to="/services" className="btn btn-small">
              Explore Products &amp; Services <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn-small btn-ghost">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap two-col-grid">
          <div className="info-box">
            <div className="service-icon" aria-hidden="true">
              <Target size={20} />
            </div>
            <h3>Our Mission</h3>
            <p>{ABOUT_DATA.mission}</p>
          </div>
          <div className="info-box">
            <div className="service-icon" aria-hidden="true">
              <Eye size={20} />
            </div>
            <h3>Our Vision</h3>
            <p>{ABOUT_DATA.vision}</p>
          </div>
        </div>
      </section>

      <section className="section wrap intro">
        <div className="intro-copy">
          <div className="eyebrow dark">IN-HOUSE MANUFACTURING</div>
          <h2>{ABOUT_DATA.manufacturingEdgeTitle}</h2>
          <p>{ABOUT_DATA.manufacturingEdge}</p>
          <p className="address-callout">
            <strong>Workshop Address:</strong> {SITE_SETTINGS.address}
          </p>
        </div>
        <div className="intro-image">
          <img
            src={ABOUT_DATA.workshopImageUrl}
            alt="Patancheru workshop steel fabrication and TIG/MIG welding capabilities"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      <section className="darkband">
        <div className="wrap darkband-inner">
          <div>
            <div className="eyebrow">WHY CHOOSE AKT</div>
            <h2>
              Built to <em>SMACNA &amp; IS standards</em>
            </h2>
            <p style={{ color: "#d5d9df", lineHeight: 1.75, marginTop: 14 }}>
              Combining in-house sheet metal ducting fabrication and structural steel fabrication under one roof.
            </p>
          </div>
          <div className="steps">
            {WHY_CHOOSE_AKT.map((item, idx) => (
              <div key={item.title} style={{ alignItems: "flex-start" }}>
                <b>{String(idx + 1).padStart(2, "0")}</b>
                <div>
                  <strong style={{ display: "block", marginBottom: 4 }}>{item.title}</strong>
                  <span style={{ fontSize: 12, color: "#cfd5dc" }}>{item.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-strip">
        <div className="wrap contact-strip-inner">
          <div>
            <span>WORK WITH US</span>
            <h2>Have a CAD drawing or BOQ for ducting or steel fabrication?</h2>
          </div>
          <Link className="btn btn-light" to="/contact">
            <CheckCircle2 size={17} aria-hidden="true" /> Get a Fast Estimate
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
