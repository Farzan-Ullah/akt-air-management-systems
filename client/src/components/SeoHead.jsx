import { useEffect } from "react";
import { SITE_SETTINGS } from "../data/siteData";

function toAbsoluteUrl(baseUrl, pathOrUrl) {
  if (!pathOrUrl) return "";
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${baseUrl}${encodeURI(normalized)}`;
}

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
  faqSchema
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

    const orgId = `${baseUrl}/#organization`;
    const websiteId = `${baseUrl}/#website`;
    const localBusinessId = `${baseUrl}/#localbusiness`;
    const logoUrl = toAbsoluteUrl(baseUrl, "/images/akt-header-logo.png");

    const graph = [
      {
        "@type": "Organization",
        "@id": orgId,
        name: companyName,
        url: `${baseUrl}/`,
        logo: logoUrl,
        ...(SITE_SETTINGS.email ? { email: SITE_SETTINGS.email } : {}),
        ...(SITE_SETTINGS.phone ? { telephone: SITE_SETTINGS.phone } : {}),
        ...(SITE_SETTINGS.phones?.length
          ? {
              contactPoint: SITE_SETTINGS.phones.map((num) => ({
                "@type": "ContactPoint",
                telephone: num,
                contactType: "customer service",
                areaServed: "IN"
              }))
            }
          : {})
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${baseUrl}/`,
        name: companyName,
        publisher: { "@id": orgId },
        inLanguage: "en-IN"
      },
      {
        "@type": "LocalBusiness",
        "@id": localBusinessId,
        name: companyName,
        description: resolvedDesc,
        url: `${baseUrl}/`,
        logo: logoUrl,
        ...(resolvedImage ? { image: resolvedImage } : {}),
        ...(SITE_SETTINGS.email ? { email: SITE_SETTINGS.email } : {}),
        ...(SITE_SETTINGS.phone ? { telephone: SITE_SETTINGS.phone } : {}),
        ...(SITE_SETTINGS.phones?.length
          ? {
              contactPoint: SITE_SETTINGS.phones.map((num) => ({
                "@type": "ContactPoint",
                telephone: num,
                contactType: "customer service",
                areaServed: "IN"
              }))
            }
          : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: "Building No./Flat No. 6-79/2, M G Road, Patancheru",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          postalCode: "502319",
          addressCountry: "IN"
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday"
            ],
            opens: "09:30",
            closes: "18:30"
          }
        ],
        areaServed: ["Patancheru", "Hyderabad", "Sangareddy", "Telangana", "South India"],
        parentOrganization: { "@id": orgId }
      },
      {
        "@type": pageType,
        "@id": `${resolvedCanonical}#webpage`,
        url: resolvedCanonical,
        name: resolvedTitle,
        description: resolvedDesc,
        isPartOf: { "@id": websiteId },
        about: { "@id": localBusinessId },
        inLanguage: "en-IN"
      }
    ];

    if (breadcrumbs?.length) {
      graph.push({
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((b, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: b.name,
          item: `${baseUrl}${b.url}`
        }))
      });
    }

    if (serviceSchema) {
      graph.push({
        "@type": "Service",
        name: serviceSchema.name,
        description: serviceSchema.description || resolvedDesc,
        serviceType: serviceSchema.category || "HVAC Ducting & Ventilation",
        provider: { "@id": localBusinessId },
        areaServed: "Hyderabad, Telangana, India"
      });
    }

    if (faqSchema?.length) {
      graph.push({
        "@type": "FAQPage",
        mainEntity: faqSchema.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer
          }
        }))
      });
    }

    let ld = document.getElementById("akt-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "akt-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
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
    faqSchema
  ]);

  return null;
}
