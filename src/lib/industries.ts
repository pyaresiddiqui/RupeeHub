/**
 * Industries PayConnect focuses on. Entries with `hasPage: true` have a
 * dedicated detail route; the rest render as cards on the industries index.
 */

import type { LucideIcon } from "lucide-react";
import {
  ShoppingCart,
  Store,
  GraduationCap,
  HeartPulse,
  Plane,
  Rocket,
  Briefcase,
  Building2,
} from "lucide-react";

export type Industry = {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  hasPage: boolean;
  // Detail-page content (used when hasPage is true).
  headline?: string;
  overview?: string;
  needs?: string[];
  howWeHelp?: { title: string; description: string }[];
};

export const industries: Industry[] = [
  {
    slug: "ecommerce",
    title: "E-commerce",
    icon: ShoppingCart,
    summary:
      "Checkout experiences and payment flows built for online stores that need speed and reliability.",
    hasPage: true,
    headline: "Payment experiences built for online stores",
    overview:
      "Online stores live and die by checkout. PayConnect focuses on payment experiences that feel fast and familiar to shoppers, while giving store owners organised visibility into every order and payment.",
    needs: [
      "A smooth, mobile-first checkout that reduces drop-off",
      "Support for the payment methods shoppers expect",
      "Clear visibility into orders and payments",
      "Integration that fits your storefront and tools",
    ],
    howWeHelp: [
      { title: "Checkout that converts", description: "Streamlined payment flows designed to keep shoppers moving to completion." },
      { title: "Familiar payment methods", description: "Support for the cards, UPI and wallets customers already use." },
      { title: "Organised order visibility", description: "Keep payment and order activity structured and easy to review." },
      { title: "Storefront integration", description: "Connect payments to the platform and tools your store runs on." },
    ],
  },
  {
    slug: "retail",
    title: "Retail & Wholesale",
    icon: Store,
    summary:
      "Acceptance and collection tools for in-store sales, distributors and multi-outlet operations.",
    hasPage: true,
    headline: "Payments for retail and wholesale operations",
    overview:
      "Retail and wholesale businesses juggle in-store sales, distributor payments and multiple outlets. PayConnect focuses on practical acceptance and collection tools that fit these everyday realities.",
    needs: [
      "Flexible payment acceptance in-store and online",
      "Simple collection from distributors and partners",
      "Visibility across outlets and channels",
      "An approach that scales as you add locations",
    ],
    howWeHelp: [
      { title: "Flexible acceptance", description: "Accept the payment methods your customers and partners prefer." },
      { title: "Streamlined collections", description: "Collect from distributors and partners with less manual effort." },
      { title: "Multi-outlet visibility", description: "Keep an organised view across locations and channels." },
      { title: "Scalable setup", description: "Grow from one outlet to many without starting over." },
    ],
  },
  {
    slug: "startups",
    title: "Startups",
    icon: Rocket,
    summary:
      "Fast-to-integrate payment building blocks that let startups launch quickly and scale confidently.",
    hasPage: true,
    headline: "Payment building blocks for startups",
    overview:
      "Startups need to move fast without boxing themselves in. PayConnect focuses on clean, integration-friendly payment building blocks that let teams launch quickly and scale as they grow.",
    needs: [
      "Fast, developer-friendly integration",
      "Flexibility to adapt as the product evolves",
      "A foundation that scales with growth",
      "Support from a team that understands building",
    ],
    howWeHelp: [
      { title: "Quick to integrate", description: "Clear building blocks so you can go live and iterate fast." },
      { title: "Flexible by design", description: "Adapt payment flows as your product and model evolve." },
      { title: "Built to scale", description: "A foundation that grows with your user base." },
      { title: "Hands-on support", description: "Technical guidance from a team that gets startups." },
    ],
  },
  {
    slug: "education",
    title: "Education",
    icon: GraduationCap,
    summary:
      "Fee collection and recurring payment flows for schools, coaching centres and edtech platforms.",
    hasPage: false,
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    icon: HeartPulse,
    summary:
      "Payment collection for clinics, diagnostics and health platforms with an emphasis on reliability.",
    hasPage: false,
  },
  {
    slug: "travel",
    title: "Travel & Hospitality",
    icon: Plane,
    summary:
      "Booking and collection flows for travel, hospitality and experience-led businesses.",
    hasPage: false,
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    icon: Briefcase,
    summary:
      "Invoicing, payment links and collection tools for consultants, agencies and service firms.",
    hasPage: false,
  },
  {
    slug: "smes-enterprises",
    title: "SMEs & Enterprises",
    icon: Building2,
    summary:
      "Scalable, integration-ready payment technology for established businesses with growing needs.",
    hasPage: false,
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export const industryPages = industries.filter((i) => i.hasPage);
