// City guides. Every figure comes from cityStats.json (Census Bureau 2025 American
// Community Survey, FHFA House Price Index). The text states only facts that can be
// checked; "areas" are starting points for a search, not rankings.
import stats from "./cityStats.json";

const DEPOSIT = {
  TX: ["Security deposit in Texas", "State law sets no maximum deposit. The landlord must refund it on or before the 30th day after you move out, less proper deductions, and you must give a forwarding address in writing."],
  FL: ["Security deposit in Florida", "State law sets no maximum deposit. The landlord has 15 days to return it when making no claim, or 30 days to send you written notice of a claim."],
  GA: ["Security deposit in Georgia", "A deposit is limited to two months' rent for leases signed or renewed on or after July 1, 2024."],
  CO: ["Security deposit in Colorado", "A deposit is limited to two months' rent. Since January 1, 2026 the normal deadline to return it is 30 days, and a lease can extend that to no more than 60."],
  NC: ["Security deposit in North Carolina", "The limit depends on the lease: two weeks' rent for weekly, one and a half months for monthly, and two months for longer leases."],
  TN: ["Security deposit in Tennessee", "The landlord must keep deposits in a separate account and tell you where it is held. Ask for a written move-in and move-out inspection."],
  AZ: ["Security deposit in Arizona", "A landlord cannot demand more than one and a half months' rent, including prepaid rent. After you move out and ask for it, the landlord has 14 business days to send an itemized list and any refund."],
};
const DEPOSIT_SOURCE = {
  TX: ["Texas Property Code, Chapter 92", "https://statutes.capitol.texas.gov/Docs/PR/htm/PR.92.htm"],
  FL: ["Florida Statutes, section 83.49", "http://www.leg.state.fl.us/Statutes/index.cfm?App_mode=Display_Statute&URL=0000-0099/0083/Sections/0083.49.html"],
  GA: ["Georgia House Bill 404, Safe at Home Act", "https://legiscan.com/GA/bill/HB404/2023"],
  CO: ["Colorado Division of Real Estate: HB25-1249 summary", "https://dre.colorado.gov/hb25-1249-summary"],
  NC: ["North Carolina Tenant Security Deposit Act", "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/ByArticle/Chapter_42/Article_6.html"],
  TN: ["Tennessee Code, section 66-28-301", "https://law.justia.com/codes/tennessee/title-66/chapter-28/part-3/section-66-28-301/"],
  AZ: ["Arizona Revised Statutes, section 33-1321", "https://www.azleg.gov/ars/33/01321.htm"],
};
const TX_TAX = ["Homestead exemption", "If the home is your main residence, Texas school districts must exempt $140,000 of its value, and other taxing units may exempt up to 20% more. You have to apply through the county appraisal district."];
const NO_INCOME_TAX = (state) => ["No state tax on wages", `${state} does not tax wages. That helps your take-home pay, but it is only part of the picture: compare property tax, insurance and sales tax too.`];

