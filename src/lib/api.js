const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

// Reads give up after 8 seconds, so a page never hangs on a slow API.
const READ_MS = 8000;

async function request(path, options = {}) {
  const { next, cache, ...rest } = options;
  const init = {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  };

  if (typeof window === "undefined") {
    if (next) init.next = next;
    if (cache) init.cache = cache;
  }

  const res = await fetch(`${API_BASE}${path}`, init);

  let payload = null;
  try {
    payload = await res.json();
  } catch {
    payload = null;
  }

  if (!res.ok) {
    throw Object.assign(new Error(payload?.error || `API error (${res.status})`), { status: res.status });
  }

  return payload;
}

export function createSiteApi(region) {
  return {
    getPosts: () =>
      request(`/public/${region}/posts`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(READ_MS) }),
    getPost: (category, slug) =>
      request(`/public/${region}/posts/${category}/${slug}`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(READ_MS) }),
    getFaqs: () =>
      request(`/public/${region}/faqs`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(READ_MS) }),
    getSettings: () =>
      request(`/public/${region}/settings`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(READ_MS) }),
    getSeoPages: () =>
      request(`/public/${region}/seo-pages`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(READ_MS) }),
    submitLead: (data) =>
      request(`/public/${region}/leads`, {
        method: "POST",
        body: JSON.stringify(data),
        cache: "no-store",
      }),
  };
}

export { API_BASE };
