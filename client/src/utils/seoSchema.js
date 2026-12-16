import {
  FAQS,
  GALLERY_ITEMS,
  PAGE_SEO,
  PROJECTS,
  SERVICES,
  SITE_SETTINGS
} from "../data/siteData.js";

export const SERVICE_AREAS = [
  "Hyderabad",
  "Secunderabad",
  "Patancheru",
  "Pashamylaram",
  "Gachibowli",
  "HITEC City",
  "Kukatpally",
  "Miyapur",
  "Shamshabad",
  "Jeedimetla",
  "Sangareddy",
  "Telangana",
  "South India"
];

export const KNOWS_ABOUT = [
  "Duct Fabrication Services",
  "GI Duct Fabrication",
  "Stainless Steel Duct Fabrication",
  "HVAC Ductwork Installation",
  "HVAC Installation Services",
  "HVAC Maintenance Services",
  "Air Handling Unit (AHU) Installation & Maintenance",
  "Industrial Evaporative Coolers & Ventilation Blowers",
  "Aluminum Air Grills & Diffusers",
  "Volume Control Dampers & Fire Dampers",
  "Nitrile Rubber Foam Acoustic Insulation",
  "Stainless Steel & Mild Steel Fabrication",
  "SS & MS Handrail Fabrication",
  "Steel Staircase & Industrial Platform Fabrication",
  "Central AC Annual Maintenance Contracts (AMC)"
];

export function toAbsoluteUrl(baseUrl, pathOrUrl) {
  if (!pathOrUrl) return "";
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${baseUrl}${encodeURI(normalized)}`;
}

/** Builds a Schema.org JSON-LD @graph for both runtime SeoHead and build-time route HTML generation. */
export function buildJsonLdGraph({
  baseUrlOverride,
  title,
  description,
  image,
  imageAlt,
  canonicalPath = "/",
  pageType = "WebPage",
  breadcrumbs,
  serviceSchema,
  faqSchema,
  itemListSchema,
  includeCatalog = false
}) {
  const companyName = SITE_SETTINGS.companyName;
  const baseUrl = (baseUrlOverride || SITE_SETTINGS.seo.canonicalBaseUrl).replace(/\/+$/, "");

  const resolvedTitle = title || SITE_SETTINGS.seo.defaultTitle;
  const resolvedDesc = description || SITE_SETTINGS.seo.defaultDescription;
  const normalizedPath = canonicalPath === "/" ? "/" : canonicalPath.replace(/\/+$/, "");
  const resolvedCanonical = `${baseUrl}${normalizedPath}`;
  const resolvedImage = toAbsoluteUrl(baseUrl, image || SITE_SETTINGS.seo.ogImageUrl);
  const resolvedImageAlt = imageAlt || `${companyName} — ${resolvedTitle}`;

  const orgId = `${baseUrl}/#organization`;
  const websiteId = `${baseUrl}/#website`;
  const localBusinessId = `${baseUrl}/#localbusiness`;
  const logoUrl = toAbsoluteUrl(baseUrl, "/images/akt-logo.png");

  const contactPoints = SITE_SETTINGS.phones?.length
    ? SITE_SETTINGS.phones.map((num) => ({
        "@type": "ContactPoint",
        telephone: num,
        contactType: "sales and customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Telugu"]
      }))
    : undefined;

  const addressObj = {
    "@type": "PostalAddress",
    streetAddress: "M.G. Road, Patancheru",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "502319",
    addressCountry: "IN"
  };

  const offerCatalog = includeCatalog
    ? {
        "@type": "OfferCatalog",
        name: "HVAC Ducting, Air Distribution & Steel Fabrication Services",
        itemListElement: SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.shortDescription,
            url: `${baseUrl}/services/${service.slug}`
          }
        }))
      }
    : undefined;

  const graph = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: companyName,
      legalName: companyName,
      url: `${baseUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: logoUrl
      },
      address: addressObj,
      areaServed: SERVICE_AREAS,
      knowsAbout: KNOWS_ABOUT,
      ...(SITE_SETTINGS.email ? { email: SITE_SETTINGS.email } : {}),
      ...(SITE_SETTINGS.phone ? { telephone: SITE_SETTINGS.phone } : {}),
      ...(contactPoints ? { contactPoint: contactPoints } : {})
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${baseUrl}/`,
      name: companyName,
      description: SITE_SETTINGS.seo.defaultDescription,
      publisher: { "@id": orgId },
      inLanguage: "en-IN"
    },
    {
      "@type": ["LocalBusiness", "HVACBusiness"],
      "@id": localBusinessId,
      name: companyName,
      description: resolvedDesc,
      url: `${baseUrl}/`,
      logo: logoUrl,
      ...(resolvedImage ? { image: resolvedImage } : {}),
      ...(SITE_SETTINGS.email ? { email: SITE_SETTINGS.email } : {}),
      ...(SITE_SETTINGS.phone ? { telephone: SITE_SETTINGS.phone } : {}),
      ...(contactPoints ? { contactPoint: contactPoints } : {}),
      address: addressObj,
      hasMap: SITE_SETTINGS.mapsUrl,
      priceRange: "$$",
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
      areaServed: SERVICE_AREAS.map((place) => ({
        "@type": "Place",
        name: place
      })),
      knowsAbout: KNOWS_ABOUT,
      ...(offerCatalog ? { hasOfferCatalog: offerCatalog } : {}),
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
      inLanguage: "en-IN",
      ...(resolvedImage
        ? {
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: resolvedImage,
              caption: resolvedImageAlt
            }
          }
        : {}),
      ...(breadcrumbs?.length ? { breadcrumb: { "@id": `${resolvedCanonical}#breadcrumb` } } : {})
    }
  ];

  if (breadcrumbs?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${resolvedCanonical}#breadcrumb`,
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
      ...(serviceSchema.alternateName ? { alternateName: serviceSchema.alternateName } : {}),
      description: serviceSchema.description || resolvedDesc,
      serviceType: serviceSchema.serviceType || serviceSchema.category || "HVAC Ducting & Ventilation",
      url: resolvedCanonical,
      ...(resolvedImage ? { image: resolvedImage } : {}),
      provider: { "@id": localBusinessId },
      areaServed: SERVICE_AREAS.map((place) => ({
        "@type": "Place",
        name: place
      }))
    });
  }

  if (itemListSchema?.items?.length) {
    graph.push({
      "@type": "ItemList",
      name: itemListSchema.name,
      numberOfItems: itemListSchema.items.length,
      itemListElement: itemListSchema.items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        url: `${baseUrl}${item.url}`
      }))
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

  return {
    "@context": "https://schema.org",
    "@graph": graph
  };
}

