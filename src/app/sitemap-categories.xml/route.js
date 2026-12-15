import { sectionResponse } from "@/lib/sitemaps";

export const dynamic = "force-static";
export const GET = () => sectionResponse("categories");
