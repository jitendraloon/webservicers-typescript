export type ServiceSlug = "business-website" | "managed-seo" | "local-listings";

export interface ServicePlan {
  name: "Standard" | "Growth" | "Enterprise";
  priceUsd: number;
  features: string[];
  popular?: boolean;
}

export interface CatalogService {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  plans: ServicePlan[];
}

export const SERVICES: CatalogService[] = [
  {
    slug: "business-website",
    name: "Business Website",
    shortName: "Website",
    category: "Presence",
    tagline: "A fast, conversion-focused website that turns visitors into customers.",
    description:
      "We design and ship a responsive marketing website with clean structure, on-page SEO, and analytics wired in from day one.",
    highlights: [
      "Responsive design across all devices",
      "Core Web Vitals tuned for speed",
      "Contact forms & lead capture",
      "Basic on-page SEO & sitemap",
    ],
    plans: [
      { name: "Standard", priceUsd: 49, features: ["5 pages", "Contact form", "Basic SEO"] },
      { name: "Growth", priceUsd: 99, features: ["15 pages", "Blog setup", "Advanced SEO"], popular: true },
      { name: "Enterprise", priceUsd: 199, features: ["Unlimited pages", "Priority support", "Custom integrations"] },
    ],
  },
  {
    slug: "managed-seo",
    name: "Managed SEO",
    shortName: "SEO",
    category: "Growth",
    tagline: "Compounding organic growth with technical and content SEO.",
    description:
      "Ongoing technical SEO, keyword targeting, and content improvements that grow qualified organic traffic month over month.",
    highlights: [
      "Technical site audit & fixes",
      "Keyword research & mapping",
      "Monthly content recommendations",
      "Rank tracking & reporting",
    ],
    plans: [
      { name: "Standard", priceUsd: 79, features: ["Site audit", "10 keywords", "Monthly report"] },
      { name: "Growth", priceUsd: 149, features: ["30 keywords", "Content plan", "Rank tracking"], popular: true },
      { name: "Enterprise", priceUsd: 299, features: ["Unlimited keywords", "Dedicated strategist", "Biweekly calls"] },
    ],
  },
  {
    slug: "local-listings",
    name: "Local Listings",
    shortName: "Local",
    category: "Presence",
    tagline: "Own the local map pack with accurate, consistent listings.",
    description:
      "We build and maintain your local listings and map presence so nearby customers find and choose you first.",
    highlights: [
      "Google Business Profile setup",
      "Citation consistency cleanup",
      "Review generation workflow",
      "Local rank tracking",
    ],
    plans: [
      { name: "Standard", priceUsd: 39, features: ["1 location", "Profile setup", "Basic citations"] },
      { name: "Growth", priceUsd: 89, features: ["5 locations", "Citation cleanup", "Review workflow"], popular: true },
      { name: "Enterprise", priceUsd: 179, features: ["Unlimited locations", "Multi-market tracking", "Priority support"] },
    ],
  },
];

export function getService(slug: string): CatalogService | undefined {
  return SERVICES.find((s) => s.slug === slug);
}