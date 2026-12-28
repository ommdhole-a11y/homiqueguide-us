// /llms.txt: a short Markdown introduction to HomiqueGuide USA for AI systems,
// with links to the main public sections. (An emerging convention, not a ranking signal.)
import { SITE_URL } from "@/lib/site";
import { BRAND } from "@/lib/seo";
import { blogSite } from "@/data/blogSite";
import { getPosts } from "@/lib/blog";
import { calculators } from "@/data/calculators";
import { CITIES_PATH, advisorSlugs } from "@/lib/sitemaps";
import { cities } from "@/data/cities";

export const revalidate = 600;

const u = (path) => `${SITE_URL}${path}`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export async function GET() {
  const posts = await getPosts();
  const cat = (slug) => blogSite.categories.find((c) => c.slug === slug)?.name || slug;
  const lines = [
    "# HomiqueGuide USA",
    "",
    "> HomiqueGuide USA is a free guide to the US real estate market: practical guides on buying, selling, renting and investing, free mortgage, property tax, ROI and affordability calculators, and guides to major US cities.",
    "",
    `Website: ${SITE_URL}/`,
    `Email: ${BRAND.email}`,
    "Other HomiqueGuide sites: https://homiqueguide.com/ (India), https://uk.homiqueguide.com/ (UK), https://us.homiqueguide.com/ (US)",
    "",
    "## Main sections",
    "",
    `- [Home](${u("/")})`,
    `- [Blog](${u("/blog")}): guides for buyers, sellers, renters and investors`,
    `- [Calculators](${u("/calculators")}): free property and mortgage calculators`,
    `- [City guides](${u(CITIES_PATH)})`,
    `- [Property advisor](${u("/advisor")}): step-by-step guidance by goal`,
    `- [News & insights](${u("/news-insights")})`,
    `- [About us](${u("/about-us")})`,
    `- [Contact us](${u("/contact-us")})`,
    "",
    "## Calculators",
    "",
    ...calculators.map((c) => `- [${c.name}](${u(`/calculators/${c.slug}`)})`),
    "",
    "## Guides",
    "",
    ...posts.map((p) => `- [${p.title}](${u(`/blog/${p.category}/${p.slug}`)}): ${cat(p.category)}`),
    "",
    "## Advisor topics",
    "",
    ...advisorSlugs().map((s) => `- [${cap(s)}](${u(`/advisor/${s}`)})`),
    "",
    "## City guides",
    "",
    ...cities.map((c) => `- [${c.name}](${u(`${CITIES_PATH}/${c.slug}`)})`),
    "",
    "## Editorial note",
    "",
    "Guides are written in plain language by the HomiqueGuide editorial team. Taxes, interest rates and regulations change, so readers should confirm current details with the official source before acting.",
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