/** Canonical list of all public routes, metadata, and sitemap entries. */
export function getAllStaticRoutesSeo() {
  const lastmod = "2026-12-16";

  const homeImages = [
    ...GALLERY_ITEMS.map((g) => ({
      url: g.imageUrl,
      title: g.title,
      caption: g.caption
    }))
  ];

  const staticRoutes = [
    {
      path: "/",
      outputFile: "index.html",
      title: PAGE_SEO.home.title,
      description: PAGE_SEO.home.description,
      keywords: PAGE_SEO.home.keywords,
      image: PAGE_SEO.home.image,
      imageAlt: PAGE_SEO.home.imageAlt,
      canonicalPath: "/",
      pageType: "WebPage",
      faqSchema: FAQS,
      includeCatalog: true,
      lastmod,
      changefreq: "weekly",
      priority: "1.0",
      sitemapImages: homeImages
    },
    {
      path: "/about",
      outputFile: "about.html",
      title: PAGE_SEO.about.title,
      description: PAGE_SEO.about.description,
      keywords: PAGE_SEO.about.keywords,
      image: PAGE_SEO.about.image,
      imageAlt: PAGE_SEO.about.imageAlt,
      canonicalPath: "/about",
      pageType: "AboutPage",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "About Us", url: "/about" }
      ],
      lastmod,
      changefreq: "monthly",
      priority: "0.8"
    },
    {
      path: "/services",
      outputFile: "services.html",
      title: PAGE_SEO.services.title,
      description: PAGE_SEO.services.description,
      keywords: PAGE_SEO.services.keywords,
      image: PAGE_SEO.services.image,
      imageAlt: PAGE_SEO.services.imageAlt,
      canonicalPath: "/services",
      pageType: "CollectionPage",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Products & Solutions", url: "/services" }
      ],
      includeCatalog: true,
      itemListSchema: {
        name: "AKT Air Management Systems HVAC & Steel Fabrication Services",
        items: SERVICES.map((s) => ({
          name: s.title,
          url: `/services/${s.slug}`
        }))
      },
      lastmod,
      changefreq: "weekly",
      priority: "0.9"
    },
    ...SERVICES.map((service) => ({
      path: `/services/${service.slug}`,
      outputFile: `services/${service.slug}.html`,
      title: service.seo?.title || `${service.title} | ${SITE_SETTINGS.companyName}`,
      description:
        service.seo?.description || `${service.title} in Hyderabad — ${service.shortDescription}`,
      keywords:
        service.seo?.keywords ||
        `${service.title} Hyderabad, ${service.category} Telangana, ${SITE_SETTINGS.seo.defaultKeywords}`,
      image: service.imageUrl,
      imageAlt: `${service.title} by AKT Air Management Systems in Hyderabad`,
      canonicalPath: `/services/${service.slug}`,
      pageType: "ItemPage",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Products & Services", url: "/services" },
        { name: service.title, url: `/services/${service.slug}` }
      ],
      serviceSchema: {
        name: service.title,
        alternateName: service.seo?.alternateName,
        description: service.fullDescription,
        serviceType: service.seo?.serviceType || service.category,
        category: service.category
      },
      lastmod,
      changefreq: "monthly",
      priority: "0.8",
      sitemapImages: [
        {
          url: service.imageUrl,
          title: service.title,
          caption: service.shortDescription
        }
      ]
    })),
    {
      path: "/projects",
      outputFile: "projects.html",
      title: PAGE_SEO.projects.title,
      description: PAGE_SEO.projects.description,
      keywords: PAGE_SEO.projects.keywords,
      image: PAGE_SEO.projects.image,
      imageAlt: PAGE_SEO.projects.imageAlt,
      canonicalPath: "/projects",
      pageType: "CollectionPage",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Projects", url: "/projects" }
      ],
      itemListSchema: {
        name: "AKT Air Management Systems Hyderabad & Telangana Projects",
        items: PROJECTS.map((p) => ({
          name: p.title,
          url: `/projects/${p.slug}`
        }))
      },
      lastmod,
      changefreq: "monthly",
      priority: "0.9"
    },
    ...PROJECTS.map((project) => ({
      path: `/projects/${project.slug}`,
      outputFile: `projects/${project.slug}.html`,
      title: project.seo?.title || `${project.title} | ${SITE_SETTINGS.companyName}`,
      description: project.seo?.description || project.description,
      keywords: project.seo?.keywords || PAGE_SEO.projects.keywords,
      image: project.imageUrl,
      imageAlt: `${project.title} — ${project.location}`,
      canonicalPath: `/projects/${project.slug}`,
      pageType: "ItemPage",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Projects", url: "/projects" },
        { name: project.title, url: `/projects/${project.slug}` }
      ],
      lastmod,
      changefreq: "monthly",
      priority: "0.8",
      sitemapImages: [
        {
          url: project.imageUrl,
          title: project.title,
          caption: project.description
        }
      ]
    })),
    {
      path: "/contact",
      outputFile: "contact.html",
      title: PAGE_SEO.contact.title,
      description: PAGE_SEO.contact.description,
      keywords: PAGE_SEO.contact.keywords,
      image: PAGE_SEO.contact.image,
      imageAlt: PAGE_SEO.contact.imageAlt,
      canonicalPath: "/contact",
      pageType: "ContactPage",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Contact Us", url: "/contact" }
      ],
      lastmod,
      changefreq: "monthly",
      priority: "0.8"
    }
  ];

  return staticRoutes;
}
