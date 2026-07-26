export const advisorPages = {
  index: {
    title: "Real Estate Advisor",
    description:
      "Expert guidance for every stage of your real estate journey — buying, selling, renting, or investing in the United States.",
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
          "Maximize your sale price with staging tips, pricing strategies, and market timing advice.",
        href: "/advisor/selling",
        icon: "Tag",
      },
      {
        title: "Renting",
        description:
          "Find the perfect rental, understand lease terms, and know your tenant rights.",
        href: "/advisor/renting",
        icon: "Building2",
      },
      {
        title: "Property Investing",
        description:
          "Build wealth through real estate with proven investment strategies for US markets.",
        href: "/advisor/investing",
        icon: "LineChart",
      },
    ],
  },
  buying: {
    title: "Home Buying Guide",
    description:
      "Your complete guide to purchasing a home in the United States — from saving for a down payment to getting the keys.",
    sections: [
      {
        title: "Getting Started",
        content:
          "Assess your financial readiness, check your credit score, and determine your budget before you start house hunting. Most experts recommend saving 3-20% for a down payment plus 2-5% for closing costs.",
      },
      {
        title: "Mortgage Pre-Approval",
        content:
          "Getting pre-approved shows sellers you're a serious buyer. Compare rates from multiple lenders and understand the difference between conventional, FHA, VA, and USDA loans.",
      },
      {
        title: "Finding Your Home",
        content:
          "Work with a buyer's agent who knows your target neighborhoods. Consider commute times, school districts, property taxes, and future resale value when evaluating properties.",
      },
      {
        title: "Making an Offer",
        content:
          "Your agent will help you craft a competitive offer based on comparable sales. Include contingencies for inspection, appraisal, and financing to protect your interests.",
      },
      {
        title: "Closing Process",
        content:
          "After your offer is accepted, complete the home inspection, finalize your mortgage, and review closing documents. Plan for a final walkthrough before signing.",
      },
    ],
  },
  selling: {
    title: "Home Selling Guide",
    description:
      "Sell your US home faster and for more money with our expert selling strategies and market insights.",
    sections: [
      {
        title: "Pricing Your Home",
        content:
          "Accurate pricing is the most important factor in a successful sale. Use comparable market analysis and consider current inventory levels in your area.",
      },
      {
        title: "Preparing to Sell",
        content:
          "Invest in repairs, deep cleaning, and professional staging. First impressions matter — focus on curb appeal and decluttering every room.",
      },
      {
        title: "Marketing Strategy",
        content:
          "Professional photography, virtual tours, and targeted online marketing reach the most buyers. Your listing agent should have a comprehensive marketing plan.",
      },
      {
        title: "Negotiating Offers",
        content:
          "Evaluate offers holistically — price, contingencies, closing timeline, and buyer financing all matter. Your agent will help you negotiate the best terms.",
      },
      {
        title: "Closing the Sale",
        content:
          "Once under contract, accommodate buyer inspections and appraisals. Review closing documents carefully and plan your move timeline.",
      },
    ],
  },
  renting: {
    title: "Renting Guide",
    description:
      "Everything you need to know about renting a home or apartment in the United States.",
    sections: [
      {
        title: "Finding a Rental",
        content:
          "Start your search 60-90 days before your move date. Use online platforms, local agents, and neighborhood drives to find available units in your budget.",
      },
      {
        title: "Application Process",
        content:
          "Landlords typically require proof of income (3x rent), credit check, references, and background check. Have documents ready to move quickly on desirable units.",
      },
      {
        title: "Understanding Your Lease",
        content:
          "Read your lease carefully before signing. Note rent amount, lease term, pet policies, maintenance responsibilities, and early termination clauses.",
      },
      {
        title: "Tenant Rights",
        content:
          "Know your rights regarding security deposits, repairs, privacy, and eviction protections. These vary by state — research your local tenant laws.",
      },
      {
        title: "Moving In",
        content:
          "Document the unit's condition with photos on move-in day. Set up utilities, renter's insurance, and familiarize yourself with building rules and emergency contacts.",
      },
    ],
  },
  investing: {
    title: "Property Investing Guide",
    description:
      "Build long-term wealth through real estate investment in US markets with proven strategies.",
    sections: [
      {
        title: "Investment Strategies",
        content:
          "Choose a strategy that fits your goals: buy-and-hold rentals, fix-and-flip, house hacking, or REITs. Each has different capital requirements, timelines, and risk profiles.",
      },
      {
        title: "Market Analysis",
        content:
          "Evaluate markets based on job growth, population trends, rental demand, and price-to-rent ratios. Sun Belt metros have seen strong investor activity in recent years.",
      },
      {
        title: "Financing Options",
        content:
          "Investment property loans typically require 20-25% down and charge higher interest rates. Explore conventional loans, DSCR loans, and portfolio lending options.",
      },
      {
        title: "Property Management",
        content:
          "Decide whether to self-manage or hire a property manager. Factor management fees (8-12% of rent) into your cash flow projections.",
      },
      {
        title: "Tax Benefits",
        content:
          "Real estate investors benefit from depreciation, mortgage interest deductions, and 1031 exchanges. Consult a tax professional to maximize your benefits.",
      },
    ],
  },
};

export function getAdvisorPage(slug) {
  if (!slug) return advisorPages.index;
  return advisorPages[slug] || null;
}
