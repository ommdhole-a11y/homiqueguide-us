// Turns a city's data into the sections, FAQs and sources shown on its page.
import stats from "./cityStats.json";

export const UPDATED = "2026-12-24";
export const UPDATED_LABEL = "December 24, 2026";
export const RATE = { value: 7.15, date: "December 17, 2026" };
const US = stats.US;

const usd = (n) => `$${Math.round(n).toLocaleString("en-US")}`;
const taxRate = (s) => (s.tax / s.value) * 100;
const moved = (n) => (Math.abs(n) < 0.5 ? "were nearly flat" : `${n > 0 ? "rose" : "fell"} ${Math.abs(n).toFixed(1)}%`);
const payment = (loan, rate) => { const r = rate / 1200; return (loan * r) / (1 - (1 + r) ** -360); };

export const citySources = (c) => [
  ["U.S. Census Bureau: 2025 American Community Survey, 1-year estimates", "https://data.census.gov/"],
  ["FHFA House Price Index, third quarter 2026", "https://www.fhfa.gov/data/hpi"],
  ["Freddie Mac: Primary Mortgage Market Survey", "https://www.freddiemac.com/pmms"],
  ...c.sources,
];

export function cityStatsCards(c) {
  const s = c.stats;
  return [
    ["Median home value, 2025", usd(s.value), `United States: ${usd(US.value)}`],
    ["Median rent", `${usd(s.rent)}/mo`, "including utilities"],
    ["Median property tax", `${usd(s.tax)}/yr`, `about ${taxRate(s).toFixed(2)}% of value`],
    ["Median household income", usd(s.income), "a year"],
    ["Population", c.population, "2025"],
  ];
}

export function citySections(c) {
  const s = c.stats;
  const diff = Math.round((s.value / US.value - 1) * 100);
  const loan = s.value * 0.8, pi = payment(loan, RATE.value), monthlyTax = s.tax / 12;
  const change = Math.round((s.value / s.value2024 - 1) * 100);
  return [
    {
      id: "prices", title: `How much is a home in ${c.name}?`, nav: "Home values",
      blocks: [
        { p: `The median owner-occupied home in ${c.name} was worth **${usd(s.value)}** in 2025, ${Math.abs(diff)}% ${diff > 0 ? "above" : "below"} the national median of ${usd(US.value)}. Half of homes are worth more and half less.` },
        { table: { head: ["Measure", c.name, "United States"], rows: [
          ["Median home value, 2025", usd(s.value), usd(US.value)],
          ["Median home value, 2024", usd(s.value2024), usd(US.value2024)],
          ["Median year homes were built", String(s.yearBuilt), String(US.yearBuilt)],
          ["Homes lived in by their owner", `${s.ownerPct}%`, `${US.ownerPct}%`],
        ], note: `Values are what owners told the Census Bureau their home is worth, so they differ from sale prices. The 2025 city figure has a margin of error of plus or minus ${usd(s.valueMoe)}.` } },
        { p: `Repeat-sale and refinance data tell you about direction. In the ${c.metro} area, prices **${moved(s.metroChange)}** from the third quarter of 2025 to the third quarter of 2026, according to the FHFA House Price Index. ${Math.abs(change) >= 3 && Math.sign(change) !== Math.sign(s.metroChange) && Math.abs(s.metroChange) >= 0.5 ? "The two measures cover different areas and homes, so they do not always agree." : ""}`.trim() },
        ...c.buying.map((p) => ({ p })),
      ],
    },
    {
      id: "monthly", title: `What would the monthly payment be?`, nav: "Monthly payment",
      blocks: [
        { p: `Here is a typical ${c.name} home bought with 20% down and a 30-year fixed loan at ${RATE.value}%, the national average reported by Freddie Mac on ${RATE.date}.` },
        { table: { head: ["Part of the payment", "Amount a month"], rows: [["Principal and interest", usd(pi)], ["Property tax", usd(monthlyTax)], ["Total before insurance", `**${usd(pi + monthlyTax)}**`]], note: `Loan of ${usd(loan)} after a ${usd(s.value - loan)} down payment. Tax is the city median. Homeowners insurance, HOA dues and mortgage insurance are extra.` } },
        { p: `That is ${Math.round(((pi + monthlyTax) * 12 / s.income) * 100)}% of the median household income of ${usd(s.income)}. Put in your own rate and down payment in the [mortgage calculator](/calculators/mortgage), or start from your income in the [affordability calculator](/calculators/affordability).` },
      ],
    },
    {
      id: "rent", title: `How much is rent in ${c.name}?`, nav: "Rents",
      blocks: [
        { p: `Median gross rent was **${usd(s.rent)} a month** in 2025, against ${usd(US.rent)} nationally. Gross rent includes utilities, and it covers people who have rented for years as well as new tenants, so listings today may be higher.` },
        { bars: ["One bedroom", "Two bedrooms", "Three bedrooms"].map((b, i) => [b, s.rentByBedroom[i], `${usd(s.rentByBedroom[i])}/mo`]), note: "Median gross rent by bedrooms, 2025. Source: American Community Survey, table B25031." },
        { p: `The typical renter household here spends ${s.rentShare}% of its income on rent and utilities. The national figure is ${US.rentShare}%. Above 30% is the point where federal housing agencies call a household cost burdened.` },
      ],
    },
    {
      id: "tax", title: `How much is property tax in ${c.name}?`, nav: "Property tax",
      blocks: [
        { p: `The median homeowner paid **${usd(s.tax)}** in 2025, about ${taxRate(s).toFixed(2)}% of the median home value. Across the country it was ${usd(US.tax)}, or ${taxRate(US).toFixed(2)}%.` },
        { p: `Your own bill depends on the assessed value, the local rates for that address and the exemptions you claim. Look up the parcel on the ${c.county} website, then test it in the [property tax calculator](/calculators/property-tax).` },
        { tip: "Do not budget from the seller's tax bill. The home can be reassessed after a sale, and the seller's exemptions do not pass to you." },
      ],
    },
    {
      id: "areas", title: `Where should you start looking in ${c.name}?`, nav: "Neighborhoods",
      blocks: [
        { cards: c.areas },
        { p: "These are starting points and not a ranking. Visit at different times of day, check school boundaries with the district, and look up flood risk on [FEMA's map](https://msc.fema.gov/)." },
      ],
    },
    { id: "local", title: "Local rules and costs to check", nav: "Local rules", blocks: c.local.flatMap(([h, p]) => [{ h }, { p }]) },
  ];
}

export function cityFaqs(c) {
  const s = c.stats;
  return [
    { q: `What is the median home value in ${c.name}?`, a: `${usd(s.value)} in 2025, according to the Census Bureau's American Community Survey. The national median was ${usd(US.value)}.` },
    { q: `Are home prices in ${c.name} going up or down?`, a: `Prices in the ${c.metro} area ${moved(s.metroChange)} between the third quarter of 2025 and the third quarter of 2026, according to the FHFA House Price Index.` },
    { q: `How much is rent in ${c.name}?`, a: `Median gross rent was ${usd(s.rent)} a month in 2025, including utilities. A one-bedroom was ${usd(s.rentByBedroom[0])} and a two-bedroom ${usd(s.rentByBedroom[1])}.` },
    { q: `What is the property tax rate in ${c.name}?`, a: `The median bill was ${usd(s.tax)} a year, about ${taxRate(s).toFixed(2)}% of the median home value. The exact rate depends on the address and your exemptions.` },
    { q: `${c.local[c.local.length - 1][0]}: what are the rules?`, a: c.local[c.local.length - 1][1] },
  ];
}
