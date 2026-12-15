import { withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { newsArticles } from "@/data/news";
import { formatDate } from "@/lib/utils";

export const metadata = withSeo("/news-insights", {
  title: "News & Insights",
  description:
    "Latest US housing market news, trends, and expert analysis from HomiqueGuide USA.",
});

export default function NewsInsightsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["News & Insights", "/news-insights"]])} />
      <PageHero
        title="News & Insights"
        description="Stay informed with the latest US housing market news, policy updates, and expert analysis."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "News & Insights", href: "/news-insights" },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newsArticles.map((article) => (
            <article key={article.slug} className="card">
              <span className="inline-block rounded-full bg-secondary-light px-3 py-1 text-xs font-medium text-secondary">
                {article.category}
              </span>
              <h2 className="mt-4 text-lg font-semibold text-heading">
                {article.title}
              </h2>
              <p className="mt-2 text-sm text-muted line-clamp-3">
                {article.excerpt}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs text-muted">{formatDate(article.date)}</span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Read more
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
