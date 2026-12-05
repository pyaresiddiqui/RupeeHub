import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getIndustry, industryPages } from "@/lib/industries";
import { solutions } from "@/lib/solutions";
import { SolutionCard } from "@/components/ui/SolutionCard";

export function generateStaticParams() {
  return industryPages.map((i) => ({ slug: i.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return {
    title: `${industry.title} Payment Solutions`,
    description: industry.summary,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry || !industry.hasPage) notFound();

  const Icon = industry.icon;
  const suggested = solutions.filter((s) => s.hasPage).slice(0, 3);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Industries", url: "/industries" },
          { name: industry.title, url: `/industries/${industry.slug}` },
        ]}
      />
      <PageHero
        eyebrow="Industry"
        icon={Icon}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
          { name: industry.title, href: `/industries/${industry.slug}` },
        ]}
        title={industry.headline ?? industry.title}
        description={industry.overview ?? industry.summary}
      >
        <Button href="/contact" size="md" icon={ArrowRight}>
          Discuss your needs
        </Button>
      </PageHero>

      {/* Needs + How we help */}
      <Section tone="paper" spacing="lg">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {industry.needs && (
            <div>
              <SectionHeading
                eyebrow="What matters here"
                title={`Common priorities in ${industry.title.toLowerCase()}`}
              />
              <Reveal className="mt-8 border-t border-line">
                {industry.needs.map((need) => (
                  <div key={need} className="flex items-start gap-3 border-b border-line py-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-600" strokeWidth={1.75} />
                    <span className="text-[0.95rem] text-ink">{need}</span>
                  </div>
                ))}
              </Reveal>
            </div>
          )}

          {industry.howWeHelp && (
            <div>
              <SectionHeading eyebrow="How we help" title="Our focus for you" />
              <Reveal className="mt-8 space-y-4">
                {industry.howWeHelp.map((item) => (
                  <div key={item.title} className="border border-line bg-paper p-5">
                    <h3 className="text-[1.02rem] font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">{item.description}</p>
                  </div>
                ))}
              </Reveal>
            </div>
          )}
        </div>
      </Section>

      {/* Suggested solutions */}
      <Section tone="canvas" spacing="lg" divider>
        <SectionHeading
          eyebrow="Solutions"
          title="Capabilities that often fit this industry"
          description="A starting point — the right mix is always tailored to your specific business."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {suggested.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </div>
      </Section>
    </>
  );
}
