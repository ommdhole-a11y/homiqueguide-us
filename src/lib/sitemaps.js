// Sitemaps, split by type: /sitemap.xml is the index and points to one file
// per section. Built from the same data the pages use, so new guides, cities
// and calculators appear by themselves. Mirrors homiqueguide-in/src/lib/sitemaps.js.
import { SITE_URL } from "@/lib/site";
import { getNewsList } from "@/lib/news";
import { blogSite } from "@/data/blogSite";
import { getPosts } from "@/lib/blog";
import { calculators } from "@/data/calculators";
import { ADVISOR_UPDATED, advisorPages } from "@/data/advisor";
import { UPDATED as CITIES_UPDATED } from "@/data/cityGuide";
import { cities } from "@/data/cities";

export const CITIES_PATH = "/top-usa-cities";

export const STATIC = [
  ["/", "weekly", 1.0],
  ["/blog", "weekly", 0.8],
  [CITIES_PATH, "monthly", 0.8],
  ["/calculators", "monthly", 0.7],
  ["/advisor", "monthly", 0.7],
  ["/news-insights", "weekly", 0.6],
  ["/about-us", "yearly", 0.4],
  ["/contact-us", "yearly", 0.4],
  ["/privacy-policy", "yearly", 0.2],
  ["/terms-of-service", "yearly", 0.2],
];

export const advisorSlugs = () => Object.keys(advisorPages).filter((k) => k !== "index");

const esc = (s) =>
  String(s ?? "").replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]);
const day = (d) => {
  const t = Date.parse(String(d || ""));
  return Number.isFinite(t) ? new Date(t).toISOString().slice(0, 10) : undefined;
};

function entry({ path, lastmod, changefreq, priority }) {
  return [
    "  <url>",
    `    <loc>${esc(SITE_URL + path)}</loc>`,
    lastmod && `    <lastmod>${lastmod}</lastmod>`,
    changefreq && `    <changefreq>${changefreq}</changefreq>`,
    priority != null && `    <priority>${priority.toFixed(1)}</priority>`,
    "  </url>",
  ]
    .filter(Boolean)
    .join("\n");
}

// Each section returns [{ path, lastmod?, changefreq?, priority? }].
export const SECTIONS = {
  pages: () => [
    ...STATIC.map(([path, changefreq, priority]) => ({ path, changefreq, priority })),
    ...calculators.map((c) => ({ path: `/calculators/${c.slug}`, changefreq: "monthly", priority: 0.6 })),
    ...advisorSlugs().map((slug) => ({ path: `/advisor/${slug}`, lastmod: ADVISOR_UPDATED, changefreq: "monthly", priority: 0.5 })),
  ],
  posts: async () => (await getPosts()).map((p) => ({ path: `/blog/${p.category}/${p.slug}`, lastmod: day(p.updated || p.date), changefreq: "monthly", priority: 0.6 })),
  categories: async () => {
    const posts = await getPosts();
    return blogSite.categories
      .filter((c) => posts.some((p) => p.category === c.slug))
      .map((c) => ({ path: `/blog/${c.slug}`, lastmod: day(posts.filter((p) => p.category === c.slug).map((p) => p.updated || p.date).sort().pop()), changefreq: "weekly", priority: 0.5 }));
  },
  cities: () => cities.map((c) => ({ path: `${CITIES_PATH}/${c.slug}`, lastmod: CITIES_UPDATED, changefreq: "monthly", priority: 0.7 })),
  news: async () => (await getNewsList()).map((n) => ({ path: `/news-insights/${n.slug}`, lastmod: day(n.updatedAt || n.date), changefreq: "weekly", priority: 0.6 })),
};

const xmlResponse = (xml) => new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=600" } });

export async function sectionResponse(name) {
  const seen = new Set();
  const unique = (await SECTIONS[name]()).filter((u) => !seen.has(u.path) && seen.add(u.path));
  return xmlResponse(['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...unique.map(entry), "</urlset>"].join("\n"));
}

export async function indexResponse() {
  const parts = [];
  for (const name of Object.keys(SECTIONS)) {
    const urls = await SECTIONS[name]();
    if (!urls.length) continue;
    const last = urls.map((u) => u.lastmod).filter(Boolean).sort().pop();
    parts.push(["  <sitemap>", `    <loc>${SITE_URL}/sitemap-${name}.xml</loc>`, last && `    <lastmod>${last}</lastmod>`, "  </sitemap>"].filter(Boolean).join("\n"));
  }
  return xmlResponse(['<?xml version="1.0" encoding="UTF-8"?>', '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...parts, "</sitemapindex>"].join("\n"));
}
