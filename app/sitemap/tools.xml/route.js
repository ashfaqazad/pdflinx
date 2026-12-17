import lastmod from "@/lib/lastmod.json";
import { seoData } from "@/lib/seoData";

// app/sitemap/tools.xml/route.js
//
// Tool URLs are generated from lib/seoData.js, so every tool page (including
// variants like /pdf-to-word-no-signup) is listed automatically when it is added there.
// A page is skipped if its canonical points to another URL or if it is marked noindex.

const BASE_URL = "https://pdflinx.com";

// Tool pages that have their own route and are not in seoData.
const EXTRA_TOOL_ROUTES = ["/compress-pdf-savings-calculator"];

function normalize(url) {
  return url.replace(/^https?:\/\/(www\.)?pdflinx\.com/, "").replace(/\/+$/, "") || "/";
}

function isNoindex(robots) {
  if (!robots) return false;
  if (typeof robots === "string") return /noindex/i.test(robots);
  return robots.index === false;
}

function isIndexable(slug, meta) {
  if (isNoindex(meta.robots)) return false;
  if (meta.canonical && normalize(meta.canonical) !== `/${slug}`) return false;
  return true;
}

function getToolRoutes() {
  const fromSeoData = Object.entries(seoData)
    .filter(([slug, meta]) => isIndexable(slug, meta))
    .map(([slug]) => `/${slug}`);
  return [...new Set([...fromSeoData, ...EXTRA_TOOL_ROUTES])];
}

export async function GET() {
  const urlsXml = getToolRoutes()
    .map(
      (route) => `
  <url>
    <loc>${BASE_URL}${route}</loc>
    ${lastmod[route] ? `
    <lastmod>${lastmod[route]}</lastmod>` : ""}
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "text/xml" },
  });
}
