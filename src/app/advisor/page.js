import { withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import FeatureGrid from "@/components/ui/FeatureGrid";
import { advisorPages } from "@/data/advisor";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/advisor", {
  title: "Real Estate Advisor",
  description: advisorPages.index.description,
});

export default function AdvisorPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Advisor", "/advisor"]])} />
      <PageHero
        title={advisorPages.index.title}
        description={advisorPages.index.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advisor", href: "/advisor" },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        <FeatureGrid features={advisorPages.index.features} columns={2} />
      </section>
      <FaqWithGuide faqs={pageFaqs.advisor} />
    </>
  );
}
