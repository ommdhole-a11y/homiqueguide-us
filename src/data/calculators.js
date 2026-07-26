export const calculators = [
  {
    slug: "mortgage",
    name: "Mortgage Calculator",
    description:
      "Estimate your monthly mortgage payment including principal, interest, taxes, and insurance.",
    icon: "Home",
  },
  {
    slug: "property-tax",
    name: "Property Tax Calculator",
    description:
      "Calculate annual and monthly property tax based on home value and local tax rates.",
    icon: "Receipt",
  },
  {
    slug: "roi",
    name: "ROI Calculator",
    description:
      "Analyze return on investment for rental properties including cash flow and cap rate.",
    icon: "TrendingUp",
  },
  {
    slug: "affordability",
    name: "Affordability Calculator",
    description:
      "Determine how much home you can afford based on income, debts, and down payment.",
    icon: "Calculator",
  },
];

export function getCalculatorBySlug(slug) {
  return calculators.find((c) => c.slug === slug);
}

export function getAllCalculatorSlugs() {
  return calculators.map((c) => ({ slug: c.slug }));
}
