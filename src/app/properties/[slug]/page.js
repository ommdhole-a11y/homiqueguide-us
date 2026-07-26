import { notFound } from "next/navigation";
import Link from "next/link";
import { Building2, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { createSiteApi } from "@/lib/api";

export const dynamic = "force-dynamic";

const api = createSiteApi("US");

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export async function generateMetadata({ params }) {
  try {
    const res = await api.getProperty(params.slug);
    const property = res.data;
    if (!property) return {};
    return {
      title: property.metaTitle || property.title,
      description: property.metaDescription || property.description,
    };
  } catch {
    return {};
  }
}

export default async function PropertyDetailPage({ params }) {
  let property = null;
  try {
    const res = await api.getProperty(params.slug);
    property = res.data;
  } catch {
    property = null;
  }

  if (!property) notFound();

  const amenities = Array.isArray(property.amenities) ? property.amenities : [];

  return (
    <>
      <PageHero
        title={property.title}
        description={formatPrice(property.price)}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Properties", href: "/properties" },
          { label: property.title, href: `/properties/${property.slug}` },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex h-64 items-center justify-center rounded-xl bg-primary-light">
            <Building2 className="h-16 w-16 text-primary/30" />
          </div>
          <p className="mb-4 flex items-center gap-2 text-sm text-muted">
            <MapPin className="h-4 w-4" />
            {property.city || property.location}
          </p>
          <p className="leading-relaxed text-body">{property.description}</p>
          {amenities.length > 0 && (
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {amenities.map((item) => (
                <li key={item} className="text-sm text-body">
                  • {item}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex gap-4">
            <Link href="/contact-us" className="btn-primary">
              Enquire Now
            </Link>
            <Link href="/properties" className="btn-secondary">
              Back to Properties
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
