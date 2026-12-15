// Site-specific pieces the shared blog components need (US).
import { blogCategories, blogPosts } from "./blog";
import { cities } from "./cities";
import { calculators } from "./calculators";

export const blogSite = {
  country: "US",
  heroTitle: "HomiqueGuide US Real Estate Blog",
  heroSubtitle:
    "Practical guides on buying, selling, renting and investing in US real estate, from mortgages and property taxes to renter rights and city guides.",
  searchPlaceholder: "Search guides, e.g. mortgage, closing costs, renting",
  categories: blogCategories,
  posts: [...blogPosts].sort((a, b) => String(b.date).localeCompare(String(a.date))),
  citiesHref: "/top-usa-cities",
  cities: cities.map((c) => ({ name: c.name, sub: c.state, href: `/top-usa-cities/${c.slug}` })),
  calculators: calculators.map((c) => ({ title: c.name, description: c.description, href: `/calculators/${c.slug}` })),
  advisor: [
    { title: "Buying a home", href: "/advisor/buying" },
    { title: "Selling a home", href: "/advisor/selling" },
    { title: "Renting", href: "/advisor/renting" },
    { title: "Property investing", href: "/advisor/investing" },
  ],
};
