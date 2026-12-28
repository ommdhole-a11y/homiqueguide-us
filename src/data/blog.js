import { usPostsA } from "./blogPostsA";
import { usPostsB } from "./blogPostsB";
import { usPostsC } from "./blogPostsC";

export const blogCategories = [
  {
    slug: "home-buying",
    name: "Home Buying",
    description: "Guides, tips, and strategies for first-time and experienced home buyers across the USA.",
  },
  {
    slug: "home-selling",
    name: "Home Selling",
    description: "Maximize your home's value with expert selling advice and market insights.",
  },
  {
    slug: "renting",
    name: "Renting",
    description: "Everything you need to know about renting apartments and homes in the US.",
  },
  {
    slug: "property-investing",
    name: "Property Investing",
    description: "Build wealth through real estate with proven investment strategies.",
  },
  {
    slug: "cost-of-living",
    name: "Cost of Living",
    description: "Compare living costs across American cities to make informed relocation decisions.",
  },
  {
    slug: "moving-house",
    name: "Moving House",
    description: "Plan your move with checklists, timelines, and practical relocation tips.",
  },
  {
    slug: "city-guides",
    name: "City Guides",
    description: "In-depth guides to America's most popular cities for homebuyers and renters.",
  },
  {
    slug: "mortgages",
    name: "Mortgages",
    description: "Understand mortgage types, rates, and financing options for US homebuyers.",
  },
  {
    slug: "property-laws-taxes",
    name: "Property Laws & Taxes",
    description: "Navigate property taxes, legal requirements, and real estate regulations.",
  },
  {
    slug: "property-market",
    name: "Property Market",
    description: "Stay updated on US housing market trends, forecasts, and analysis.",
  },
];

// Full articles live in blogPostsA.js, blogPostsB.js and blogPostsC.js (rewritten December 2026).
export const blogPosts = [...usPostsA, ...usPostsB, ...usPostsC];

export function getCategoryBySlug(slug) {
  return blogCategories.find((c) => c.slug === slug);
}

export function getPostsByCategory(categorySlug) {
  return blogPosts.filter((p) => p.category === categorySlug);
}

export function getPostBySlug(categorySlug, postSlug) {
  return blogPosts.find(
    (p) => p.category === categorySlug && p.slug === postSlug
  );
}

export function getAllPostParams() {
  return blogPosts.map((post) => ({
    category: post.category,
    slug: post.slug,
  }));
}
