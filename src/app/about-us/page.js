import { absUrl, withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import { siteConfig } from "@/data/site";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/about-us", {
  title: "About Us",
  description: `Learn about ${siteConfig.name} and our mission to help Americans navigate real estate.`,
});

const values = [
  {
    title: "Trust & Transparency",
    description:
      "We do not sell homes or take commission. The guides are information to help you decide.",
  },
  {
    title: "Official Sources",
    description:
      "Home values, rents, taxes, loan limits and rules come from the Census Bureau, FHFA, the IRS and state law. City and advisor guides link to each source.",
  },
  {
    title: "Accessibility",
    description:
      "Complex real estate topics explained in clear, actionable language for everyone.",
  },
  {
    title: "Community Focus",
    description:
      "We help Americans find not just houses, but communities where they can thrive.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <JsonLd data={[{ "@type": "AboutPage", name: "About HomiqueGuide", url: absUrl("/about-us"), about: { "@id": "https://homiqueguide.com/#organization" } }, breadcrumbLd([["About Us", "/about-us"]])]} />
      <PageHero
        title="About HomiqueGuide USA"
        description="We're on a mission to make US real estate accessible, understandable, and empowering for everyone."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about-us" },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-semibold text-heading">Our Story</h2>
          <p className="mt-4 leading-relaxed text-body">
            HomiqueGuide was founded with a simple belief: everyone deserves access to
            clear, reliable real estate information. Whether you&apos;re a first-time
            homebuyer in Austin, a seller in Miami, or an investor exploring Nashville,
            we provide the tools and guidance you need to make confident decisions.
          </p>
          <p className="mt-4 leading-relaxed text-body">
            Our platform covers the full spectrum of US real estate — from detailed city
            guides and financial calculators to step-by-step advisor guides and market
            insights. We serve homebuyers, sellers, renters, and investors across all
            50 states.
          </p>

          <h2 className="mt-12 text-2xl font-semibold text-heading">Our Values</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value.title} className="card">
                <h3 className="font-semibold text-heading">{value.title}</h3>
                <p className="mt-2 text-sm text-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={pageFaqs.about} />
    </>
  );
}
