import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { SolutionsGrid } from "@/components/home/SolutionsGrid";
import { GlobalPayments } from "@/components/home/GlobalPayments";
import { HowItWorks } from "@/components/home/HowItWorks";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Technology } from "@/components/home/Technology";
import { PartnerCTA } from "@/components/home/PartnerCTA";
import { FAQ } from "@/components/home/FAQ";
import { ContactCTA } from "@/components/home/ContactCTA";
import { FaqJsonLd, LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import { faqs } from "@/lib/faq";

export const metadata: Metadata = {
  description:
    "PayConnect is an India-based financial technology business delivering modern payment experiences, payment integration and business-focused digital solutions.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd />
      <FaqJsonLd items={faqs} />
      <Hero />
      <AboutPreview />
      <SolutionsGrid />
      <GlobalPayments />
      <HowItWorks />
      <IndustriesSection />
      <WhyChoose />
      <Technology />
      <PartnerCTA />
      <FAQ />
      <ContactCTA />
    </>
  );
}
