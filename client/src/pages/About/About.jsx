import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Target, Eye, Factory } from "lucide-react";
import { SeoHead } from "../../components/common/SeoHead/SeoHead";
import { ROUTES } from "../../constants/routes";
import { ABOUT_DATA, SITE_SETTINGS, WHY_CHOOSE_AKT } from "../../data/siteData";
import { PublicLayout } from "../../layouts/PublicLayout/PublicLayout";
import styles from "./About.module.css";

export function AboutPage() {
  return (
    <PublicLayout>
      <SeoHead
        title={`About Us | ${SITE_SETTINGS.companyName}`}
        description="Learn about AKT Air Management Systems Pvt. Ltd. in Hyderabad — in-house HVAC ducting fabrication and MS/SS structural steel manufacturing."
        image={ABOUT_DATA.heroImageUrl}
        imageAlt="AKT Air Management Systems HVAC ducting and steel fabrication workshop in Hyderabad"
        canonicalPath={ROUTES.ABOUT}
        pageType="AboutPage"
        breadcrumbs={[
          { name: "Home", url: ROUTES.HOME },
          { name: "About Us", url: ROUTES.ABOUT }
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

      <section className={`section wrap ${styles.intro}`}>
        <div className={styles.introImage}>
          <img
            src={ABOUT_DATA.introImageUrl}
            alt="HVAC ductwork fabrication by AKT Air Management Systems in Hyderabad"
            loading="lazy"
            decoding="async"
          />
          <div className={styles.imageLabel}>
            <Factory size={22} aria-hidden="true" />
            <span>
              Hyderabad Hub
              <br />
              M G Road Workshop
            </span>
          </div>
        </div>
        <div className={styles.introCopy}>
          <div className="eyebrow dark">WHO WE ARE</div>
          <h2>
            Precision fabrication &amp; <em>HVAC engineering</em>
          </h2>
          <p>{ABOUT_DATA.whoWeAre}</p>
          <div className={styles.introActions}>
            <Link to={ROUTES.SERVICES} className="btn btn-small">
              Explore Products &amp; Services <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to={ROUTES.CONTACT} className="btn btn-small btn-ghost">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className={`wrap ${styles.twoColGrid}`}>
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

      <section className={`section wrap ${styles.intro}`}>
        <div className={styles.introCopy}>
          <div className="eyebrow dark">IN-HOUSE MANUFACTURING</div>
          <h2>{ABOUT_DATA.manufacturingEdgeTitle}</h2>
          <p>{ABOUT_DATA.manufacturingEdge}</p>
          <p className={styles.addressCallout}>
            <strong>Workshop Address:</strong> {SITE_SETTINGS.address}
          </p>
        </div>
        <div className={styles.introImage}>
          <img
            src={ABOUT_DATA.workshopImageUrl}
            alt="Hyderabad workshop steel fabrication and TIG/MIG welding capabilities"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      <section className={styles.darkband}>
        <div className={`wrap ${styles.darkbandInner}`}>
          <div>
            <div className="eyebrow">WHY CHOOSE AKT</div>
            <h2>
              Built to <em>SMACNA &amp; IS standards</em>
            </h2>
            <p className={styles.darkbandLead}>
              Combining in-house sheet metal ducting fabrication and structural steel fabrication under one roof.
            </p>
          </div>
          <div className={styles.steps}>
            {WHY_CHOOSE_AKT.map((item, idx) => (
              <div key={item.title}>
                <b>{String(idx + 1).padStart(2, "0")}</b>
                <div>
                  <strong className={styles.stepTitle}>{item.title}</strong>
                  <span className={styles.stepDesc}>{item.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contactStrip}>
        <div className={`wrap ${styles.contactStripInner}`}>
          <div>
            <span>WORK WITH US</span>
            <h2>Have a CAD drawing or BOQ for ducting or steel fabrication?</h2>
          </div>
          <Link className="btn btn-light" to={ROUTES.CONTACT}>
            <CheckCircle2 size={17} aria-hidden="true" /> Get a Fast Estimate
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
