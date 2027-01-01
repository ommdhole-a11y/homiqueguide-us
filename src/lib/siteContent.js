// What the team typed in the admin panel for this site: contact details
// (Settings), questions (FAQs) and the city page template (SEO Pages). Each
// reader falls back to the text in the code when the API is down or empty.
import { createSiteApi } from "@/lib/api";
import { BRAND } from "@/lib/seo";
import { blogSite } from "@/data/blogSite";

const api = createSiteApi(blogSite.country);
const read = (load, empty) => load().then((r) => r?.data || empty, () => empty);

export async function getContact() {
  const s = await read(api.getSettings, {});
  const phone = String(s.phone || "").trim();
  return {
    email: String(s.email || "").trim() || BRAND.email,
    phone,
    tel: phone.replace(/(?!^\+)[^\d]/g, ""),
    address: String(s.address || "").trim(),
  };
}

// The page's own questions first, then the ones from the admin panel.
export async function withAdminFaqs(own) {
  const extra = await read(api.getFaqs, []);
  const used = new Set(own.map((f) => f.q.toLowerCase()));
  return [...own, ...extra.filter((f) => f.question && f.answer && !used.has(f.question.toLowerCase())).map((f) => ({ q: f.question, a: f.answer }))];
}

// The "City Landing" template filled in for one city: { title, description,
// lead }, each empty when there is nothing to use. A text with a variable we
// have no value for is skipped, so no raw {{...}} ever reaches a page. The site
// adds its own name to titles, so one typed in the template is dropped.
export async function citySeo(cityName) {
  const rows = await read(api.getSeoPages, []);
  const t = rows.find((r) => r.pageType === "City Landing");
  const values = { city: cityName, region: blogSite.country, year: String(new Date().getFullYear()) };
  const fill = (text) => {
    const out = String(text || "").replace(/\{\{\s*(\w+)\s*\}\}/g, (all, key) => values[key] || all).trim();
    return out.includes("{{") ? "" : out;
  };
  return { title: fill(t?.metaTitleTemplate).replace(/\s*\|\s*Homique[^|]*$/i, ""), description: fill(t?.metaDescriptionTemplate), lead: fill(t?.contentBodyTemplate) };
}
