import { withSeo } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { siteConfig } from "@/data/site";

export const metadata = withSeo("/terms-of-service", {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.shortName} — rules governing your use of our real estate guides, tools, and website.`,
});

const sections = [
  {
    title: "1. Agreement to these terms",
    content: [
      `These Terms of Service (“Terms”) govern your access to and use of the ${siteConfig.shortName} website at ${siteConfig.url.replace("https://", "")} and related tools, calculators, guides, and content (the “Service”).`,
      "By accessing or using the Service, you agree to these Terms. If you do not agree, do not use the Service.",
      "These Terms are governed by the laws of the State of California, without regard to conflict-of-law principles, except where mandatory consumer protections in your state of residence apply.",
    ],
  },
  {
    title: "2. Who we are",
    content: [
      `References to “HomiqueGuide”, “we”, “us”, or “our” mean ${siteConfig.name}. Contact us at ${siteConfig.email}, ${siteConfig.phone}, or ${siteConfig.address}.`,
    ],
  },
  {
    title: "3. Informational purpose only",
    content: [
      "The Service provides general information, educational content, city insights, and illustrative calculators related to U.S. residential real estate. Nothing on the Service is legal, financial, tax, mortgage, insurance, or investment advice.",
      "Real estate rules, property taxes, landlord–tenant laws, and closing practices vary by state and locality. Always consult licensed professionals (such as a real estate attorney, CPA, or mortgage loan originator) before making decisions.",
      "Calculator outputs are estimates only and may not reflect actual mortgage payments, taxes, insurance, HOA fees, closing costs, or investment returns.",
    ],
  },
  {
    title: "4. Eligibility and acceptable use",
    content: [
      "You must be at least 18 years old to use the Service. You agree to use the Service only for lawful purposes and not to interfere with others’ use of it.",
      "You agree not to: scrape or harvest content systematically without prior written consent; attempt to breach security or disrupt the Service; upload malware; impersonate others; or use the Service for unsolicited commercial messages.",
    ],
  },
  {
    title: "5. Intellectual property",
    content: [
      `All content on the Service — including text, graphics, logos, layouts, and software — is owned by ${siteConfig.shortName} or its licensors and protected by U.S. and international intellectual property laws.`,
      "You may view and print pages for personal, non-commercial use. You may not copy, modify, distribute, or commercially exploit our content without prior written permission, except as allowed by fair use or other applicable law.",
    ],
  },
  {
    title: "6. Third-party links",
    content: [
      "The Service may link to third-party websites or tools. We do not control and are not responsible for their content, policies, or practices. Accessing third-party sites is at your own risk.",
    ],
  },
  {
    title: "7. Disclaimer of warranties",
    content: [
      'THE SERVICE IS PROVIDED “AS IS” AND “AS AVAILABLE.” TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.',
      "We do not warrant that the Service will be uninterrupted, error-free, secure, or that market data will always be current or complete.",
    ],
  },
  {
    title: "8. Limitation of liability",
    content: [
      "TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR LOST PROFITS, DATA, GOODWILL, OR BUSINESS OPPORTUNITIES, ARISING FROM YOUR USE OF THE SERVICE.",
      "OUR TOTAL AGGREGATE LIABILITY ARISING OUT OF OR RELATED TO THE SERVICE SHALL NOT EXCEED ONE HUNDRED U.S. DOLLARS ($100).",
      "Some jurisdictions do not allow certain limitations; in those cases, our liability is limited to the fullest extent permitted by law.",
    ],
  },
  {
    title: "9. Indemnification",
    content: [
      "You agree to indemnify and hold harmless HomiqueGuide and its officers, directors, and agents from claims arising out of your misuse of the Service or violation of these Terms.",
    ],
  },
  {
    title: "10. Privacy",
    content: [
      "Our Privacy Policy describes how we collect and use personal information. By using the Service, you acknowledge that policy.",
    ],
  },
  {
    title: "11. Changes",
    content: [
      'We may modify the Service or these Terms at any time. We will update the “Last updated” date when Terms change. Continued use after changes constitutes acceptance of the revised Terms.',
    ],
  },
  {
    title: "12. Contact",
    content: [
      `Questions about these Terms? Email ${siteConfig.email} or visit our Contact Us page.`,
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <>
      <PageHero
        title="Terms of Service"
        description={`Please read these terms carefully before using ${siteConfig.shortName}.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Service", href: "/terms-of-service" },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="mb-10 text-sm text-muted">Last updated: July 26, 2026</p>

          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="mb-4 text-xl font-semibold text-heading">
                  {section.title}
                </h2>
                <div className="space-y-3 leading-relaxed text-body">
                  {section.content.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-12 leading-relaxed text-body">
            See also our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-primary hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
