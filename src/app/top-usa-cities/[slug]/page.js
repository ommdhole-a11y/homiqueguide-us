import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Users, Home, DollarSign, TrendingUp, ArrowLeft } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { cities, getCityBySlug, getAllCitySlugs } from "@/data/cities";
import { formatCurrency } from "@/lib/utils";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { cityFaqs } from "@/data/pageFaqs";

export function generateStaticParams() {
  return getAllCitySlugs();
}

export function generateMetadata({ params }) {
  const city = getCityBySlug(params.slug);
  if (!city) return {};
  return pageMeta(`/top-usa-cities/${city.slug}`, {
    title: `${city.name}, ${city.state} Real Estate Guide`,
    description: city.description,
  });
}

export default function CityDetailPage({ params }) {
  const city = getCityBySlug(params.slug);
  if (!city) notFound();

  const otherCities = cities.filter((c) => c.slug !== city.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={breadcrumbLd([["Top USA Cities", "/top-usa-cities"], [city.name, `/top-usa-cities/${city.slug}`]])} />
      <PageHero
        title={`${city.name}, ${city.state}`}
        description={city.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Top USA Cities", href: "/top-usa-cities" },
          {
            label: `${city.name}, ${city.state}`,
            href: `/top-usa-cities/${city.slug}`,
          },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-2xl font-semibold text-heading">
                {city.tagline}
              </h2>
              <p className="mt-4 leading-relaxed text-body">{city.description}</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-heading">Key Highlights</h3>
              <ul className="mt-4 space-y-3">
                {city.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-body"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-heading">
                Popular Neighborhoods
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {city.neighborhoods.map((n) => (
                  <span
                    key={n}
                    className="rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-heading">Market Trend</h3>
              <p className="mt-3 text-body">{city.marketTrend}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card space-y-4">
              <h3 className="font-semibold text-heading">Market Snapshot</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted">
                    <Users className="h-4 w-4" />
                    Population
                  </span>
                  <span className="font-medium text-heading">{city.population}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted">
                    <Home className="h-4 w-4" />
                    Median Home Price
                  </span>
                  <span className="font-medium text-heading">
                    {formatCurrency(city.medianHomePrice)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted">
                    <DollarSign className="h-4 w-4" />
                    Median Rent
                  </span>
                  <span className="font-medium text-heading">
                    {formatCurrency(city.medianRent)}/mo
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted">
                    <TrendingUp className="h-4 w-4" />
                    Avg Property Tax
                  </span>
                  <span className="font-medium text-heading">
                    {city.avgPropertyTax}%
                  </span>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="font-semibold text-heading">Explore More Cities</h3>
              <ul className="mt-4 space-y-3">
                {otherCities.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/top-usa-cities/${c.slug}`}
                      className="flex items-center gap-2 text-sm text-body hover:text-primary"
                    >
                      <MapPin className="h-4 w-4" />
                      {c.name}, {c.state}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <Link
            href="/top-usa-cities"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Cities
          </Link>
        </div>
      </section>
      <FaqWithGuide faqs={cityFaqs(city)} />
    </>
  );
}
