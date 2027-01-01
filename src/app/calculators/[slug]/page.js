import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import CalculatorWidget from "@/components/calculators/CalculatorWidget";
import {
  getCalculatorBySlug,
  getAllCalculatorSlugs,
} from "@/data/calculators";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { calculatorFaqs } from "@/data/pageFaqs";

export function generateStaticParams() {
  return getAllCalculatorSlugs();
}

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) return {};
  return pageMeta(`/calculators/${calc.slug}`, {
    title: calc.name,
    description: calc.description,
  });
}

export default async function CalculatorDetailPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) notFound();

  return (
    <>
      <JsonLd data={breadcrumbLd([["Calculators", "/calculators"], [calc.name, `/calculators/${calc.slug}`]])} />
      <PageHero
        title={calc.name}
        description={calc.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Calculators", href: "/calculators" },
          { label: calc.name, href: `/calculators/${calc.slug}` },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <CalculatorWidget slug={params.slug} />
        </div>
      </section>
      <FaqWithGuide faqs={calculatorFaqs(calc)} />
    </>
  );
}
