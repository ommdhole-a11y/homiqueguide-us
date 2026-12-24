import { withSeo } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { siteConfig } from "@/data/site";

export const metadata = withSeo("/privacy-policy", {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.shortName} — how we collect, use, and protect your personal information.`,
});

const sections = [
  {
    title: "1. Introduction",
    content: [
      `This Privacy Policy explains how ${siteConfig.name} (“we”, “us”, or “our”) collects, uses, shares, and protects personal information when you visit ${siteConfig.url} or contact us.`,
      `For privacy requests, email ${siteConfig.email}.`,
    ],
  },
  {
    title: "2. Information we collect",
    content: [
      "Information you provide: name, email address, phone number, and message content when you submit forms or email us.",
      "Automatically collected information: IP address, browser type, device identifiers, pages visited, referring URLs, and approximate location derived from IP.",
      "Cookies and similar technologies: we use one necessary cookie (hq_consent) to remember your cookie choice for 6 months. With your consent we use Google Analytics 4 cookies (_ga and _ga_*, kept for up to 2 years) to understand, in aggregate, which pages are visited and how the site is used; Google Analytics 4 does not store IP addresses. If you are in the UK, the EEA or Switzerland, analytics cookies are only set after you accept them. You can accept, reject or change your choice at any time with the “Cookie settings” link at the bottom of every page, or through your browser settings.",
      "Advertising: we may show ads from Google AdSense. Google and other third-party vendors use cookies to serve ads based on your earlier visits to this and other websites. You can refuse marketing cookies in our cookie settings. You can turn off personalised ads at adssettings.google.com, or opt out of many vendors at www.aboutads.info.",
    ],
  },
  {
    title: "3. How we use information",
    content: [
      "We use personal information to: respond to inquiries; operate and improve the Service; analyze traffic and content performance; detect and prevent fraud or abuse; and comply with legal obligations.",
      "We do not sell personal information for monetary consideration.",
    ],
  },
  {
    title: "4. How we share information",
    content: [
      "We may share information with service providers who host our site, process email, or provide analytics — solely to perform services on our behalf and under appropriate contractual terms.",
      "We may disclose information if required by law, legal process, or to protect the rights, safety, or property of HomiqueGuide, our users, or others.",
      "In connection with a merger, acquisition, or asset sale, personal information may be transferred as part of that transaction, subject to this policy or successor notice.",
    ],
  },
  {
    title: "5. Retention",
    content: [
      "We retain personal information only as long as reasonably necessary for the purposes described in this policy, or as required by law. Contact form submissions are typically kept for up to 24 months unless needed longer to resolve an ongoing matter.",
    ],
  },
  {
    title: "6. Your choices and rights",
    content: [
      "Depending on your state of residence (including California under the CCPA/CPRA), you may have rights to: know what personal information we collect; access or delete personal information; correct inaccurate information; and opt out of certain sharing for cross-context behavioral advertising, if applicable.",
      `To submit a request, email ${siteConfig.email} with the subject “Privacy Request.” We may need to verify your identity before fulfilling the request. You will not be discriminated against for exercising privacy rights.`,
    ],
  },
  {
    title: "7. Security",
    content: [
      "We implement reasonable administrative, technical, and physical safeguards designed to protect personal information. No method of transmission or storage is 100% secure.",
    ],
  },
  {
    title: "8. Children’s privacy",
    content: [
      "The Service is not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe we have collected such information, contact us and we will delete it promptly.",
    ],
  },
  {
    title: "9. International visitors",
    content: [
      "The Service is operated from India by the HomiqueGuide team. Your information may be processed in India and in other countries where our service providers work, where privacy laws may differ from those in your country.",
    ],
  },
  {
    title: "10. Changes to this policy",
    content: [
      'We may update this Privacy Policy from time to time. The “Last updated” date will change when we do. Continued use of the Service after an update means you acknowledge the revised policy.',
    ],
  },
  {
    title: "11. Contact us",
    content: [
      `${siteConfig.name} — ${siteConfig.email}. You can also reach us via our Contact Us page.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        description={`How ${siteConfig.shortName} collects, uses, and protects your personal information.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy", href: "/privacy-policy" },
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
              href="/terms-of-service"
              className="font-medium text-primary hover:underline"
            >
              Terms of Service
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