const CITIES = [
  {
    slug: "austin", name: "Austin", state: "Texas", abbr: "TX", county: "Travis County", metro: "Austin-Round Rock-San Marcos",
    tagline: "Prices have come down from their peak",
    description: "Austin, Texas home values, rent by bedroom, property tax and income from the 2025 Census survey, with homestead and deposit rules explained in plain English.",
    summary: "Home prices are still easing here, and property tax takes a bigger share than in most cities we cover.",
    buying: ["Austin is the only city in our guides where the FHFA metro index fell by more than 2% over the year. Buyers have more time to compare homes and ask for repairs or closing costs than they did a few years ago.", "The city spreads across Travis, Williamson and Hays counties, and each area has its own mix of tax rates. New subdivisions may also sit in a municipal utility district (MUD), which adds its own tax. Ask for the total rate for the exact address."],
    areas: [["Mueller", "Planned neighborhood on the former airport site."], ["East Austin", "A mix of older bungalows and new infill homes, close to downtown."], ["South Congress", "Shops, restaurants and older homes south of the river."], ["The Domain", "Apartments, offices and shops in North Austin."]],
    local: [TX_TAX, NO_INCOME_TAX("Texas")],
    sources: [["Texas Comptroller: property tax exemptions", "https://comptroller.texas.gov/taxes/property-tax/exemptions/"]],
  },
  {
    slug: "dallas", name: "Dallas", state: "Texas", abbr: "TX", county: "Dallas County", metro: "Dallas-Plano-Irving",
    tagline: "Lower prices than Austin, similar tax rate",
    description: "Dallas, Texas home values, rent by bedroom, property tax and income from the 2025 Census survey, plus what changes when you cross a city line.",
    summary: "The lowest typical home value in our US guides, in a metro where prices were flat over the year.",
    buying: ["These numbers are for the city of Dallas only. Plano, Frisco, Irving and Richardson are separate cities with their own schools and tax rates, so a home ten minutes away can have a very different bill.", "North Texas gets hail and has clay soil that moves as it dries. Ask for the age of the roof, any insurance claims and any foundation repairs, and get an insurance quote before your inspection period ends."],
    areas: [["Uptown", "Apartments and condos just north of downtown."], ["Bishop Arts", "Small shops and older houses in Oak Cliff."], ["Lakewood", "Established streets near White Rock Lake."], ["Deep Ellum", "Lofts and music venues east of downtown."]],
    local: [TX_TAX, NO_INCOME_TAX("Texas")],
    sources: [["Texas Comptroller: property tax exemptions", "https://comptroller.texas.gov/taxes/property-tax/exemptions/"]],
  },
  {
    slug: "miami", name: "Miami", state: "Florida", abbr: "FL", county: "Miami-Dade County", metro: "Miami-Miami Beach-Kendall",
    tagline: "The hardest of our cities to afford on local pay",
    description: "Miami, Florida home values, rent, property tax and income from the 2025 Census survey, plus condo, flood and closing tax checks buyers should not skip.",
    summary: "The widest gap between home values and local income of the eight cities we cover.",
    buying: ["Many homes for sale are condos, and here the building matters as much as the unit. Ask for the association's budget, reserves, any special assessments and the latest structural inspection report. Older buildings in Florida have to meet inspection and reserve rules, and owners pay for the work.", "Look up the flood zone for the exact address on [FEMA's map](https://msc.fema.gov/), then get quotes for windstorm and flood cover before you commit. Standard homeowners insurance does not cover flood."],
    areas: [["Brickell", "High-rise condos and offices beside downtown."], ["Coconut Grove", "Leafy bayfront neighborhood."], ["Wynwood", "Arts district with newer apartments."], ["Little Havana", "Older homes and small apartment buildings west of downtown."]],
    local: [["Homestead exemption and Save Our Homes", "A permanent resident can take up to $50,000 off taxable value, and the exemption brings the Save Our Homes limit on yearly increases in assessed value. A new buyer does not keep the seller's low assessment, so do not budget from the seller's tax bill."], ["Tax when a home changes hands", "Miami-Dade charges documentary stamp tax at 60 cents per $100 of the price on a single-family home, which is $3,000 on a $500,000 sale. The seller usually pays it, but the contract decides."], NO_INCOME_TAX("Florida")],
    sources: [["Florida Department of Revenue: property tax exemptions", "https://floridarevenue.com/property/Pages/Taxpayers_Exemptions.aspx"], ["Florida Department of Revenue: documentary stamp tax", "https://floridarevenue.com/taxes/taxesfees/Pages/doc_stamp.aspx"]],
  },
  {
    slug: "atlanta", name: "Atlanta", state: "Georgia", abbr: "GA", county: "Fulton County", metro: "Atlanta-Sandy Springs-Roswell",
    tagline: "A small city inside a very large metro",
    description: "Atlanta, Georgia home values, rent by bedroom, property tax and income from the 2025 Census survey, with Georgia transfer tax and deposit limits.",
    summary: "About 529,000 people live in the city itself, a small part of the metro area that shares its name.",
    buying: ["Check the city and county for every home. Most of Atlanta is in Fulton County and part is in DeKalb. Decatur, Sandy Springs and Brookhaven are separate cities, even when a listing says Atlanta.", "Traffic shapes daily life here. Drive your commute at the hour you would really travel, or look near a MARTA station, before you choose an area."],
    areas: [["Midtown", "Condos and apartments near Piedmont Park, on MARTA."], ["Old Fourth Ward", "Homes and lofts along the BeltLine trail."], ["Virginia-Highland", "Older houses and a walkable main street."], ["Buckhead", "From high-rise condos to large houses in the north of the city."]],
    local: [["Transfer tax", "Georgia charges $1 for the first $1,000 of the price and 10 cents for each extra $100, so about $400 on a $400,000 home. The seller is liable for it."], ["Homestead exemption", "You must own and live in the home on January 1 to claim it for that year. Apply to the county, not the state."]],
    sources: [["Georgia Department of Revenue: real estate transfer tax", "https://dor.georgia.gov/real-estate-transfer-tax"], ["Georgia Department of Revenue: homestead exemptions", "https://dor.georgia.gov/property-tax-homestead-exemptions"]],
  },
  {
    slug: "denver", name: "Denver", state: "Colorado", abbr: "CO", county: "Denver County", metro: "Denver-Aurora-Centennial",
    tagline: "High prices, low property tax",
    description: "Denver, Colorado home values, rent by bedroom, property tax and income from the 2025 Census survey, plus Colorado's updated security deposit rules.",
    summary: "Homes cost far more than the national figure, but the yearly tax bill is close to the US median.",
    buying: ["Denver is both a city and a county. Aurora, Lakewood, Arvada and Centennial are separate places with different taxes and services, so check the address and not only the ZIP code.", "Hail is common on the Front Range. Ask about the roof's age and past claims, and have the sewer line scoped in an older home, where clay pipes can be costly to replace."],
    areas: [["Capitol Hill", "Apartments and old mansions beside downtown."], ["RiNo", "Former warehouses with newer apartments, on the rail line to the airport."], ["Highland", "Houses and restaurants across the river from downtown."], ["Washington Park", "Bungalows and larger homes around a big park."]],
    local: [["Loan limit is slightly higher here", "For 2027 the conforming loan limit in Denver County is $862,500, a little above the $855,400 used in most of the country. A bigger loan is a jumbo loan with its own rules."]],
    sources: [["FHFA: conforming loan limits by county", "https://www.fhfa.gov/data/conforming-loan-limit"]],
  },
  {
    slug: "charlotte", name: "Charlotte", state: "North Carolina", abbr: "NC", county: "Mecklenburg County", metro: "Charlotte-Concord-Gastonia",
    tagline: "Growing fast, with a modest tax bill",
    description: "Charlotte, North Carolina home values, rent by bedroom, property tax and income from the 2025 Census survey, with due diligence and deposit rules explained.",
    summary: "One of the two fastest-growing cities in our guides, up 2.3% in population in a year.",
    buying: ["North Carolina uses a due diligence fee. You pay it straight to the seller when your offer is accepted, and you normally lose it if you walk away, even during the inspection period. Decide how much you can afford to lose before you offer.", "The metro crosses the state line into South Carolina, where taxes and contracts are different. Compare the whole monthly cost and not only the price."],
    areas: [["South End", "Apartments and condos along the light rail."], ["NoDa", "Arts district with older mill houses, on the light rail."], ["Plaza Midwood", "Bungalows and restaurants east of uptown."], ["Ballantyne", "Newer suburban homes in the far south of the city."]],
    local: [["Revaluation changes your bill", "Counties in North Carolina reset assessed values on a cycle, not every year. Ask Mecklenburg County when the next one takes effect and look at the sale price, because your tax can jump in that year."]],
    sources: [["North Carolina Department of Revenue: property tax", "https://www.ncdor.gov/taxes-forms/property-tax"]],
  },
  {
    slug: "nashville", name: "Nashville", state: "Tennessee", abbr: "TN", county: "Davidson County", metro: "Nashville-Davidson-Murfreesboro-Franklin",
    tagline: "Low property tax and steady growth",
    description: "Nashville, Tennessee home values, rent by bedroom, property tax and income from the 2025 Census survey, plus recordation tax and short-term rental checks.",
    summary: "The population grew 2.3% in a year, and home prices in the metro rose at a slower, steadier pace.",
    buying: ["Franklin, Brentwood and Murfreesboro are outside Davidson County, with their own schools and tax rates. The figures here cover Nashville itself.", "If you plan to rent to visitors, check the permit rules before you buy. Nashville limits short-term rentals that are not lived in by the owner, and many homeowner associations ban them."],
    areas: [["East Nashville", "Older houses and new infill across the river."], ["Germantown", "Historic streets and apartments north of downtown."], ["12 South", "Walkable street of shops with houses around it."], ["Green Hills", "Established suburb-style area in the south of the city."]],
    local: [["Recordation tax", "Tennessee charges 37 cents per $100 of the price to record a deed, about $1,480 on a $400,000 home. Agree in the contract who pays it."], NO_INCOME_TAX("Tennessee")],
    sources: [["Tennessee Department of Revenue: realty transfer tax manual", "https://www.tn.gov/content/dam/tn/revenue/documents/tax_manuals/june-2023/Realty-Transfer-Tax-Manual.pdf"]],
  },
  {
    slug: "phoenix", name: "Phoenix", state: "Arizona", abbr: "AZ", county: "Maricopa County", metro: "Phoenix-Mesa-Chandler",
    tagline: "The lowest tax rate in our US guides",
    description: "Phoenix, Arizona home values, rent by bedroom, property tax and income from the 2025 Census survey, plus summer running costs and Arizona deposit limits.",
    summary: "Prices barely moved over the year, and the typical property tax bill is the lowest of our eight cities.",
    buying: ["Scottsdale, Paradise Valley, Tempe and Mesa are separate cities, although listings often group them with Phoenix. Check which one the home is in before you compare schools and taxes.", "Heat is a running cost. Ask for a full year of electricity bills, and check the age of the air conditioning, the roof and the windows. Replacing a cooling system soon after you move in can wipe out a price cut."],
    areas: [["Arcadia", "Larger lots and ranch homes near Camelback Mountain."], ["Roosevelt Row", "Arts district with apartments beside downtown."], ["Ahwatukee", "Suburban homes against South Mountain."], ["Encanto", "Historic districts north of downtown, near the light rail."]],
    local: [["Check the water supply", "Homes inside the city usually use city water. In outer areas, ask who supplies it and whether the supply is long term, especially if a home relies on a well or hauled water."]],
    sources: [],
  },
];

export const cities = CITIES.map((c) => {
  const s = stats[c.slug];
  return {
    ...c, stats: s,
    local: [...c.local, DEPOSIT[c.abbr]],
    sources: [...c.sources, DEPOSIT_SOURCE[c.abbr]],
    population: s.population.toLocaleString("en-US"),
    medianHomePrice: s.value, medianRent: s.rent,
  };
});

export const getCityBySlug = (slug) => cities.find((c) => c.slug === slug);
export const getAllCitySlugs = () => cities.map((c) => ({ slug: c.slug }));
