import { useEffect } from "react";
import { SITE_SETTINGS } from "../data/siteData";

type Breadcrumb = { name: string; url: string };

export function SeoHead({
  title,
  description,
  keywords,
  image,
  canonicalPath,
  breadcrumbs,
  serviceSchema
}: {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  canonicalPath?: string;
  breadcrumbs?: Breadcrumb[];
  serviceSchema?: { name: string; description?: string; category?: string };
}) {
  useEffect(() => {
    const companyName = SITE_SETTINGS.companyName;
    const resolvedTitle = title || SITE_SETTINGS.seo.defaultTitle;
    const resolvedDesc = description || SITE_SETTINGS.seo.defaultDescription;
    const resolvedKeywords = keywords || SITE_SETTINGS.seo.defaultKeywords;
    const origin = window.location.origin.replace(/\/+$/, "");
    const resolvedCanonical = `${origin}${canonicalPath || window.location.pathname}`;
    const resolvedImage = image || SITE_SETTINGS.seo.ogImageUrl;

    document.title = resolvedTitle;

    const setMeta = (attr: "name" | "property", key: string, content: string) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta("name", "description", resolvedDesc);
    setMeta("name", "keywords", resolvedKeywords);
    setMeta("property", "og:title", resolvedTitle);
    setMeta("property", "og:description", resolvedDesc);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", resolvedCanonical);
    if (resolvedImage) setMeta("property", "og:image", resolvedImage);
    setMeta("name", "twitter:card", resolvedImage ? "summary_large_image" : "summary");
    setMeta("name", "twitter:title", resolvedTitle);
    setMeta("name", "twitter:description", resolvedDesc);
    if (resolvedImage) setMeta("name", "twitter:image", resolvedImage);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.rel = "canonical";
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = resolvedCanonical;

    const graph: any[] = [
      {
        "@type": "Organization",
        name: companyName,
        url: origin,
        ...(SITE_SETTINGS.email ? { email: SITE_SETTINGS.email } : {}),
        ...(SITE_SETTINGS.phone ? { telephone: SITE_SETTINGS.phone } : {})
      },
      {
        "@type": "LocalBusiness",
        name: companyName,
        description: resolvedDesc,
        url: origin,
        ...(resolvedImage ? { image: resolvedImage } : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_SETTINGS.address,
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN"
        },
        areaServed: "Hyderabad, Telangana, India"
      }
    ];

    if (breadcrumbs?.length) {
      graph.push({
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((b, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: b.name,
          item: `${origin}${b.url}`
        }))
      });
    }

    if (serviceSchema) {
      graph.push({
        "@type": "Service",
        name: serviceSchema.name,
        description: serviceSchema.description || resolvedDesc,
        serviceType: serviceSchema.category || "HVAC Ducting & Ventilation",
        provider: { "@type": "LocalBusiness", name: companyName },
        areaServed: "Hyderabad, Telangana, India"
      });
    }

    let ld = document.getElementById("akt-jsonld") as HTMLScriptElement | null;
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "akt-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  }, [title, description, keywords, image, canonicalPath, breadcrumbs, serviceSchema]);

  return null;
}
