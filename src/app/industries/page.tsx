import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { Reveal } from "@/components/ui/Reveal";
import { PartnerCTA } from "@/components/home/PartnerCTA";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { industries } from "@/lib/industries";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "PayConnect focuses on payment technology for e-commerce, retail, startups, education, healthcare, travel, professional services and enterprises.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Industries", url: "/industries" },
        ]}
      />
      <PageHero
        eyebrow="Industries We Serve"
        icon={Building2}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
        ]}
        title="Payment technology shaped for your sector"
        description="Different industries move money in different ways. We focus on the practical realities of each — from online checkout to multi-outlet collections."
      />

      <Section tone="paper" spacing="lg">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, i) => (
            <Reveal key={industry.slug} delay={(i % 4) * 0.05}>
              <IndustryCard industry={industry} />
            </Reveal>
          ))}
        </div>
      </Section>

      <PartnerCTA />
    </>
  );
}
