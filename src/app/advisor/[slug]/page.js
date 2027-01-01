import { notFound } from "next/navigation";
import { JsonLd, breadcrumbLd, guideLd, pageMeta } from "@/lib/seo";
import { GuideBody, GuideHero } from "@/components/guide/Guide";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { ADVISOR_UPDATED, ADVISOR_UPDATED_LABEL, advisorPages } from "@/data/advisor";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(advisorPages).filter((k) => k !== "index").map((slug) => ({ slug }));

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const page = advisorPages[params.slug];
  return pageMeta(`/advisor/${params.slug}`, { title: page.metaTitle, description: page.description });
}

export default async function AdvisorDetailPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const page = advisorPages[params.slug];
  if (!page || params.slug === "index") notFound();
  const path = `/advisor/${params.slug}`;
  const others = Object.entries(advisorPages).filter(([slug]) => slug !== "index" && slug !== params.slug).map(([slug, p]) => [p.title, p.lead, `/advisor/${slug}`]);

  return (
    <>
      <JsonLd data={[breadcrumbLd([["Advisor", "/advisor"], [page.title, path]]), guideLd({ path, title: page.metaTitle, description: page.description, updated: ADVISOR_UPDATED, sources: page.sources })]} />
      <GuideHero
        crumbs={[["Advisor", "/advisor"], [page.title, path]]}
        eyebrow={page.title}
        title={page.h1[0]}
        accent={page.h1[1]}
        lead={page.lead}
        stats={page.stats}
        ctas={[["Start reading", `#${page.sections[0].id}`], ["Open calculators", "/calculators"]]}
        updated={ADVISOR_UPDATED_LABEL}
      />
      <GuideBody sections={page.sections} sources={page.sources} related={[...page.related, ...others.slice(0, 2)]} />
      <FaqWithGuide faqs={page.faqs} />
    </>
  );
}
