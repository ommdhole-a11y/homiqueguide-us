// Advisor guides. Rules and figures checked against the linked official pages on December 24, 2026.
export const ADVISOR_UPDATED = "2026-12-24";
export const ADVISOR_UPDATED_LABEL = "December 24, 2026";

const PMMS = ["Freddie Mac: Primary Mortgage Market Survey", "https://www.freddiemac.com/pmms"];
const CFPB = ["Consumer Financial Protection Bureau: buying a house", "https://www.consumerfinance.gov/owning-a-home/"];
const FHFA = ["FHFA: conforming loan limits for 2027", "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027"];
const ACS = ["U.S. Census Bureau: 2025 American Community Survey", "https://data.census.gov/"];
const IRS701 = ["IRS Topic 701: sale of your home", "https://www.irs.gov/taxtopics/tc701"];
const IRS414 = ["IRS Topic 414: rental income and expenses", "https://www.irs.gov/taxtopics/tc414"];
const FAIR = ["HUD: fair housing rights", "https://www.hud.gov/fairhousing"];

export const advisorPages = {
  index: {
    title: "Real Estate Advisor",
    description:
      "Step-by-step guides to buying, selling, renting or investing in US real estate.",
    features: [
      {
        title: "Home Buying",
        description:
          "Navigate the US homebuying process with confidence, from pre-approval to closing.",
        href: "/advisor/buying",
        icon: "Key",
      },
      {
        title: "Home Selling",
        description:
          "Set the right price, prepare your home, compare offers and see what tax you may owe.",
        href: "/advisor/selling",
        icon: "Tag",
      },
      {
        title: "Renting",
        description:
          "Set a budget, read the lease and know the deposit rules in your state.",
        href: "/advisor/renting",
        icon: "Building2",
      },
      {
        title: "Property Investing",
        description:
          "Work out cash flow, cap rate, loans and tax before you buy a rental.",
        href: "/advisor/investing",
        icon: "LineChart",
      },
    ],
  },
  buying: {
    title: "Home Buying Guide", h1: ["Buying a home in the US,", "from pre-approval to keys"],
    metaTitle: "How to Buy a House in the US: Steps, Costs and Loans (2026)",
    description: "How to buy a house in the US: the order of steps, down payment and closing costs, conventional, FHA, VA and USDA loans, 2027 loan limits and what to inspect.",
    lead: "Check your credit, get pre-approved by more than one lender, then make an offer with inspection, appraisal and financing protection. Expect to pay closing costs on top of your down payment.",
    stats: [["Average 30-year fixed rate", "7.15%", "Freddie Mac, December 17, 2026"], ["2027 conforming loan limit", "$855,400", "one-unit home in most counties"], ["Median home value", "$371,100", "United States, 2025"]],
    sections: [
      { id: "steps", title: "What are the steps to buy a house?", nav: "The steps", blocks: [
        { ol: [
          "**Check your credit reports.** They are free at [AnnualCreditReport.com](https://www.annualcreditreport.com/). Fix mistakes first, because a better score can lower your rate.",
          "**Set a monthly limit.** Include property tax, insurance, HOA dues and repairs. The [affordability calculator](/calculators/affordability) starts from your income.",
          "**Get pre-approved by two or three lenders.** Ask each for a Loan Estimate on the same day, so you can compare the same standard form line by line.",
          "**Choose an agent and agree the fee in writing.** You now sign an agreement that states what your agent is paid before you tour homes with them. The fee is negotiable.",
          "**Make an offer.** Keep the inspection, appraisal and financing contingencies unless you can truly afford to lose your [earnest money](/blog/home-buying/what-is-earnest-money).",
          "**Inspect.** Hire your own inspector and go along. Add a sewer, roof, radon or termite check where the home or area calls for it.",
          "**Close.** Your lender must send the Closing Disclosure at least three business days before closing. Compare it with your Loan Estimate, do a final walkthrough, then sign.",
        ] },
      ] },
      { id: "loans", title: "Which loan fits you?", nav: "Loan types", blocks: [
        { table: { head: ["Loan", "Lowest down payment", "Good to know"], rows: [["Conventional", "3% for some buyers", "Mortgage insurance applies below 20% down and can be removed later"], ["FHA", "3.5% with a 580 score", "Easier credit rules, but mortgage insurance often lasts the life of the loan"], ["VA", "0%", "For eligible service members, veterans and some surviving spouses; usually a funding fee"], ["USDA", "0%", "For eligible rural areas, with income limits"]] } },
        { p: "A loan above **$855,400** in most counties in 2027 is a jumbo loan, with stricter rules. Some expensive areas have a higher limit, up to $1,283,100. Denver County, for example, is $862,500." },
      ] },
      { id: "cost", title: "How much cash do you need?", nav: "Cash you need", blocks: [
        { p: "Closing costs often run from about 2% to 5% of the price, apart from the down payment. They include the lender's fees, appraisal, title search and insurance, recording charges, prepaid taxes and insurance, and any transfer tax your state charges. See [closing costs for buyers](/blog/mortgages/closing-costs-for-buyers)." },
        { p: "Example: on a $371,100 home with 10% down, you would borrow $333,990. At 7.15% for 30 years, principal and interest is about **$2,256 a month**. Tax, insurance and mortgage insurance are added to that." },
        { tip: "Ask the seller for a credit towards closing costs when a home has been listed for a while. It can help more than a small price cut, because it lowers the cash you need on day one." },
      ] },
      { id: "mistakes", title: "What should you watch out for?", nav: "Mistakes to avoid", blocks: [
        { ul: ["Looking at the price and forgetting the tax. A home in Austin and one in Phoenix with the same price can have very different tax bills. Compare them in our [city guides](/top-usa-cities).", "Getting an insurance quote too late. In areas with storms, hail or wildfire it can change what you can afford.", "Opening a new credit card or financing a car before closing.", "Wiring money using instructions from an email. Call the title company on a number you already have."] },
      ] },
    ],
    faqs: [
      { q: "How much down payment do I need to buy a house?", a: "Some conventional loans start at 3%, FHA at 3.5%, and VA and USDA loans can need nothing down if you qualify. With less than 20% down on a conventional loan you usually pay mortgage insurance." },
      { q: "What is the average mortgage rate now?", a: "Freddie Mac's 30-year fixed average was 7.15% on December 17, 2026. Your own rate depends on your credit, down payment and lender." },
      { q: "How much are closing costs?", a: "Often about 2% to 5% of the price. Your Loan Estimate lists them, and the Closing Disclosure gives the final amount at least three business days before closing." },
      { q: "What is the conforming loan limit for 2027?", a: "$855,400 for a one-unit home in most of the country, up $22,650 from 2026. High-cost areas can go up to $1,283,100." },
    ],
    sources: [PMMS, FHFA, CFPB, ACS],
    related: [["First-time homebuyer guide", "Programs, credit and savings in detail.", "/blog/home-buying/first-time-homebuyer-guide-2026"], ["Mortgage rates explained", "What moves rates and when to pay points.", "/blog/mortgages/mortgage-rates-explained"], ["Home inspection checklist", "What to look at, room by room.", "/blog/home-buying/home-inspection-checklist"], ["What is earnest money?", "Typical amounts and when you get it back.", "/blog/home-buying/what-is-earnest-money"]],
  },
  selling: {
    title: "Home Selling Guide", h1: ["Selling your home,", "without leaving money behind"],
    metaTitle: "How to Sell a House in the US: Price, Fees and Taxes (2026)",
    description: "How to sell a house in the US: pricing from comparable sales, disclosures, agent fees after the 2024 rule change, comparing offers and the IRS home sale exclusion.",
    lead: "Price from recent comparable sales, disclose what you know, and compare offers on certainty as well as price. Many sellers owe no federal tax, because up to $250,000 of gain can be excluded.",
    stats: [["Gain you can exclude", "$250,000", "or $500,000 on a joint return, if you qualify"], ["Time lived in the home", "2 of 5 years", "before the sale, for the full exclusion"], ["Agent commission", "Negotiable", "there is no standard or legal rate"]],
    sections: [
      { id: "price", title: "How do you price a house to sell?", nav: "Pricing", blocks: [
        { p: "Use homes that closed in the last three to six months, are close by, and match yours in size, age and condition. Active listings show what sellers hope for; closed sales show what buyers paid. Ask each agent you interview to walk you through the sales behind their number." },
        { p: "Higher mortgage rates have thinned out buyers. In that kind of market a home that starts too high often ends up selling for less, because buyers assume something is wrong when the price keeps dropping." },
      ] },
      { id: "prepare", title: "What should you do before listing?", nav: "Before you list", blocks: [
        { ul: ["Fix the small things buyers notice first: leaks, sticking doors, lights and paint.", "Clear out closets and surfaces so rooms look their real size.", "Gather permits, warranties, the survey, HOA documents and a year of utility bills.", "Fill in the state disclosure form honestly. Rules vary, but hiding a known defect is one of the most common reasons sellers are sued.", "For homes built before 1978, federal law requires a lead-based paint disclosure."] },
      ] },
      { id: "fees", title: "What does it cost to sell?", nav: "Selling costs", blocks: [
        { p: "The largest cost is usually commission. Since August 2024, offers to pay a buyer's agent no longer appear on the MLS run by Realtor associations, and buyers agree their own agent's fee in writing. You can still offer to help with it, and buyers may ask you to in their offer. See [who pays the buyer's agent](/blog/home-buying/who-pays-buyer-agent-commission)." },
        { p: "Plan for title and escrow fees, any transfer tax, prorated property tax, and the payoff of your mortgage. Transfer tax depends on the state: Georgia charges about $1 per $1,000, Tennessee 37 cents per $100, and Texas has none." },
      ] },
      { id: "offers", title: "Which offer should you accept?", nav: "Comparing offers", blocks: [
        { ol: ["Look at what you keep after credits and repairs, not only the price.", "Check how strong the financing is. Ask the agent to call the lender.", "Read the contingencies and their deadlines.", "Match the closing date to your own move.", "Reply in writing, and set a deadline when you have several offers."] },
        { tip: "If the appraisal comes in low, you can lower the price, split the gap with the buyer, or ask the lender to review it with better comparable sales." },
      ] },
      { id: "tax", title: "Will you owe tax when you sell?", nav: "Taxes", blocks: [
        { p: "You may exclude up to **$250,000** of gain, or **$500,000** on a joint return, if you owned the home and lived in it as your main home for at least two of the five years before the sale. In general you can use the exclusion once every two years." },
        { p: "Gain is the sale price less selling costs, what you paid and the improvements you made. Keep receipts for improvements. If you receive a Form 1099-S, report the sale even when no tax is due." },
      ] },
    ],
    faqs: [
      { q: "Do I pay taxes when I sell my house?", a: "Often not. You can exclude up to $250,000 of gain, or $500,000 on a joint return, if you owned and lived in the home for two of the last five years." },
      { q: "Who pays the buyer's agent now?", a: "It is negotiable. Buyers sign a written agreement with their own agent, and they can ask the seller to cover some or all of the fee as part of the offer." },
      { q: "What do I have to disclose when selling?", a: "State rules differ, but in most states you must disclose known problems. Homes built before 1978 also need a federal lead-based paint disclosure." },
      { q: "Should I repair or sell as is?", a: "Get quotes first. Cheap, visible repairs usually pay off, while large projects often do not return their full cost. Selling as is does not remove your duty to disclose." },
    ],
    sources: [IRS701, ["EPA: lead-based paint disclosure", "https://www.epa.gov/lead/lead-based-paint-disclosure-rule-section-1018-title-x"], ["Georgia Department of Revenue: transfer tax", "https://dor.georgia.gov/real-estate-transfer-tax"], ["National Association of REALTORS: consumer guide", "https://www.nar.realtor/the-facts"]],
    related: [["How to stage a home", "Room-by-room changes that cost little.", "/blog/home-selling/how-to-stage-home-for-sale"], ["Housing market outlook", "Sales, prices and rates to watch.", "/blog/property-market/us-housing-market-outlook-2026"]],
  },
  renting: {
    title: "Renting Guide", h1: ["Renting in the US:", "costs, leases and rights"],
    metaTitle: "Renting in the US 2026: Costs, Lease Terms and Tenant Rights",
    description: "Renting an apartment or house in the US: how landlords screen you, what to read in a lease, deposit limits in seven states, fair housing law and rental scams.",
    lead: "Know your total monthly cost, read the lease before you pay, and record the home's condition on day one. Deposit and eviction rules are set by each state, so always check yours.",
    stats: [["Median US rent, 2025", "$1,557 a month", "including utilities, Census Bureau"], ["Typical share of income", "30.9%", "spent on rent and utilities"], ["Deposit and eviction rules", "State law", "no single national rule"]],
    sections: [
      { id: "budget", title: "How much rent can you afford?", nav: "Your budget", blocks: [
        { p: "Many landlords look for income of about three times the rent. That is their rule, not a safe limit for you. Add electricity, water, internet, parking, renters insurance and pet fees, then check what is left." },
        { p: "To see how cities compare, look at the official rent by number of bedrooms in our [city guides](/top-usa-cities)." },
      ] },
      { id: "apply", title: "What will a landlord check?", nav: "Applying", blocks: [
        { ul: ["Pay stubs or an offer letter, a photo ID, and contact details for past landlords.", "Your credit and rental history. If you are turned down because of a screening report, you have the right to be told which company supplied it and to get a free copy.", "Fees. Ask for the full list before you apply, because application, administration and parking charges can add up."] },
        { p: "Federal fair housing law bans discrimination because of race, color, religion, sex, disability, family status or national origin. Many states and cities protect more groups. You can file a complaint with HUD." },
      ] },
      { id: "lease", title: "What should you read in the lease?", nav: "The lease", blocks: [
        { ol: ["The total due each month, the due date, and the late fee.", "How the lease ends. Some renew by themselves unless you give notice 30 to 60 days ahead.", "What it costs to leave early, and whether you may sublet.", "Who handles repairs, pests and lawn care, and how to report a problem.", "When the landlord may enter, and how much notice you get.", "Any rule about guests, pets or working from home that would affect you."] },
        { tip: "A promise that is not in writing is hard to prove. If the manager says the carpet will be replaced, ask for one line in the lease that says so." },
      ] },
      { id: "deposit", title: "How much deposit can a landlord take?", nav: "Deposits by state", blocks: [
        { table: { head: ["State", "Most a landlord can take", "Returned or itemized within"], rows: [["Texas", "No state limit", "30 days"], ["Florida", "No state limit", "15 days, or 30 to send a claim"], ["Georgia", "2 months' rent", "30 days"], ["Colorado", "2 months' rent", "30 days, or up to 60 in the lease"], ["North Carolina", "2 months' rent on a yearly lease", "30 days, or 60 for a final list"], ["Arizona", "1.5 months' rent", "14 business days after you ask"], ["Tennessee", "No state limit", "Check the lease and state law"]], note: "These are the states in our city guides. Local rules can add to them." } },
        { p: "Photograph every room on the day you move in and the day you leave, and email the pictures to the landlord. Give your forwarding address in writing, because some states require it before a refund is due." },
      ] },
      { id: "scams", title: "How do you spot a rental scam?", nav: "Scams", blocks: [
        { ul: ["The rent is far below everything similar nearby.", "The owner is away and wants a deposit before you see inside.", "You are asked to pay by wire, gift card or cryptocurrency.", "The same photos appear in a listing for sale or under another name."] },
        { p: "Search the address, compare the owner with county property records, and never pay before you have seen the home and signed a lease. Report scams at [reportfraud.ftc.gov](https://reportfraud.ftc.gov/)." },
      ] },
    ],
    faqs: [
      { q: "What is the average rent in the US?", a: "Median gross rent, which includes utilities, was $1,557 a month in 2025, according to the Census Bureau." },
      { q: "Can a landlord keep my security deposit?", a: "Only for reasons your state allows, such as unpaid rent or damage beyond normal wear. Most states require a written list of deductions by a set deadline." },
      { q: "How much notice do I have to give before moving out?", a: "Your lease decides, often 30 to 60 days. Month-to-month notice is set by state law. Check whether the lease renews by itself." },
      { q: "Can a landlord refuse to rent to families with children?", a: "In general no. Family status is protected under the federal Fair Housing Act, with a limited exception for qualified housing for older people." },
    ],
    sources: [ACS, FAIR, ["Texas Property Code, Chapter 92", "https://statutes.capitol.texas.gov/Docs/PR/htm/PR.92.htm"], ["Colorado Division of Real Estate: HB25-1249", "https://dre.colorado.gov/hb25-1249-summary"], ["Arizona Revised Statutes 33-1321", "https://www.azleg.gov/ars/33/01321.htm"], ["FTC: rental listing scams", "https://consumer.ftc.gov/articles/rental-listing-scams"]],
    related: [["Renters' rights by state", "Deposits, notice and rent caps compared.", "/blog/renting/renters-rights-by-state"], ["Moving to another state", "A checklist for the weeks before you go.", "/blog/moving-house/moving-checklist-interstate"]],
  },
  investing: {
    title: "Property Investing Guide", h1: ["Rental property investing,", "with honest numbers"],
    metaTitle: "Rental Property Investing in the US 2026: Cash Flow and Taxes",
    description: "US rental property investing: how to work out cash flow and cap rate at today's 7% rates, loan requirements, depreciation, 1031 exchanges and landlord duties.",
    lead: "Buy only if the rent covers every cost at today's rates, with room for repairs and empty months. At around 7% interest many homes do not, so run the numbers before you fall for the property.",
    stats: [["Average 30-year rate", "7.15%", "for owner-occupied loans; investor loans usually cost more"], ["Depreciation period", "27.5 years", "residential rental buildings"], ["Typical down payment", "15% to 25%", "on an investment property"]],
    sections: [
      { id: "numbers", title: "How do you tell if a rental makes money?", nav: "The numbers", blocks: [
        { p: "Work out two figures. **Cap rate** is yearly rent minus running costs, divided by the price. **Cash flow** is what is left after the mortgage too." },
        { table: { head: ["Example: $300,000 home, 25% down", "A year"], rows: [["Rent at $2,200 a month, with one empty month", "$24,200"], ["Tax, insurance, repairs and management", "-$9,000"], ["Net operating income", "$15,200, a 5.1% cap rate"], ["Mortgage on $225,000 at 7.5%", "-$18,879"], ["Cash flow", "**-$3,679**"]], note: "An example we made up to show the method. It is not a forecast for any market." } },
        { p: "The example loses money every month. That is common at current rates, and it is why the price you pay matters most. Test a real listing in the [ROI calculator](/calculators/roi)." },
      ] },
      { id: "strategy", title: "Which way of investing suits you?", nav: "Strategies", blocks: [
        { cards: [["House hacking", "Live in one unit or room and rent out the rest. You may qualify for a lower owner-occupied down payment."], ["Buy and hold", "Rent it out for years. Depends on steady tenants, careful screening and a repair fund."], ["Fix and flip", "Buy, repair and sell. Profit can vanish with a delay, and short-term gains are taxed as ordinary income."], ["REITs", "Shares in companies that own property. No tenants or repairs, and you can sell on any trading day, but prices move with the market."]] },
      ] },
      { id: "tax", title: "How are rentals taxed?", nav: "Taxes", blocks: [
        { ul: ["You report rent as income, and can deduct ordinary costs such as mortgage interest, property tax, insurance, repairs and management.", "You depreciate the building, but not the land, over 27.5 years. This lowers taxable income now, and part of it can be taxed when you sell.", "A **1031 exchange** can defer tax if you swap one investment property for another. You have 45 days to name the replacement and 180 days to close, and it does not cover your own home.", "Limits on passive losses may stop you from using a rental loss against your salary. Ask a CPA before you rely on one."] },
      ] },
      { id: "duties", title: "What are your duties as a landlord?", nav: "Landlord duties", blocks: [
        { ul: ["Follow fair housing law in adverts, screening and house rules.", "Keep the home safe and fit to live in, and repair it in the time your state sets.", "Handle deposits by the book. In several states you lose the right to keep any of it if you miss the deadline.", "Check city rules on rental registration and short-term lets before you buy.", "Use landlord insurance. A normal homeowners policy may not cover a rented home."] },
      ] },
      { id: "market", title: "How do you choose a market?", nav: "Choosing a market", blocks: [
        { p: "Compare rent with price, then look at property tax, insurance, population change and local landlord rules. Our [city guides](/top-usa-cities) give Census figures for eight cities on the same basis, so you can put them side by side. A growing city is not automatically a good buy: if prices have already risen, the rent may not cover the loan." },
      ] },
    ],
    faqs: [
      { q: "What is a good cap rate for a rental property?", a: "There is no single right number. Compare it with your mortgage rate: when the cap rate is lower than the rate you borrow at, the loan reduces your cash flow." },
      { q: "How much down payment do I need for an investment property?", a: "Many lenders ask for 15% to 25%, with a higher rate than on a home you live in. A home with up to four units that you live in may qualify for less." },
      { q: "How does depreciation work on a rental?", a: "You deduct the cost of the building, not the land, over 27.5 years. When you sell, some of that benefit can be taxed back." },
      { q: "What are the deadlines for a 1031 exchange?", a: "You must identify the replacement property within 45 days of the sale and complete the purchase within 180 days." },
    ],
    sources: [IRS414, ["IRS Publication 527: residential rental property", "https://www.irs.gov/publications/p527"], ["IRS: like-kind exchanges", "https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips"], PMMS, FAIR],
    related: [["Real estate ROI strategies", "More worked examples.", "/blog/property-investing/real-estate-roi-strategies"], ["Property tax deductions", "What you can deduct on a federal return.", "/blog/property-laws-taxes/property-tax-deductions-guide"]],
  },
};

export const getAdvisorPage = (slug) => advisorPages[slug] || null;
