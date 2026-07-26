export const cities = [
  {
    slug: "austin",
    name: "Austin",
    state: "Texas",
    tagline: "Live Music Capital of the World",
    population: "978,908",
    medianHomePrice: 485000,
    medianRent: 1850,
    avgPropertyTax: 1.8,
    description:
      "Austin combines a thriving tech scene with outdoor lifestyle, live music, and a rapidly growing real estate market.",
    highlights: [
      "Major tech hub with Apple, Google, and Tesla offices",
      "No state income tax",
      "Strong job market and population growth",
      "Vibrant food and music culture",
    ],
    neighborhoods: ["Downtown", "South Congress", "East Austin", "Mueller", "Domain"],
    marketTrend: "Steady growth with increasing inventory",
  },
  {
    slug: "dallas",
    name: "Dallas",
    state: "Texas",
    tagline: "Big City Energy, Texas Values",
    population: "1,304,379",
    medianHomePrice: 395000,
    medianRent: 1650,
    avgPropertyTax: 2.1,
    description:
      "Dallas offers affordable housing relative to income, diverse neighborhoods, and a robust corporate presence.",
    highlights: [
      "Diverse economy with finance, tech, and healthcare",
      "Extensive public transit options",
      "Lower cost of living than coastal cities",
      "Strong rental market",
    ],
    neighborhoods: ["Uptown", "Deep Ellum", "Oak Lawn", "Bishop Arts", "Lakewood"],
    marketTrend: "Balanced market with steady demand",
  },
  {
    slug: "miami",
    name: "Miami",
    state: "Florida",
    tagline: "Gateway to Latin America",
    population: "442,241",
    medianHomePrice: 565000,
    medianRent: 2400,
    avgPropertyTax: 1.0,
    description:
      "Miami's international appeal, warm climate, and no state income tax make it a magnet for buyers and investors.",
    highlights: [
      "No state income tax",
      "International business hub",
      "Strong vacation rental market",
      "Year-round warm weather",
    ],
    neighborhoods: ["Brickell", "Coral Gables", "Wynwood", "Coconut Grove", "South Beach"],
    marketTrend: "High demand with luxury segment growth",
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    state: "Georgia",
    tagline: "The Capital of the South",
    population: "498,715",
    medianHomePrice: 385000,
    medianRent: 1750,
    avgPropertyTax: 0.9,
    description:
      "Atlanta offers affordable housing, a growing tech sector, and Southern charm with big-city amenities.",
    highlights: [
      "Major airport hub (Hartsfield-Jackson)",
      "Growing film and tech industries",
      "Affordable compared to coastal metros",
      "Rich cultural history",
    ],
    neighborhoods: ["Midtown", "Buckhead", "Decatur", "Old Fourth Ward", "Virginia-Highland"],
    marketTrend: "Strong appreciation in urban core",
  },
  {
    slug: "denver",
    name: "Denver",
    state: "Colorado",
    tagline: "Mile High City Living",
    population: "715,522",
    medianHomePrice: 545000,
    medianRent: 1950,
    avgPropertyTax: 0.5,
    description:
      "Denver blends outdoor recreation with a booming economy, attracting young professionals and families alike.",
    highlights: [
      "300+ days of sunshine annually",
      "Proximity to Rocky Mountains",
      "Strong job market in tech and aerospace",
      "Active lifestyle culture",
    ],
    neighborhoods: ["LoDo", "RiNo", "Cherry Creek", "Highlands", "Capitol Hill"],
    marketTrend: "Moderating after rapid growth period",
  },
  {
    slug: "charlotte",
    name: "Charlotte",
    state: "North Carolina",
    tagline: "Banking Capital of the South",
    population: "874,579",
    medianHomePrice: 375000,
    medianRent: 1550,
    avgPropertyTax: 0.8,
    description:
      "Charlotte offers a strong financial sector, affordable housing, and rapid growth in the Southeast.",
    highlights: [
      "Second-largest banking center in the US",
      "Affordable cost of living",
      "Growing population and job market",
      "Family-friendly suburbs",
    ],
    neighborhoods: ["Uptown", "NoDa", "South End", "Plaza Midwood", "Ballantyne"],
    marketTrend: "Consistent growth with new development",
  },
  {
    slug: "nashville",
    name: "Nashville",
    state: "Tennessee",
    tagline: "Music City, USA",
    population: "689,447",
    medianHomePrice: 425000,
    medianRent: 1750,
    avgPropertyTax: 0.6,
    description:
      "Nashville's music industry, healthcare sector, and no state income tax drive strong real estate demand.",
    highlights: [
      "No state income tax",
      "Healthcare and entertainment hub",
      "Vibrant downtown and nightlife",
      "Strong tourism and short-term rental market",
    ],
    neighborhoods: ["The Gulch", "East Nashville", "Germantown", "12 South", "Green Hills"],
    marketTrend: "High demand with limited inventory",
  },
  {
    slug: "phoenix",
    name: "Phoenix",
    state: "Arizona",
    tagline: "Valley of the Sun",
    population: "1,608,139",
    medianHomePrice: 415000,
    medianRent: 1650,
    avgPropertyTax: 0.6,
    description:
      "Phoenix offers affordable desert living, rapid growth, and a diverse economy spanning tech, healthcare, and manufacturing.",
    highlights: [
      "Affordable housing relative to income",
      "Fastest-growing large metro in the US",
      "Desert climate and outdoor recreation",
      "No state tax on Social Security",
    ],
    neighborhoods: ["Scottsdale", "Arcadia", "Roosevelt Row", "Ahwatukee", "Paradise Valley"],
    marketTrend: "Cooling after pandemic boom, still growing",
  },
];

export function getCityBySlug(slug) {
  return cities.find((c) => c.slug === slug);
}

export function getAllCitySlugs() {
  return cities.map((c) => ({ slug: c.slug }));
}
