import { withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import Link from "next/link";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { calculators } from "@/data/calculators";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { indexFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/calculators", {
  title: "Calculators",
  description:
    "Free real estate calculators for mortgage payments, property taxes, ROI analysis, and home affordability.",
});

export default function CalculatorsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Calculators", "/calculators"]])} />
      <PageHero
        title="Real Estate Calculators"
        description="Plan your budget and investment strategy with our free financial calculators."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Calculators", href: "/calculators" },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {calculators.map((calc) => {
            const Icon = Icons[calc.icon] || Icons.Calculator;
            return (
              <Link
                key={calc.slug}
                href={`/calculators/${calc.slug}`}
                className="card group flex items-start gap-5"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-heading group-hover:text-primary">
                    {calc.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted">{calc.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Open calculator
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <FaqWithGuide faqs={indexFaqs.calculators()} />
    </>
  );
}
