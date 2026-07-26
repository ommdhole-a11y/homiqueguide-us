import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, User } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import {
  getCategoryBySlug,
  getPostBySlug,
  getAllPostParams,
} from "@/data/blog";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return getAllPostParams();
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.category, params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }) {
  const category = getCategoryBySlug(params.category);
  const post = getPostBySlug(params.category, params.slug);

  if (!category || !post) notFound();

  return (
    <>
      <PageHero
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: category.name, href: `/blog/${category.slug}` },
          { label: post.title, href: `/blog/${category.slug}/${post.slug}` },
        ]}
      />
      <article className="container-main py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
            <span>{formatDate(post.date)}</span>
          </div>

          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-12 border-t border-slate-200 pt-8">
            <Link
              href={`/blog/${category.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to {category.name}
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
