import { useEffect } from "react";
import { SITE_SETTINGS } from "../../../data/siteData";
import { buildJsonLdGraph, toAbsoluteUrl } from "../../../utils/seoSchema";

export function SeoHead({
  title,
  description,
  keywords,
  image,
  imageAlt,
  canonicalPath,
  noindex = false,
  pageType = "WebPage",
  breadcrumbs,
  serviceSchema,
  faqSchema,
  itemListSchema,
  includeCatalog = false
}) {
  useEffect(() => {
    const companyName = SITE_SETTINGS.companyName;
    const baseUrl = (
      SITE_SETTINGS.seo.canonicalBaseUrl || window.location.origin
    ).replace(/\/+$/, "");

    const resolvedTitle = title || SITE_SETTINGS.seo.defaultTitle;
    const resolvedDesc = description || SITE_SETTINGS.seo.defaultDescription;
    const resolvedKeywords = keywords || SITE_SETTINGS.seo.defaultKeywords;
    const rawPath = canonicalPath || window.location.pathname || "/";
    const normalizedPath = rawPath === "/" ? "/" : rawPath.replace(/\/+$/, "");
    const resolvedCanonical = `${baseUrl}${normalizedPath}`;
    const resolvedImage = toAbsoluteUrl(baseUrl, image || SITE_SETTINGS.seo.ogImageUrl);
    const resolvedImageAlt = imageAlt || `${companyName} — ${resolvedTitle}`;

    document.title = resolvedTitle;

    const setMeta = (attr, key, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta(
      "name",
      "robots",
      noindex
        ? "noindex, follow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );
    setMeta("name", "description", resolvedDesc);
    setMeta("name", "keywords", resolvedKeywords);
    setMeta("name", "author", companyName);
    setMeta("name", "geo.region", "IN-TG");
    setMeta("name", "geo.placename", "Patancheru, Hyderabad, Telangana");
    setMeta("property", "og:locale", "en_IN");
    setMeta("property", "og:site_name", companyName);
    setMeta("property", "og:title", resolvedTitle);
    setMeta("property", "og:description", resolvedDesc);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", resolvedCanonical);
    if (resolvedImage) {
      setMeta("property", "og:image", resolvedImage);
      setMeta("property", "og:image:alt", resolvedImageAlt);
    }
    setMeta("name", "twitter:card", resolvedImage ? "summary_large_image" : "summary");
    setMeta("name", "twitter:title", resolvedTitle);
    setMeta("name", "twitter:description", resolvedDesc);
    if (resolvedImage) {
      setMeta("name", "twitter:image", resolvedImage);
      setMeta("name", "twitter:image:alt", resolvedImageAlt);
    }

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.rel = "canonical";
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = resolvedCanonical;

    const jsonLd = buildJsonLdGraph({
      baseUrlOverride: baseUrl,
      title: resolvedTitle,
      description: resolvedDesc,
      image: image || SITE_SETTINGS.seo.ogImageUrl,
      imageAlt: resolvedImageAlt,
      canonicalPath: normalizedPath,
      pageType,
      breadcrumbs,
      serviceSchema,
      faqSchema,
      itemListSchema,
      includeCatalog
    });

    let ld = document.getElementById("akt-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "akt-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(jsonLd);
  }, [
    title,
    description,
    keywords,
    image,
    imageAlt,
    canonicalPath,
    noindex,
    pageType,
    breadcrumbs,
    serviceSchema,
    faqSchema,
    itemListSchema,
    includeCatalog
  ]);

  return null;
}
