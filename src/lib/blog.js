// Blog posts for this site: the guides kept in the code (src/data/blogPosts*.js)
// plus posts published in the admin panel, read from the API. A guide in the
// code wins when both use the same slug. If the API is down, lists show only
// the guides in the code.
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

// Every post, newest first.
export async function getPosts() {
  let extra = [];
  try {
    extra = (await api.getPosts()).data || [];
  } catch {
    return blogSite.posts;
  }
  const used = new Set(blogSite.posts.map((p) => p.slug));
  const added = extra.filter((p) => known(p.category) && SLUG.test(p.slug) && !used.has(p.slug)).map(fromApi);
  return [...blogSite.posts, ...added].sort((a, b) => String(b.date).localeCompare(String(a.date)));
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
export async function getPost(category, slug) {
  const own = blogSite.posts.find((p) => p.slug === slug);
  if (own) return own.category === category ? own : null;
  if (!known(category) || !SLUG.test(slug)) return null;
  try {
    const { data } = await api.getPost(category, slug);
    return data ? fromApi(data) : null;
  } catch (e) {
    if (e.status === 404) return null;
    throw e;
  }
}
