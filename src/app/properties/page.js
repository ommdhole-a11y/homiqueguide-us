import Link from "next/link";
import { Building2 } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { createSiteApi } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Properties",
  description: "Browse US property listings managed by HomiqueGuide USA.",
};

const api = createSiteApi("US");

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export default async function PropertiesPage() {
  let properties = [];
  try {
    const res = await api.getProperties();
    properties = res.data || [];
  } catch {
    properties = [];
  }

  return (
    <>
      <PageHero
        title="Properties"
        description="Explore curated US property listings from HomiqueGuide."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Properties", href: "/properties" },
        ]}
      />
      <section className="container-main py-12 lg:py-16">
        {properties.length === 0 ? (
          <p className="text-center text-muted">
            No active properties available right now. Please check back soon.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <Link
                key={property.slug}
                href={`/properties/${property.slug}`}
                className="card group overflow-hidden transition-shadow hover:shadow-md"
              >
                <div className="flex h-44 items-center justify-center bg-primary-light">
                  <Building2 className="h-12 w-12 text-primary/30" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-primary">{property.status}</span>
                    <span className="text-xs text-muted">{property.type}</span>
                  </div>
                  <h2 className="mt-2 font-semibold text-heading group-hover:text-primary">
                    {property.title}
                  </h2>
                  <p className="mt-1 text-lg font-semibold text-heading">
                    {formatPrice(property.price)}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    {property.city || property.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
