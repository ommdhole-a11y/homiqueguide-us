// Blog reads for the article page, which is made on each visit.
//
// A plain cached fetch is not safe there: when its copy is a minute old and the
// API is down, Next.js fails the refresh in the background and the page never
// finishes loading. unstable_cache keeps serving the last good copy instead.
// Server only: lib/blog.js is also bundled for the browser, so this is separate.
import { unstable_cache } from "next/cache";
import * as blog from "@/lib/blog";

export const getPost = unstable_cache(blog.getPost, ["blog-post"], { revalidate: 60 });
export const getPosts = unstable_cache(blog.getPosts, ["blog-posts"], { revalidate: 60 });
