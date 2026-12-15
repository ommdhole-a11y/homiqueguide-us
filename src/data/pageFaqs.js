// FAQs shown at the bottom of each page (FaqWithGuide). Answers only state
// what the site really does; anything we cannot promise points to an official
// source or a qualified professional instead.

import { cities as CITIES } from "./cities";
import { calculators as CALCS } from "./calculators";
import { blogSite } from "./blogSite";

const usd = (n) => `$${Number(n).toLocaleString("en-US")}`;
const NOT_ADVICE = "No. Our content is general information, not financial, tax or legal advice. For your own situation, talk to a licensed lender, real estate agent, tax professional or real estate attorney.";

export const pageFaqs = {
  home: [
    { q: "What is HomiqueGuide USA?", a: "HomiqueGuide USA is a free guide to US real estate: step-by-step advice on buying, selling, renting and investing, plus calculators, city guides and housing news." },
    { q: "Does HomiqueGuide USA list homes for sale or rent?", a: "No. We do not list properties. We publish guides and tools to help you make informed decisions." },
    { q: "Is HomiqueGuide USA free?", a: "Yes. All guides, calculators and city guides are free to use." },
    { q: "Do the rules differ by state?", a: "Yes. Property taxes, closing costs, disclosure rules and tenant rights vary by state and sometimes by city, so always check local rules." },
    { q: "Is this financial advice?", a: NOT_ADVICE },
  ],
  about: [
    { q: "Who is behind HomiqueGuide USA?", a: "HomiqueGuide USA is part of HomiqueGuide, which also runs sites for India and the UK. Our US content explains real estate topics in clear, practical language." },
    { q: "Do you sell homes or take commission?", a: "No. We do not list or sell property." },
    { q: "Is HomiqueGuide USA free?", a: "Yes. All guides, calculators and city guides are free." },
    { q: "How can I contact you?", a: "Use the form or the email address on our Contact page." },
  ],
  contact: [
    { q: "How can I contact HomiqueGuide USA?", a: "Fill in the form on this page or use the email address shown above." },
    { q: "What can I contact you about?", a: "Questions or feedback about our guides and calculators, corrections, partnerships and general enquiries." },
    { q: "Can you advise on my own purchase or lease?", a: "We cannot give personal financial, tax or legal advice. For your own situation, talk to a licensed lender, real estate agent or attorney." },
    { q: "Can I list my home with you?", a: "No. HomiqueGuide USA does not list properties for sale or rent." },
  ],
  advisor: [
    { q: "What is the HomiqueGuide USA Advisor?", a: "Free step-by-step guides for buying, selling, renting and investing in US real estate." },
    { q: "Where should a first-time buyer start?", a: "Start with the Home Buying Guide, then use the Affordability and Mortgage calculators to set your budget." },
    { q: "Is the Advisor financial or legal advice?", a: NOT_ADVICE },
  ],
  calculators: (names) => [
    { q: "Which calculators are available?", a: `${names.join(", ")}.` },
    { q: "Are the calculators free?", a: "Yes. All calculators are free and you do not need to sign up." },
    { q: "Are the results exact?", a: "No. They are estimates based on the numbers you enter. Your lender, local tax assessor and your own circumstances decide the final figures." },
  ],
  blog: (cats) => [
    { q: "What does the HomiqueGuide USA blog cover?", a: `Practical guides on buying, renting and financing homes in the US, across ${cats.join(", ")}.` },
    { q: "Is the blog financial or legal advice?", a: NOT_ADVICE },
    { q: "How do I find a guide on a specific topic?", a: "Open a category on the blog page, or use the guides linked in the sidebar." },
  ],
  news: [
    { q: "What does HomiqueGuide USA News cover?", a: "US housing news on market and prices, rates and loans, policy and tax, renting, and development and infrastructure." },
    { q: "How is news different from your guides?", a: "News tells you what changed. Our guides and calculators help you decide what to do about it." },
    { q: "Is the news financial advice?", a: NOT_ADVICE },
  ],
  cities: (names) => [
    { q: "Which US cities do you cover?", a: `We have city guides for ${names.join(", ")}.` },
    { q: "Where do the median prices and rents come from?", a: "They are indicative figures to help you compare cities. Prices vary by neighborhood and home type, so check current listings and local data before you decide." },
    { q: "How do I choose the right city?", a: "Compare home prices, rents, property taxes, jobs and the neighborhoods in each city guide, then visit before you commit." },
  ],
};

export function cityFaqs(city) {
  return [
    { q: `What is the median home price in ${city.name}?`, a: `Our guide shows an indicative median of ${usd(city.medianHomePrice)}. Prices vary by neighborhood and home type, so check current listings before you decide.` },
    { q: `How much is rent in ${city.name}?`, a: `Median rent is around ${usd(city.medianRent)} a month. Rents vary by neighborhood, size and condition.` },
    { q: `What are property taxes like in ${city.name}?`, a: `Our guide uses an average rate of about ${city.avgPropertyTax}% of home value a year. Your actual bill depends on your assessed value and local rates, so check with the county assessor.` },
    { q: `Which neighborhoods in ${city.name} are popular?`, a: `Popular neighborhoods include ${city.neighborhoods.join(", ")}.` },
    { q: `Why live in ${city.name}, ${city.state}?`, a: `${city.highlights.join(". ")}.` },
  ];
}

export function advisorFaqs(page) {
  return [
    ...(page.sections || []).map((s) => ({ q: `${s.title}: what do I need to know?`, a: s.content })),
    { q: "Is this financial or legal advice?", a: NOT_ADVICE },
  ];
}

export function calculatorFaqs(calc) {
  return [
    { q: `What does the ${calc.name} do?`, a: calc.description },
    { q: `Is the ${calc.name} free?`, a: "Yes. It is free and you do not need to sign up." },
    { q: "Are the results exact?", a: "No. They are estimates based on the numbers you enter. Your lender, local tax assessor and your own circumstances decide the final figures." },
  ];
}

export function blogCategoryFaqs(category, count) {
  return [
    { q: `What will I find in ${category.name} guides?`, a: `${count} practical ${category.name.toLowerCase()} guides for US home buyers, renters, sellers and investors.` },
    { q: "Are these guides financial or legal advice?", a: NOT_ADVICE },
    { q: "How do I find a guide on another topic?", a: "Go back to the blog page and open another category." },
  ];
}

export function newsStoryFaqs(categoryName) {
  return [
    { q: "What does this news mean for me?", a: "It depends on your situation. Our Advisor guides and calculators help you work out what to do next." },
    { q: `Where can I read more ${categoryName} news?`, a: `Open the ${categoryName} category on the News page for related stories.` },
    { q: "Is this article financial advice?", a: NOT_ADVICE },
  ];
}

export const indexFaqs = {
  cities: () => pageFaqs.cities(CITIES.map((c) => c.name)),
  calculators: () => pageFaqs.calculators(CALCS.map((c) => c.name)),
  blog: () => pageFaqs.blog(blogSite.categories.map((c) => c.name.toLowerCase())),
};
