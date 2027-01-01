import { JsonLd, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BlogResources, BlogSearchHero, PostCard } from "@/components/blog/BlogParts";
import { blogSite } from "@/data/blogSite";
import { getPosts } from "@/lib/blog";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { blogCategoryFaqs } from "@/data/pageFaqs";

const findCategory = (slug) => blogSite.categories.find((c) => c.slug === slug);

export const revalidate = 60;

export function generateStaticParams() {
  return blogSite.categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const category = findCategory(params.category);
  if (!category) return {};
  return pageMeta(`/blog/${category.slug}`, {
    title: `${category.name} Guides`,
    description: `Practical ${category.name.toLowerCase()} guides for the ${blogSite.country} property market from the HomiqueGuide blog.`,
  });
}

export default async function BlogCategoryPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const category = findCategory(params.category);
  if (!category) notFound();
  const all = await getPosts();
  const posts = all.filter((p) => p.category === category.slug);

  return (
    <div className="w-full overflow-x-clip bg-white">
      <JsonLd data={[breadcrumbLd([["Blog", "/blog"], [category.name, `/blog/${category.slug}`]]), itemListLd(posts.map((p) => [p.title, `/blog/${p.category}/${p.slug}`]))]} />
      <BlogSearchHero
        crumbs={[["Blog", "/blog"], [category.name]]}
        title={`${category.name} Guides`}
        subtitle={`Clear, practical articles about ${category.name.toLowerCase()} in the ${blogSite.country} property market.`}
        active={category.slug}
        posts={all}
      />

      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          {posts.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => <PostCard key={post.slug} post={post} as="h2" />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
              <p className="font-semibold text-heading">No articles in this topic yet.</p>
              <Link href="/blog" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">Read all guides <ArrowRight className="h-4 w-4" /></Link>
            </div>
          )}
        </div>
      </section>

      <BlogResources />
      <FaqWithGuide faqs={blogCategoryFaqs(category, posts.length)} />
    </div>
  );
}
