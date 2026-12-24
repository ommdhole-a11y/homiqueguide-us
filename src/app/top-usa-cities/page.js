import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { withSeo, JsonLd, breadcrumbLd, itemListLd } from "@/lib/seo";
import { GuideHero } from "@/components/guide/Guide";
import { cities } from "@/data/cities";
import { UPDATED_LABEL } from "@/data/cityGuide";
import stats from "@/data/cityStats.json";
import { formatCurrency } from "@/lib/utils";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { indexFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/top-usa-cities", {
  title: "US Home Values, Rent and Property Tax by City",
  description: "Compare home values, rent, property tax and income in Austin, Dallas, Miami, Atlanta, Denver, Charlotte, Nashville and Phoenix with 2025 Census Bureau data.",
});

export default function TopUsaCitiesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Top USA Cities", "/top-usa-cities"]]), itemListLd(cities.map((c) => [`${c.name} housing guide`, `/top-usa-cities/${c.slug}`]))]} />
      <GuideHero
        crumbs={[["Top USA Cities", "/top-usa-cities"]]}
        eyebrow="City guides"
        title="Compare US cities"
        accent="with official figures"
        lead="Home values, rent, property tax and income for eight cities, all measured the same way by the U.S. Census Bureau."
        stats={[["Median US home value, 2025", formatCurrency(stats.US.value), "American Community Survey"], ["Median US rent", `${formatCurrency(stats.US.rent)}/mo`, "including utilities"], ["Median US property tax", `${formatCurrency(stats.US.tax)}/yr`, "owner-occupied homes"]]}
        ctas={[["Compare all cities", "#compare"], ["Work out a mortgage", "/calculators/mortgage"]]}
        updated={UPDATED_LABEL}
      />
      <section id="compare" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 lg:py-16">
        <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">Home values, rent and tax side by side</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl ring-1 ring-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-heading"><tr>{["City", "Median home value", "Metro price change", "Rent a month", "Property tax a year", "Value compared with income"].map((h) => <th key={h} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
            <tbody>
              {cities.map((c) => (
                <tr key={c.slug} className="border-t border-slate-100 text-body">
                  <th scope="row" className="px-4 py-3 font-semibold"><Link href={`/top-usa-cities/${c.slug}`} className="text-primary hover:underline">{c.name}</Link></th>
                  <td className="px-4 py-3">{formatCurrency(c.stats.value)}</td>
                  <td className="px-4 py-3">{c.stats.metroChange > 0 ? "+" : c.stats.metroChange < 0 ? "−" : ""}{Math.abs(c.stats.metroChange).toFixed(1)}%</td>
                  <td className="px-4 py-3">{formatCurrency(c.stats.rent)}</td>
                  <td className="px-4 py-3">{formatCurrency(c.stats.tax)}</td>
                  <td className="px-4 py-3">{(c.stats.value / c.stats.income).toFixed(1)} times</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted">Values, rent, tax and household income: Census Bureau, 2025 American Community Survey, city limits. Price change: FHFA House Price Index for the metro area, third quarter 2025 to third quarter 2026.</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cities.map((c) => (
            <Link key={c.slug} href={`/top-usa-cities/${c.slug}`} className="group rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:ring-primary/40">
              <MapPin className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-lg font-bold text-heading group-hover:text-primary">{c.name}</h3>
              <p className="mt-1 text-sm leading-6 text-body">{c.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Open guide <ArrowRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </section>
      <FaqWithGuide faqs={indexFaqs.cities()} />
    </>
  );
}
