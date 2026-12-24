import Link from "next/link";
import { ArrowRight, Home, KeyRound, Tag, TrendingUp } from "lucide-react";
import { withSeo, JsonLd, breadcrumbLd, itemListLd } from "@/lib/seo";
import { GuideHero } from "@/components/guide/Guide";
import { ADVISOR_UPDATED_LABEL, advisorPages } from "@/data/advisor";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/advisor", {
  title: "US Real Estate Advice: Buy, Sell, Rent or Invest",
  description: "Free step-by-step guides to buying, selling, renting and investing in US real estate, with current rates, loan limits and rules checked against official sources.",
});

const ICONS = { buying: Home, selling: Tag, renting: KeyRound, investing: TrendingUp };
const PAGES = Object.keys(ICONS).map((slug) => ({ slug, ...advisorPages[slug] }));

export default function AdvisorPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Advisor", "/advisor"]]), itemListLd(PAGES.map((p) => [p.title, `/advisor/${p.slug}`]))]} />
      <GuideHero
        crumbs={[["Advisor", "/advisor"]]}
        eyebrow="Free guides"
        title="Real estate advice"
        accent="for your next move"
        lead="Pick what you want to do. Each guide gives the steps, the costs and the current rules, with links to the official source."
        ctas={[["Choose a guide", "#guides"], ["Open calculators", "/calculators"]]}
        updated={ADVISOR_UPDATED_LABEL}
      />
      <section id="guides" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 lg:py-16">
        <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">What do you want to do?</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {PAGES.map((p) => {
            const Icon = ICONS[p.slug];
            return (
              <Link key={p.slug} href={`/advisor/${p.slug}`} className="group flex flex-col rounded-3xl bg-white p-7 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:ring-primary/40">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-xl font-bold text-heading group-hover:text-primary">{p.title}</h3>
                <p className="mt-2 flex-1 leading-7 text-body">{p.lead}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">Read the guide <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            );
          })}
        </div>
      </section>
      <FaqWithGuide faqs={pageFaqs.advisor} />
    </>
  );
}
