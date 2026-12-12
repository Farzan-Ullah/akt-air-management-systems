import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { HERO_SLIDES, PRODUCTS_SOLUTIONS_DATA } from "../../../data/siteData";
import styles from "./HeroBanner.module.css";

/** Centered auto-rotating hero slideshow with technical quote and brochure CTAs. */
export function HeroBanner() {
  const [slideIndex, setSlideIndex] = useState(0);
  const { hero } = PRODUCTS_SOLUTIONS_DATA;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className={styles.hero} aria-label="HVAC ducting and steel fabrication showcase">
      <div className={styles.heroSlides} aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            className={`${styles.heroSlide} ${idx === slideIndex ? styles.heroSlideActive : ""}`}
            style={{ backgroundImage: `url("${slide.src}")` }}
            role="img"
            aria-label={slide.alt}
          />
        ))}
        <div className={styles.heroOverlay} />
      </div>

      <button
        type="button"
        className={`${styles.heroArrow} ${styles.heroArrowLeft}`}
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`${styles.heroArrow} ${styles.heroArrowRight}`}
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <ChevronRight size={22} aria-hidden="true" />
      </button>

      <div className={`wrap ${styles.heroInner}`}>
        <div className="eyebrow eyebrow-centered">
          <span /> {HERO_SLIDES[slideIndex].eyebrow} <span />
        </div>
        <h1>{hero.title}</h1>
        <p>{hero.subtitle}</p>
        <div className={styles.heroActions}>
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

        <div className={styles.heroDots} aria-label="Hero slideshow controls">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              className={`${styles.heroDot} ${idx === slideIndex ? styles.heroDotActive : ""}`}
              onClick={() => setSlideIndex(idx)}
              aria-label={`Slide ${idx + 1}: ${slide.alt}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
