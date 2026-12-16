import fs from "node:fs";
import path from "node:path";
import { SITE_SETTINGS } from "../src/data/siteData.js";
import {
  buildJsonLdGraph,
  getAllStaticRoutesSeo,
  toAbsoluteUrl
} from "../src/utils/seoSchema.js";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderSeoHeadBlock(route, baseUrl) {
  const companyName = SITE_SETTINGS.companyName;
  const canonicalUrl = `${baseUrl}${route.canonicalPath === "/" ? "/" : route.canonicalPath}`;
  const imageUrl = toAbsoluteUrl(baseUrl, route.image || SITE_SETTINGS.seo.ogImageUrl);
  const imageAlt = route.imageAlt || `${companyName} — ${route.title}`;

  const jsonLd = buildJsonLdGraph({
    baseUrlOverride: baseUrl,
    title: route.title,
    description: route.description,
    image: route.image || SITE_SETTINGS.seo.ogImageUrl,
    imageAlt,
    canonicalPath: route.canonicalPath,
    pageType: route.pageType,
    breadcrumbs: route.breadcrumbs,
    serviceSchema: route.serviceSchema,
    faqSchema: route.faqSchema,
    itemListSchema: route.itemListSchema,
    includeCatalog: route.includeCatalog
  });

  const safeJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return [
    `<title>${escapeHtml(route.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(route.description)}" />`,
    `    <meta name="keywords" content="${escapeHtml(route.keywords)}" />`,
    `    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `    <meta property="og:locale" content="en_IN" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:site_name" content="${escapeHtml(companyName)}" />`,
    `    <meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `    <meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
    `    <meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
    `    <meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `    <script id="akt-jsonld" type="application/ld+json">${safeJsonLd}</script>`
  ].join("\n");
}

export function buildSitemapXml(routes, baseUrl) {
  const urlEntries = routes
    .map((route) => {
      const loc = `${baseUrl}${route.canonicalPath === "/" ? "/" : route.canonicalPath}`;
      const imagesXml = (route.sitemapImages || [])
        .map((img) => {
          const imgLoc = toAbsoluteUrl(baseUrl, img.url);
          return [
            "    <image:image>",
            `      <image:loc>${escapeHtml(imgLoc)}</image:loc>`,
            img.title ? `      <image:title>${escapeHtml(img.title)}</image:title>` : null,
            img.caption ? `      <image:caption>${escapeHtml(img.caption)}</image:caption>` : null,
            "    </image:image>"
          ]
            .filter(Boolean)
            .join("\n");
        })
        .join("\n");

      return [
        "  <url>",
        `    <loc>${escapeHtml(loc)}</loc>`,
        `    <lastmod>${route.lastmod}</lastmod>`,
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
        imagesXml || null,
        "  </url>"
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    urlEntries,
    "</urlset>",
    ""
  ].join("\n");
}

function buildHtaccess(subRoutes) {
  const routeRules = subRoutes.map((route) => {
    const cleanPath = route.path.replace(/^\/+/, "");
    return `  RewriteRule ^${cleanPath}/?$ __seo/${route.outputFile} [L]`;
  });

  return [
    "<IfModule mod_rewrite.c>",
    "  RewriteEngine On",
    "  RewriteBase /",
    "  RewriteRule ^index\\.html$ - [L]",
    "  RewriteRule ^__seo/ - [L]",
    "",
    "  # Serve route-specific prerendered SEO HTML without trailing-slash redirects",
    ...routeRules,
    "",
    "  RewriteCond %{REQUEST_FILENAME} !-f",
    "  RewriteCond %{REQUEST_FILENAME} !-d",
    "  RewriteRule . /index.html [L]",
    "</IfModule>",
    "",
    "<IfModule mod_deflate.c>",
    "  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json image/svg+xml",
    "</IfModule>",
    "",
    "<IfModule mod_expires.c>",
    "  ExpiresActive On",
    '  ExpiresByType text/html "access plus 0 seconds"',
    '  ExpiresByType application/xml "access plus 1 hour"',
    '  ExpiresByType text/css "access plus 1 year"',
    '  ExpiresByType application/javascript "access plus 1 year"',
    '  ExpiresByType image/jpeg "access plus 1 year"',
    '  ExpiresByType image/png "access plus 1 year"',
    '  ExpiresByType image/svg+xml "access plus 1 year"',
    '  ExpiresByType application/pdf "access plus 1 month"',
    "</IfModule>",
    ""
  ].join("\n");
}

/**
 * Vite plugin that injects per-route SEO metadata + Schema.org JSON-LD into static HTML
 * files, generates an image-enriched sitemap.xml, and keeps Apache .htaccess route rules synced.
 */
export function seoBuildPlugin() {
  let outDir = "dist";
  let rootDir = process.cwd();

  return {
    name: "akt-seo-prerender",
    apply: "build",
    configResolved(config) {
      rootDir = config.root;
      outDir = path.resolve(rootDir, config.build.outDir || "dist");
    },
    closeBundle() {
      const indexPath = path.join(outDir, "index.html");
      if (!fs.existsSync(indexPath)) return;

      const templateHtml = fs.readFileSync(indexPath, "utf8");
      const seoPattern = /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/;
      if (!seoPattern.test(templateHtml)) {
        throw new Error(
          "seoBuildPlugin: Missing <!-- SEO:START --> ... <!-- SEO:END --> markers in index.html"
        );
      }

      const baseUrl = SITE_SETTINGS.seo.canonicalBaseUrl.replace(/\/+$/, "");
      const routes = getAllStaticRoutesSeo();

      for (const route of routes) {
        const seoBlock = `<!-- SEO:START -->\n    ${renderSeoHeadBlock(route, baseUrl)}\n    <!-- SEO:END -->`;
        const routeHtml = templateHtml.replace(seoPattern, seoBlock);
        const destPath =
          route.path === "/"
            ? path.join(outDir, "index.html")
            : path.join(outDir, "__seo", route.outputFile);
        fs.mkdirSync(path.dirname(destPath), { recursive: true });
        fs.writeFileSync(destPath, routeHtml, "utf8");
      }

      const sitemapXml = buildSitemapXml(routes, baseUrl);
      fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemapXml, "utf8");

      const subRoutes = routes.filter((r) => r.path !== "/");
      fs.writeFileSync(path.join(outDir, ".htaccess"), buildHtaccess(subRoutes), "utf8");
    }
  };
}
