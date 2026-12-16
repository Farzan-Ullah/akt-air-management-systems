import { SeoHead } from "../../components/common/SeoHead/SeoHead";
import { Capabilities } from "../../components/home/Capabilities/Capabilities";
import { CtaBanner } from "../../components/home/CtaBanner/CtaBanner";
import { FAQ } from "../../components/home/FAQ/FAQ";
import { Gallery } from "../../components/home/Gallery/Gallery";
import { HeroBanner } from "../../components/home/HeroBanner/HeroBanner";
import { Industries } from "../../components/home/Industries/Industries";
import { IntroAbout } from "../../components/home/IntroAbout/IntroAbout";
import { Projects } from "../../components/home/Projects/Projects";
import { QuoteSection } from "../../components/home/QuoteSection/QuoteSection";
import { ServicesShowcase } from "../../components/home/ServicesShowcase/ServicesShowcase";
import { TrustStrip } from "../../components/home/TrustStrip/TrustStrip";
import { WhyUs } from "../../components/home/WhyUs/WhyUs";
import { ROUTES } from "../../constants/routes";
import { FAQS, PAGE_SEO } from "../../data/siteData";
import { PublicLayout } from "../../layouts/PublicLayout/PublicLayout";
import styles from "./Home.module.css";

/** Main landing page composed of modular sections. */
export function HomePage() {
  return (
    <PublicLayout>
      <SeoHead
        title={PAGE_SEO.home.title}
        description={PAGE_SEO.home.description}
        keywords={PAGE_SEO.home.keywords}
        image={PAGE_SEO.home.image}
        imageAlt={PAGE_SEO.home.imageAlt}
        canonicalPath={ROUTES.HOME}
        faqSchema={FAQS}
        includeCatalog
      />
      <div className={styles.homePage}>
        <HeroBanner />
        <TrustStrip />
        <IntroAbout />
        <Capabilities />
        <ServicesShowcase />
        <WhyUs />
        <Industries />
        <Projects />
        <Gallery />
        <FAQ />
        <QuoteSection />
        <CtaBanner />
      </div>
    </PublicLayout>
  );
}
