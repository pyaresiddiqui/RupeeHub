import type { Metadata } from "next";
import { Layers } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SolutionCard } from "@/components/ui/SolutionCard";
import { Reveal } from "@/components/ui/Reveal";
import { PartnerCTA } from "@/components/home/PartnerCTA";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { solutions } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Fintech Solutions",
  description:
    "Explore PayConnect's payment and financial technology solutions — from payment gateway and UPI to collection, integration and enterprise payment technology.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Solutions", url: "/solutions" },
        ]}
      />
      <PageHero
        eyebrow="Solutions"
        icon={Layers}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Solutions", href: "/solutions" },
        ]}
        title="Payment technology, built around your business"
        description="A growing suite of payment and financial technology capabilities. Each is designed to be activated, tailored or scaled as your business needs evolve."
      />

      <Section tone="paper" spacing="lg">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, i) => (
            <Reveal key={solution.slug} delay={(i % 3) * 0.05}>
              <SolutionCard solution={solution} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-slate">
          <strong className="font-medium text-ink">A note on our offering:</strong> The categories
          above represent the direction of PayConnect&apos;s services and its capacity for growth.
          Specific services are confirmed with each business based on requirements, agreements and
          applicable permissions.
        </Reveal>
      </Section>

      <PartnerCTA />
    </>
  );
}
