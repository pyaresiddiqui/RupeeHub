import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { Reveal } from "@/components/ui/Reveal";
import { industries } from "@/lib/industries";

export function IndustriesSection() {
  const featured = industries.slice(0, 8);

  return (
    <Section id="industries" tone="lavender" spacing="lg">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Industries"
          title="Shaped for the sectors you work in"
          description="Different industries move money differently. We focus on the practical realities of each — from online checkout to multi-outlet collections."
          className="max-w-xl"
        />
        <Reveal>
          <Link href="/industries" className="link-accent whitespace-nowrap">
            All industries
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((industry, i) => (
          <Reveal key={industry.slug} delay={(i % 4) * 0.05}>
            <IndustryCard industry={industry} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
