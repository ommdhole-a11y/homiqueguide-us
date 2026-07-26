import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { blogCategories, blogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Blog",
  description:
    "Expert articles on home buying, selling, renting, investing, and US real estate markets.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Real Estate Blog"
        description="Expert guides, market analysis, and practical tips for every stage of your US real estate journey."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
        ]}
      />

      <section className="container-main py-12 lg:py-16">
        <h2 className="mb-6 text-2xl font-semibold text-heading">Categories</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {blogCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/blog/${cat.slug}`}
              className="card group"
            >
              <h3 className="font-semibold text-heading group-hover:text-primary">
                {cat.name}
              </h3>
              <p className="mt-2 text-sm text-muted line-clamp-2">
                {cat.description}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Browse articles
                <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-12 lg:py-16">
        <div className="container-main">
          <h2 className="mb-6 text-2xl font-semibold text-heading">
            Latest Articles
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => {
              const category = blogCategories.find((c) => c.slug === post.category);
              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.category}/${post.slug}`}
                  className="card group bg-white"
                >
                  <span className="text-xs font-medium text-primary">
                    {category?.name}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-heading group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted">
                    <span>{post.author}</span>
                    <span>&middot;</span>
                    <span>{formatDate(post.date)}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
