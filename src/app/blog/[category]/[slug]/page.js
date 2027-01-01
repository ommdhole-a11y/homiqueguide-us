import { JsonLd, breadcrumbLd, articleLd, pageMeta } from "@/lib/seo";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, ChevronRight, Clock, UserRound } from "lucide-react";
import { ARTICLE_CLASS, BlogSidebar, PostCard, PostCover, categoryName, formatDate, readTime } from "@/components/blog/BlogParts";
import { blogSite } from "@/data/blogSite";
import { liveLinks } from "@/lib/blog";
import { getPost, getPosts } from "@/lib/blogCache";

// Made on each visit (the post itself is cached for a minute, see lib/blogCache.js). There is no
// generateStaticParams on purpose: with it, Next.js keeps answering 404 for a post
// that was opened before it was published.

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const post = await getPost(params.category, params.slug);
  if (!post) return {};
  return pageMeta(`/blog/${post.category}/${post.slug}`, { title: post.metaTitle || post.title, absoluteTitle: Boolean(post.metaTitle), description: post.metaDescription || post.excerpt, type: "article", ...(post.image ? { image: post.image } : {}), openGraph: { publishedTime: post.date, modifiedTime: post.updated || post.date, ...(post.author ? { authors: [post.author] } : {}) } });
}

export default async function BlogPostPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const post = await getPost(params.category, params.slug);
  if (!post) notFound();
  const all = await getPosts();
  const related = all.filter((p) => p.slug !== post.slug);
  const more = [...related.filter((p) => p.category === post.category), ...related.filter((p) => p.category !== post.category)].slice(0, 3);

  return (
    <div className="w-full overflow-x-clip bg-white">
      <JsonLd data={[articleLd({ ...post, updatedAt: post.updated }, { path: `/blog/${post.category}/${post.slug}`, section: categoryName(post.category) }), breadcrumbLd([["Blog", "/blog"], [categoryName(post.category), `/blog/${post.category}`], [post.title, `/blog/${post.category}/${post.slug}`]])]} />
      <header className="relative isolate overflow-hidden px-4 pb-24 pt-6 sm:px-6">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-light via-white to-secondary-light" />
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-muted">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight size={13} />
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <ChevronRight size={13} />
            <Link href={`/blog/${post.category}`} className="hover:text-primary">{categoryName(post.category)}</Link>
          </nav>
        </div>
      </header>

      <div className="relative z-10 -mt-20 px-4 pb-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0">
            <div className="aspect-[21/9] overflow-hidden rounded-3xl shadow-[0_24px_60px_-24px_rgba(30,27,75,0.35)]">
              <PostCover post={post} big />
            </div>
            <div className="mt-7">
              <Link href={`/blog/${post.category}`} className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-sm ring-1 ring-primary/10 hover:bg-primary hover:text-white">
                {categoryName(post.category)}
              </Link>
              <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-heading text-balance sm:text-3xl lg:text-[2.25rem]">{post.title}</h1>
              <p className="mt-4 text-base leading-7 text-body sm:text-lg">{post.excerpt}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-slate-100 pb-6 text-sm text-muted">
                {post.author && <span className="flex items-center gap-1.5"><UserRound className="h-4 w-4 text-primary" /> {post.author}</span>}
                <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-primary" /> {post.updated && post.updated !== post.date ? <>Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></> : <time dateTime={post.date}>{formatDate(post.date)}</time>}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-primary" /> {readTime(post)}</span>
              </div>
            </div>

            <div className={`mt-8 ${ARTICLE_CLASS}`} dangerouslySetInnerHTML={{ __html: liveLinks(post.content.trim(), all) }} />

            {post.sources?.length > 0 && (
              <section className="mt-10 border-t border-slate-100 pt-8">
                <h2 className="text-xl font-extrabold text-heading">Sources</h2>
                <p className="mt-2 text-sm text-muted">Checked on {formatDate(post.updated || post.date)}.</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-6 text-[15px] leading-7 text-body">
                  {post.sources.map(([label, href]) => (
                    <li key={href}><a href={href} rel="noopener" target="_blank" className="font-semibold text-primary underline">{label}</a></li>
                  ))}
                </ul>
              </section>
            )}

            <div className="mt-10 rounded-2xl border border-slate-100 bg-slate-50 p-5 text-sm leading-6 text-body">
              Practical guides on buying, renting and financing homes in the {blogSite.country}. Rules and rates change, so confirm important details with the official source or a qualified professional before you decide.
            </div>
          </article>

          <BlogSidebar current={post} posts={all} />
        </div>
      </div>

      <FaqWithGuide intro="Quick answers to the questions readers ask most about this topic." faqs={post.faqs || []} />

      {more.length > 0 && (
        <section className="bg-slate-50 px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Keep reading</span>
            <h2 className="mb-8 mt-2 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">More guides from our blog</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
