import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import { getAdvisorPage } from "@/data/advisor";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { advisorFaqs } from "@/data/pageFaqs";

const validSlugs = ["buying", "selling", "renting", "investing"];

export function generateStaticParams() {
  return validSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const page = getAdvisorPage(params.slug);
  if (!page) return {};
  return pageMeta(`/advisor/${params.slug}`, {
    title: page.title,
    description: page.description,
  });
}

export default function AdvisorDetailPage({ params }) {
  const page = getAdvisorPage(params.slug);
  if (!page) notFound();

  const label = params.slug.charAt(0).toUpperCase() + params.slug.slice(1);

  return (
    <>
      <JsonLd data={breadcrumbLd([["Advisor", "/advisor"], [page.title, `/advisor/${params.slug}`]])} />
      <PageHero
        title={page.title}
        description={page.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advisor", href: "/advisor" },
          { label: label, href: `/advisor/${params.slug}` },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        <div className="mx-auto max-w-3xl space-y-10">
          {page.sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-2xl font-semibold text-heading">
                {section.title}
              </h2>
              <p className="mt-3 leading-relaxed text-body">{section.content}</p>
            </div>
          ))}
        </div>
      </section>
      <FaqWithGuide faqs={advisorFaqs(page)} />
    </>
  );
}
