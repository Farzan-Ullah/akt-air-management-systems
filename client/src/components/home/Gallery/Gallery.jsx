import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS } from "../../../data/siteData";
import styles from "./Gallery.module.css";

/** Interactive workshop and installation photo gallery with category filtering and lightbox. */
export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ["All", ...Array.from(new Set(GALLERY_ITEMS.map((item) => item.category)))];
  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section className="section section-soft" id="gallery" aria-labelledby="gallery-heading">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow dark">WORKSHOP &amp; SITE GALLERY</div>
            <h2 id="gallery-heading">
              Fabrication &amp; <em>installation gallery</em>
            </h2>
          </div>
          <p>
            Explore real sheet-metal ducting, AHU installations, exhaust blowers, and structural steelwork from our
            Hyderabad workshop and project sites.
          </p>
        </div>

        <div className="filter-pills" role="group" aria-label="Filter gallery by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={activeCategory === cat}
              className={`pill-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.galleryGrid}>
          {filteredItems.map((item, idx) => (
            <figure className={styles.galleryCard} key={item.id}>
              <button
                type="button"
                className={styles.galleryThumbBtn}
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View larger photo: ${item.title}`}
              >
                <img src={item.imageUrl} alt={item.alt} loading="lazy" decoding="async" />
                <span className={styles.galleryZoomBadge} aria-hidden="true">
                  <Expand size={15} />
                </span>
              </button>
              <figcaption className={styles.galleryCaption}>
                <span className={styles.galleryCat}>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className={styles.galleryLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className={styles.galleryLightboxDialog} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.galleryLightboxClose}
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery preview"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className={styles.galleryLightboxMedia}>
              <button
                type="button"
                className={`${styles.galleryLightboxNav} ${styles.galleryLightboxPrev}`}
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length)
                }
                aria-label="Previous image"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>

              <img src={activeItem.imageUrl} alt={activeItem.alt} decoding="async" />

              <button
                type="button"
                className={`${styles.galleryLightboxNav} ${styles.galleryLightboxNext}`}
                onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                aria-label="Next image"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>

            <div className={styles.galleryLightboxInfo}>
              <div>
                <span className={styles.galleryCat}>{activeItem.category}</span>
                <h3>{activeItem.title}</h3>
                <p>{activeItem.caption}</p>
              </div>
              <span className={styles.galleryLightboxCounter}>
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
