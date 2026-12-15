import { withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { cities } from "@/data/cities";
import { formatCurrency } from "@/lib/utils";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { indexFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/top-usa-cities", {
  title: "Top USA Cities",
  description:
    "Explore housing data, neighborhoods, and market trends in America's top real estate markets.",
});

export default function TopUSACitiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Top USA Cities", "/top-usa-cities"]])} />
      <PageHero
        title="Top USA Cities"
        description="Explore housing markets, neighborhoods, and living costs in America's most popular metros for homebuyers and investors."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Top USA Cities", href: "/top-usa-cities" },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <Link
              key={city.slug}
              href={`/top-usa-cities/${city.slug}`}
              className="card group"
            >
              <div className="mb-3 flex items-center gap-2 text-primary">
                <MapPin className="h-5 w-5" />
                <span className="text-sm font-medium">
                  {city.name}, {city.state}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-heading group-hover:text-primary">
                {city.tagline}
              </h2>
              <p className="mt-2 text-sm text-muted line-clamp-2">
                {city.description}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-sm">
                <div>
                  <span className="text-muted">Median Home</span>
                  <p className="font-semibold text-heading">
                    {formatCurrency(city.medianHomePrice)}
                  </p>
                </div>
                <div>
                  <span className="text-muted">Median Rent</span>
                  <p className="font-semibold text-heading">
                    {formatCurrency(city.medianRent)}/mo
                  </p>
                </div>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                View city guide
                <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <FaqWithGuide faqs={indexFaqs.cities()} />
    </>
  );
}
