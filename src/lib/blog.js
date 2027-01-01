// Blog posts for this site come from the admin panel, read from the API. The
// guides in the code (src/data/blogPosts*.js) are only a spare copy, shown while
// the API is down; edit posts in the admin panel, not there.
import { API_BASE, createSiteApi } from "@/lib/api";
import { blogSite } from "@/data/blogSite";

const api = createSiteApi(blogSite.country);
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, "");
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const known = (category) => blogSite.categories.some((c) => c.slug === category);

// Same shape as the posts in the code.
function fromApi(p) {
  const date = String(p.date || "").slice(0, 10);
  const updated = String(p.updatedAt || "").slice(0, 10);
  return {
    slug: p.slug,
    category: p.category,
    title: p.title,
    excerpt: p.excerpt || "",
    content: p.content || "",
    metaTitle: p.metaTitle || "",
    metaDescription: p.metaDescription || "",
    author: p.author || "HomiqueGuide Editorial Team",
    date,
    updated: updated > date ? updated : date,
    faqs: p.faqs || [],
    // The list has no text, so the reading time comes from the word count.
    ...(p.words ? { readTime: `${Math.max(1, Math.round(p.words / 200))} min read` } : {}),
    ...(p.coverUrl ? { image: p.coverUrl.startsWith("/uploads/") ? `${API_ORIGIN}${p.coverUrl}` : p.coverUrl, imageAlt: p.coverAlt || p.title } : {}),
  };
}

// Every post, newest first. Fails when the API fails.
export async function readPosts() {
  const extra = (await api.getPosts()).data || [];
  return extra.filter((p) => known(p.category) && SLUG.test(p.slug)).map(fromApi).sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

export const sparePosts = () => blogSite.posts;
export async function getPosts() {
  try {
    return await readPosts();
  } catch {
    return sparePosts();
  }
}

// Guides link to each other, but a guide can still be a draft (or be taken down).
// Links to blog posts that are not live become plain text.
export function liveLinks(html, posts) {
  const live = new Set(posts.map((p) => `/blog/${p.category}/${p.slug}`));
  return html.replace(/<a\s[^>]*href="(\/blog\/[^"/]+\/[^"/]+)"[^>]*>([\s\S]*?)<\/a>/g, (all, href, words) => (live.has(href) ? all : words));
}

// One post with its full text, or null when there is no such post. An API
// failure throws instead, so a page that is already built stays up and is not
// replaced by a "not found" page.
export async function readPost(category, slug) {
  if (!known(category) || !SLUG.test(slug)) return null;
  try {
    const { data } = await api.getPost(category, slug);
    return data ? fromApi(data) : null;
  } catch (e) {
    if (e.status === 404) return null;
    throw e;
  }
}

// The copy in the code, or the API error when there is none.
export function sparePost(category, slug, error) {
  const spare = blogSite.posts.find((p) => p.slug === slug && p.category === category);
  if (spare) return spare;
  throw error;
}
