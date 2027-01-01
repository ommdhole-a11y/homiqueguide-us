import { withSeo, REGION_HOMES } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Calculator,
  BookOpen,
  TrendingUp,
} from "lucide-react";
import FeatureGrid from "@/components/ui/FeatureGrid";
import { siteConfig } from "@/data/site";
import { advisorPages } from "@/data/advisor";
import { cities } from "@/data/cities";
import { calculators } from "@/data/calculators";
import { getPosts } from "@/lib/blog";
import { readTime } from "@/components/blog/BlogParts";
import { formatCurrency, formatDate } from "@/lib/utils";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/", {
  absoluteTitle: true,
  title: "HomiqueGuide USA | Your Guide to US Real Estate",
  description: siteConfig.description,
  languages: REGION_HOMES,
});

const homeFeatures = [
  {
    title: "Step-by-Step Guides",
    description:
      "Step-by-step guidance for buying, selling, renting, and investing in US real estate markets.",
    href: "/advisor",
    icon: "Compass",
  },
  {
    title: "Top USA Cities",
    description:
      "Compare Census home values, rent and property tax in eight cities.",
    href: "/top-usa-cities",
    icon: "MapPin",
  },
  {
    title: "Financial Calculators",
    description:
      "Mortgage, property tax, ROI, and affordability calculators to plan your next move.",
    href: "/calculators",
    icon: "Calculator",
  },
  {
    title: "News & Insights",
    description:
      "Stay informed with the latest US housing market news and trends.",
    href: "/news-insights",
    icon: "Newspaper",
  },
];

export default async function HomePage() {
  const featuredCities = cities.slice(0, 4);
  const latestPosts = (await getPosts()).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-light via-white to-secondary-light">
        <div className="container-main py-16 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              HomiqueGuide United States
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-heading sm:text-5xl lg:text-6xl">
              Navigate US Real Estate with Confidence
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-body">
              Whether you&apos;re buying your first home, selling a property, finding
              a rental, or building an investment portfolio — we provide the tools,
              guides, and insights you need across America&apos;s top markets.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/advisor" className="btn-primary gap-2">
                Explore Advisor
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/calculators" className="btn-secondary gap-2">
                <Calculator className="h-4 w-4" />
                Try Calculators
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-main py-16 lg:py-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-semibold text-heading">
            Everything You Need
          </h2>
          <p className="mt-3 text-body">
            Comprehensive resources for every stage of your real estate journey.
          </p>
        </div>
        <FeatureGrid features={homeFeatures} columns={4} />
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="container-main">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-semibold text-heading">
                Real Estate Advisor
              </h2>
              <p className="mt-3 text-body">
                Clear guides for what you want to do next.
              </p>
            </div>
            <Link
              href="/advisor"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View all guides
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <FeatureGrid features={advisorPages.index.features} columns={4} />
        </div>
      </section>

      <section className="container-main py-16 lg:py-20">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-semibold text-heading">
              Top USA Cities
            </h2>
            <p className="mt-3 text-body">
              Explore housing markets in America&apos;s most popular metros.
            </p>
          </div>
          <Link
            href="/top-usa-cities"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View all cities
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCities.map((city) => (
            <Link key={city.slug} href={`/top-usa-cities/${city.slug}`} className="card group">
              <div className="mb-3 flex items-center gap-2 text-primary">
                <MapPin className="h-5 w-5" />
                <span className="text-sm font-medium">
                  {city.name}, {city.state}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-heading group-hover:text-primary">
                {city.tagline}
              </h3>
              <p className="mt-2 text-sm text-muted line-clamp-2">
                {city.description}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
                <span className="text-muted">Median Home</span>
                <span className="font-semibold text-heading">
                  {formatCurrency(city.medianHomePrice)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="container-main">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-semibold text-heading">
                Financial Calculators
              </h2>
              <p className="mt-3 text-body">
                Plan your budget with our free real estate calculators.
              </p>
            </div>
            <Link
              href="/calculators"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              All calculators
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {calculators.map((calc) => (
              <Link
                key={calc.slug}
                href={`/calculators/${calc.slug}`}
                className="card group text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary-light text-secondary transition-colors group-hover:bg-secondary group-hover:text-white">
                  <Calculator className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-heading group-hover:text-primary">
                  {calc.name}
                </h3>
                <p className="mt-2 text-sm text-muted">{calc.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-main py-16 lg:py-20">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-semibold text-heading">Latest from the Blog</h2>
            <p className="mt-3 text-body">
              Expert articles on buying, selling, and investing in US real estate.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Read all articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.category}/${post.slug}`}
              className="card group"
            >
              <div className="mb-3 flex items-center gap-2 text-sm text-muted">
                <BookOpen className="h-4 w-4" />
                <span>{readTime(post)}</span>
                <span>&middot;</span>
                <span>{formatDate(post.date)}</span>
              </div>
              <h3 className="text-lg font-semibold text-heading group-hover:text-primary">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-muted line-clamp-2">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-primary py-16 lg:py-20">
        <div className="container-main text-center">
          <TrendingUp className="mx-auto h-10 w-10 text-white/80" />
          <h2 className="mt-4 text-3xl font-semibold text-white">
            Ready to Start Your Journey?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-light/90">
            Get personalized guidance from our team of real estate experts. We&apos;re
            here to help you make informed decisions.
          </p>
          <Link
            href="/contact-us"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary-light"
          >
            Contact Us Today
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <FaqWithGuide faqs={pageFaqs.home} />
    </>
  );
}
