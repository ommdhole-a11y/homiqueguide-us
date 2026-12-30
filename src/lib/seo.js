// One place for SEO: page metadata (canonical, Open Graph, Twitter) and
// JSON-LD builders. Pages call these instead of writing their own, so every
// page gets the same, consistent output. Mirrors homiqueguide-in/src/lib/seo.js.
import { SITE_URL } from "@/lib/site";
import { SOCIAL } from "@/data/social";

// HomiqueGuide is one organisation; India (homiqueguide.com) is its main site,
// so the UK and US sites point to the same Organization node.
export const MAIN_SITE = "https://homiqueguide.com";
export const BRAND = {
  name: "HomiqueGuide",
  url: `${MAIN_SITE}/`,
  logo: `${MAIN_SITE}/logo.svg`,
  email: "contact@homiqueguide.com",
};

export const SITE_TITLE = "HomiqueGuide USA";
export const LOCALE = "en_US";
export const LANG = "en-US";
export const DEFAULT_DESCRIPTION =
  "Your trusted guide to buying, selling, renting and investing in US real estate, with free mortgage, property tax and affordability calculators and city guides.";

// The same brand in three markets. Used on the home pages as hreflang alternates.
export const REGION_HOMES = {
  "en-IN": `${MAIN_SITE}/`,
  "en-GB": "https://uk.homiqueguide.com/",
  "en-US": "https://us.homiqueguide.com/",
  "x-default": `${MAIN_SITE}/`,
};

export const absUrl = (path = "/") => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`);

// Metadata for a page: canonical URL plus matching Open Graph and Twitter tags.
// `title` is the short title; the layout template adds "| HomiqueGuide USA".
export function pageMeta(path, { title, description = DEFAULT_DESCRIPTION, image, type = "website", noindex = false, absoluteTitle = false, languages, ...rest } = {}) {
  const full = absoluteTitle || !title ? title || SITE_TITLE : `${title} | ${SITE_TITLE}`;
  const images = image ? [{ url: absUrl(image) }] : undefined;
  return {
    ...(title ? { title: absoluteTitle ? { absolute: title } : title } : {}),
    description,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    openGraph: { title: full, description, url: path, siteName: SITE_TITLE, locale: LOCALE, type, ...(images ? { images } : {}), ...(rest.openGraph || {}) },
    twitter: { card: image ? "summary_large_image" : "summary", title: full, description, ...(images ? { images: images.map((i) => i.url) } : {}) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    ...Object.fromEntries(Object.entries(rest).filter(([k]) => k !== "openGraph")),
  };
}

// Wraps an existing `{ title, description }` metadata object.
export const withSeo = (path, meta) => pageMeta(path, meta);

// ---- JSON-LD ----

export function organizationLd() {
  return {
    "@type": "Organization",
    "@id": `${MAIN_SITE}/#organization`,
    name: BRAND.name,
    url: BRAND.url,
    logo: { "@type": "ImageObject", url: BRAND.logo },
    sameAs: SOCIAL.map(([, href]) => href),
    email: BRAND.email,
    contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: BRAND.email, areaServed: "US", availableLanguage: ["en"] }],
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_TITLE,
    url: `${SITE_URL}/`,
    inLanguage: LANG,
    publisher: { "@id": `${MAIN_SITE}/#organization` },
  };
}

// items: [[name, path], ...] in order, starting after Home.
export function breadcrumbLd(items) {
  const all = [["Home", "/"], ...items];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absUrl(path) })),
  };
}

// Built from the same list the page shows, so schema and page always match.
export function faqLd(faqs) {
  const list = (faqs || []).filter((f) => f && f.q && f.a);
  if (!list.length) return null;
  const text = (v) => (typeof v === "string" ? v : "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return {
    "@type": "FAQPage",
    mainEntity: list
      .map((f) => ({ "@type": "Question", name: text(f.q), acceptedAnswer: { "@type": "Answer", text: text(f.a) } }))
      .filter((q) => q.name && q.acceptedAnswer.text),
  };
}

export function itemListLd(items) {
  return {
    "@type": "ItemList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, url: absUrl(path) })),
  };
}

export function articleLd(post, { path, section }) {
  const url = absUrl(path);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    ...(post.image || post.coverUrl ? { image: [absUrl(post.image || post.coverUrl)] } : {}),
    datePublished: post.date,
    dateModified: String(post.updatedAt || post.date).slice(0, 10),
    author: { "@type": "Organization", name: post.author || BRAND.name, url: BRAND.url },
    publisher: { "@id": `${MAIN_SITE}/#organization` },
    mainEntityOfPage: url,
    articleSection: section,
    inLanguage: LANG,
  };
}

// City and advisor guides: when they were checked, and the official sources used.
export function guideLd({ path, title, description, updated, place, sources = [] }) {
  return {
    "@type": "Article",
    "@id": `${absUrl(path)}#guide`,
    headline: title,
    description,
    dateModified: updated,
    mainEntityOfPage: absUrl(path),
    author: { "@id": `${MAIN_SITE}/#organization` },
    publisher: { "@id": `${MAIN_SITE}/#organization` },
    inLanguage: LANG,
    ...(place ? { about: { "@type": "City", name: place } } : {}),
    ...(sources.length ? { citation: sources.map(([name, url]) => ({ "@type": "CreativeWork", name, url })) } : {}),
  };
}

// <JsonLd data={...} /> renders one script tag with a @graph of all objects.
export function JsonLd({ data }) {
  const graph = (Array.isArray(data) ? data : [data]).filter(Boolean);
  if (!graph.length) return null;
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
