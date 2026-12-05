import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { solutions, getSolution, solutionPages } from "@/lib/solutions";

export function generateStaticParams() {
  return solutionPages.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return {
    title: solution.title,
    description: solution.summary,
    alternates: { canonical: `/solutions/${solution.slug}` },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution || !solution.hasPage) notFound();

  const Icon = solution.icon;
  const related = solutions.filter((s) => s.hasPage && s.slug !== solution.slug).slice(0, 3);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Solutions", url: "/solutions" },
          { name: solution.title, url: `/solutions/${solution.slug}` },
        ]}
      />
      <FaqJsonLd items={solution.faqs} />

      <PageHero
        eyebrow="Solution"
        icon={Icon}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Solutions", href: "/solutions" },
          { name: solution.title, href: `/solutions/${solution.slug}` },
        ]}
        title={solution.headline}
        description={solution.overview}
      >
        <Button href="/contact" size="md" icon={ArrowRight}>
          Talk to our team
        </Button>
        <Button href="/solutions" size="md" variant="secondary">
          All solutions
        </Button>
      </PageHero>

      {/* Availability note */}
      {!solution.available && (
        <div className="border-b border-line bg-paper">
          <div className="mx-auto max-w-[1200px] px-6 py-3.5 lg:px-8">
            <p className="text-xs leading-relaxed text-muted">
              This describes a proposed capability within PayConnect&apos;s offering. Availability
              and exact scope for your business are confirmed during onboarding.
            </p>
          </div>
        </div>
      )}

      {/* Capabilities */}
      <Section tone="paper" spacing="lg">
        <SectionHeading eyebrow="Key Capabilities" title="What this solution focuses on" />
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {solution.capabilities.map((cap, i) => (
            <Reveal key={cap.title} delay={(i % 2) * 0.05}>
              <div className="h-full bg-paper p-7">
                <h3 className="text-[1.05rem] font-semibold text-ink">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{cap.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Benefits + How it works */}
      <Section tone="canvas" spacing="lg" divider>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Business Benefits" title="Why it matters" />
            <Reveal className="mt-8 border-t border-line">
              {solution.benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3 border-b border-line py-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-600" strokeWidth={1.75} />
                  <span className="text-[0.95rem] text-ink">{benefit}</span>
                </div>
              ))}
            </Reveal>
          </div>

          <div>
            <SectionHeading eyebrow="How It Works" title="From conversation to launch" />
            <Reveal className="mt-8">
              <ol className="relative space-y-7 border-l border-line pl-8">
                {solution.howItWorks.map((step, i) => (
                  <li key={step.title} className="relative">
                    <span className="absolute -left-[2.45rem] flex h-7 w-7 items-center justify-center rounded-full border border-line bg-paper text-xs font-semibold text-cobalt-600">
                      {i + 1}
                    </span>
                    <h3 className="text-[1.02rem] font-semibold text-ink">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate">{step.description}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Integrations */}
      <Section tone="paper" spacing="md" divider>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <span className="eyebrow">Integration</span>
            <h2 className="mt-5 text-2xl font-semibold text-ink">Integration possibilities</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate">
              Designed to fit into the places your business already operates.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {solution.integrations.map((integration) => (
              <span
                key={integration}
                className="inline-flex items-center rounded-full border border-line bg-canvas px-4 py-2 text-sm font-medium text-ink"
              >
                {integration}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="canvas" spacing="lg" divider>
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Questions about this solution" />
          <div className="mt-10">
            <Accordion items={solution.faqs} />
          </div>
        </div>
      </Section>

      {/* Related */}
      <Section tone="paper" spacing="lg" divider>
        <SectionHeading eyebrow="Explore More" title="Related solutions" />
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {related.map((rel) => {
            const RelIcon = rel.icon;
            return (
              <Link
                key={rel.slug}
                href={`/solutions/${rel.slug}`}
                className="group flex flex-col border border-line bg-paper p-6 transition-colors hover:border-ink/20"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink transition-colors group-hover:border-cobalt-600 group-hover:text-cobalt-600">
                    <RelIcon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-cobalt-600" />
                </div>
                <h3 className="mt-5 text-[1.02rem] font-semibold text-ink">{rel.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{rel.summary}</p>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* CTA band */}
      <Section tone="dark" spacing="lg">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="max-w-2xl text-balance text-[1.8rem] font-semibold leading-tight tracking-tightest text-white sm:text-[2.2rem]">
            Interested in {solution.title.toLowerCase()}?
          </h2>
          <Button href="/contact" size="lg" variant="on-dark" icon={ArrowRight}>
            Contact our team
          </Button>
        </div>
      </Section>
    </>
  );
}
