import { notFound } from "next/navigation";
import { JsonLd, breadcrumbLd, guideLd, pageMeta } from "@/lib/seo";
import { GuideBody, GuideHero } from "@/components/guide/Guide";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { cities, getCityBySlug } from "@/data/cities";
import { cityFaqs, citySections, citySources, cityStatsCards, UPDATED, UPDATED_LABEL } from "@/data/cityGuide";

export const dynamicParams = false;
export const generateStaticParams = () => cities.map(({ slug }) => ({ slug }));

const titleOf = (city) => `${city.name}, ${city.abbr} Home Prices, Rent and Property Tax (2026)`;

export function generateMetadata({ params }) {
  const city = getCityBySlug(params.slug);
  return pageMeta(`/top-usa-cities/${city.slug}`, { title: titleOf(city), description: city.description });
}

export default function CityDetailPage({ params }) {
  const city = getCityBySlug(params.slug);
  if (!city) notFound();
  const path = `/top-usa-cities/${city.slug}`;
  const sources = citySources(city);
  const i = cities.indexOf(city);
  const others = [1, 2, 3].map((n) => cities[(i + n) % cities.length]);

  return (
    <>
      <JsonLd data={[breadcrumbLd([["Top USA Cities", "/top-usa-cities"], [city.name, path]]), guideLd({ path, title: titleOf(city), description: city.description, updated: UPDATED, place: `${city.name}, ${city.state}`, sources })]} />
      <GuideHero
        crumbs={[["Top USA Cities", "/top-usa-cities"], [city.name, path]]}
        eyebrow={city.state}
        title={city.name}
        accent="housing guide"
        lead={`${city.summary} See what homes are worth, what renters pay and what property tax costs.`}
        stats={cityStatsCards(city)}
        statsNote="Source: U.S. Census Bureau, 2025 American Community Survey."
        ctas={[["See home values", "#prices"], ["Work out a mortgage", "/calculators/mortgage"]]}
        updated={UPDATED_LABEL}
      />
      <GuideBody
        sections={citySections(city)}
        sources={sources}
        related={[
          ...others.map((c) => [`${c.name} housing guide`, c.summary, `/top-usa-cities/${c.slug}`]),
          ["Property tax deductions", "What homeowners can deduct on a federal return.", "/blog/property-laws-taxes/property-tax-deductions-guide"],
        ]}
      />
      <FaqWithGuide faqs={cityFaqs(city)} />
    </>
  );
}
