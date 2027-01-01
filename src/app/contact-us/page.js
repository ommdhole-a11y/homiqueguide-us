import { absUrl, withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import { Mail, Clock, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import { siteConfig } from "@/data/site";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { getContact, withAdminFaqs } from "@/lib/siteContent";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/contact-us", {
  title: "Contact Us",
  description: `Get in touch with the ${siteConfig.shortName} team for real estate guidance and support.`,
});

const contactInfo = ({ email, phone, tel, address }) => [
  {
    icon: Mail,
    label: "Email",
    value: email,
    href: `mailto:${email}`,
  },
  ...(phone ? [{ icon: Phone, label: "Phone", value: phone, href: `tel:${tel}` }] : []),
  ...(address ? [{ icon: MapPin, label: "Address", value: address }] : []),
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon–Fri: 9:00 AM – 6:00 PM EST",
  },
];

export default async function ContactUsPage() {
  const [contact, faqs] = await Promise.all([getContact(), withAdminFaqs(pageFaqs.contact)]);
  return (
    <>
      <JsonLd data={[{ "@type": "ContactPage", name: "Contact HomiqueGuide", url: absUrl("/contact-us"), about: { "@id": "https://homiqueguide.com/#organization" } }, breadcrumbLd([["Contact Us", "/contact-us"]])]} />
      <PageHero
        title="Contact Us"
        description="Have a question about buying, selling, renting, or investing? We'd love to hear from you."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us", href: "/contact-us" },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold text-heading">Get in Touch</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Fill out the form and our team will respond within 1-2 business days.{contact.phone ? " For urgent inquiries, call us directly." : ""}
            </p>
            <div className="mt-8 space-y-6">
              {contactInfo(contact).map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-heading">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-0.5 text-sm text-muted hover:text-primary"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-muted">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={faqs} />
    </>
  );
}
