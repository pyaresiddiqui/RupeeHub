/**
 * Central site configuration for RupeeHub.
 * All company facts live here so pages, metadata, schema and the footer
 * stay consistent. Only verified details from the business brief are used.
 */

export const site = {
  name: "RupeeHub",
  legalName: "RupeeHub",
  tagline: "Powering the Future of Digital Payments",
  description:
    "RupeeHub is a financial technology-focused business helping businesses embrace modern digital payment experiences and technology-driven financial solutions.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_IN",
  country: "India",
  foundedYear: 2025,
  proprietor: "Suraj Tulshiram Bodhak",
  gstin: "09DHUPB5986A1ZY",
  contact: {
    phone: "+91 78369 90345",
    phoneHref: "tel:+917836990345",
    email: "rupeehub31@gmail.com",
    emailHref: "mailto:rupeehub31@gmail.com",
  },
  address: {
    line1: "Cabin No. C018, B-128, First Floor",
    line2: "Sector-2, Gautam Buddha Nagar",
    city: "Noida",
    region: "Uttar Pradesh",
    postalCode: "201301",
    country: "India",
    full: "Cabin No. C018, B-128, First Floor, Sector-2, Gautam Buddha Nagar, Uttar Pradesh – 201301, India.",
  },
  logo: {
    full: "/brand/rupeehub-logo.webp",
    symbol: "/brand/rupeehub-symbol.webp",
  },
  // Social links appear only when real, official accounts are supplied.
  social: [] as { label: string; href: string }[],
} as const;

/** Google Maps embed (no API key required) built from the business address. */
export const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  "B-128, Sector 2, Noida, Gautam Buddha Nagar, Uttar Pradesh 201301, India"
)}&output=embed`;

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = NavLink & {
  children?: NavLink[];
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      {
        label: "Payment Gateway",
        href: "/solutions/payment-gateway",
        description: "Accept online payments across methods",
      },
      {
        label: "UPI Payments",
        href: "/solutions/upi-payments",
        description: "Collect instantly with UPI flows",
      },
      {
        label: "Payment Collection",
        href: "/solutions/payment-collection",
        description: "Links, reminders and reconciliation",
      },
      {
        label: "API Integration",
        href: "/solutions/api-integration",
        description: "Developer-friendly building blocks",
      },
      {
        label: "All Solutions",
        href: "/solutions",
        description: "Explore the full catalogue",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        label: "E-commerce",
        href: "/industries/ecommerce",
        description: "Checkout built for online stores",
      },
      {
        label: "Retail & Wholesale",
        href: "/industries/retail",
        description: "In-store and distributor payments",
      },
      {
        label: "Startups",
        href: "/industries/startups",
        description: "Launch fast, scale confidently",
      },
      {
        label: "All Industries",
        href: "/industries",
        description: "See every sector we focus on",
      },
    ],
  },
  {
    label: "Resources",
    href: "/#faq",
    children: [
      { label: "How It Works", href: "/#how-it-works", description: "Our 4-step engagement" },
      { label: "Why RupeeHub", href: "/#why-rupeehub", description: "What sets us apart" },
      { label: "FAQ", href: "/#faq", description: "Common questions answered" },
      { label: "Grievance & Support", href: "/grievance-redressal", description: "Raise a concern" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Approach", href: "/#how-it-works" },
      { label: "Contact Us", href: "/contact" },
      { label: "Partner With Us", href: "/partners" },
    ],
  },
  solutions: {
    title: "Solutions",
    links: [
      { label: "Payment Technology", href: "/solutions/payment-gateway" },
      { label: "Payment Integration", href: "/solutions/api-integration" },
      { label: "Merchant Solutions", href: "/solutions/payment-collection" },
      { label: "Enterprise Solutions", href: "/solutions" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Grievance / Support", href: "/grievance-redressal" },
    ],
  },
} as const;
