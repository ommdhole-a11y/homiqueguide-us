// Blog reads for the article page, which is made on each visit.
//
// A plain cached fetch is not safe there: when its copy is a minute old and the
// API is down, Next.js fails the refresh in the background and the page never
// finishes loading. unstable_cache keeps serving the last good copy instead.
//
// The cached reads must fail when the API fails. If they returned the spare copy
// from the code, it would be saved over the last good copy and shown as the live
// post. The spare is used only when there is no good copy yet, and is not cached.
// Server only: lib/blog.js is also bundled for the browser, so this is separate.
import { unstable_cache } from "next/cache";
import * as blog from "@/lib/blog";

const cachedPost = unstable_cache(blog.readPost, ["blog-post-v2"], { revalidate: 60 });
const cachedPosts = unstable_cache(blog.readPosts, ["blog-posts-v2"], { revalidate: 60 });

export async function getPost(category, slug) {
  try {
    return await cachedPost(category, slug);
  } catch (e) {
    return blog.sparePost(category, slug, e);
  }
}

export async function getPosts() {
  try {
    return await cachedPosts();
  } catch {
    return blog.sparePosts();
  }
}
