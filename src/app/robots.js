import { SITE_URL } from "@/lib/site";

// Public pages are open to all crawlers, including AI search crawlers.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/_next/data/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
