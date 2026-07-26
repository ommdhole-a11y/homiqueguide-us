export const mainNav = [
  { label: "Home", href: "/" },
  {
    label: "Advisor",
    href: "/advisor",
    children: [
      { label: "Home Buying", href: "/advisor/buying" },
      { label: "Home Selling", href: "/advisor/selling" },
      { label: "Renting", href: "/advisor/renting" },
      { label: "Property Investing", href: "/advisor/investing" },
    ],
  },
  { label: "Top USA Cities", href: "/top-usa-cities" },
  { label: "Properties", href: "/properties" },
  { label: "Calculators", href: "/calculators" },
  { label: "Blog", href: "/blog" },
  { label: "News & Insights", href: "/news-insights" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export const footerNav = {
  advisor: [
    { label: "Home Buying", href: "/advisor/buying" },
    { label: "Home Selling", href: "/advisor/selling" },
    { label: "Renting", href: "/advisor/renting" },
    { label: "Property Investing", href: "/advisor/investing" },
  ],
  resources: [
    { label: "Calculators", href: "/calculators" },
    { label: "Properties", href: "/properties" },
    { label: "Top USA Cities", href: "/top-usa-cities" },
    { label: "Blog", href: "/blog" },
    { label: "News & Insights", href: "/news-insights" },
  ],
  company: [
    { label: "About Us", href: "/about-us" },
    { label: "Contact Us", href: "/contact-us" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
};
