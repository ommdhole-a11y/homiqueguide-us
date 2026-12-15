// Sitemap index: lists one sitemap per section (see lib/sitemaps.js).
import { indexResponse } from "@/lib/sitemaps";

export const dynamic = "force-static";
export const GET = () => indexResponse();
