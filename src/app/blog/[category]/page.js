import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import {
  blogCategories,
  getCategoryBySlug,
  getPostsByCategory,
} from "@/data/blog";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return blogCategories.map((cat) => ({ category: cat.slug }));
}

export function generateMetadata({ params }) {
  const category = getCategoryBySlug(params.category);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
  };
}

export default function BlogCategoryPage({ params }) {
  const category = getCategoryBySlug(params.category);
  if (!category) notFound();

  const posts = getPostsByCategory(params.category);

  return (
    <>
      <PageHero
        title={category.name}
        description={category.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: category.name, href: `/blog/${category.slug}` },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        {posts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.category}/${post.slug}`}
                className="card group"
              >
                <h2 className="text-lg font-semibold text-heading group-hover:text-primary">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-muted line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-muted">
                  <span>
                    {post.author} &middot; {formatDate(post.date)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-primary">
                    Read
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-12 text-center">
            <p className="text-body">
              No articles in this category yet. Check back soon!
            </p>
            <Link href="/blog" className="btn-primary mt-4">
              Browse All Categories
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
