import type { Metadata } from "next";
import { Handshake, Puzzle, Network, Rocket, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Explore technology collaborations and business opportunities with PayConnect. Submit a partnership enquiry and our team will reach out.",
  alternates: { canonical: "/partners" },
};

const opportunities = [
  {
    icon: Puzzle,
    title: "Technology collaboration",
    text: "Work with us on integrations and solutions that bring payment technology into your products.",
  },
  {
    icon: Network,
    title: "Channel & referral",
    text: "Introduce businesses in your network to PayConnect and grow together.",
  },
  {
    icon: Rocket,
    title: "Strategic opportunities",
    text: "Explore deeper, longer-term collaborations that create value for both sides.",
  },
];

const whyPartner = [
  "A business-first, collaborative approach",
  "A modern technology foundation",
  "Clear, responsive communication",
  "Room to grow the relationship over time",
];

export default function PartnersPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Partner With Us", url: "/partners" },
        ]}
      />
      <PageHero
        eyebrow="Partnerships"
        icon={Handshake}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Partner With Us", href: "/partners" },
        ]}
        title="Let's build better financial experiences together."
        description="Connect with PayConnect to explore technology collaborations and business opportunities."
      />

      <Section tone="paper" spacing="lg">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Left — opportunities */}
          <div>
            <SectionHeading eyebrow="Opportunities" title="Ways we can work together" />
            <Reveal className="mt-8 border-t border-line">
              {opportunities.map((opp) => {
                const Icon = opp.icon;
                return (
                  <div key={opp.title} className="flex gap-4 border-b border-line py-6">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-cobalt-600">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="text-[1.02rem] font-semibold text-ink">{opp.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate">{opp.text}</p>
                    </div>
                  </div>
                );
              })}
            </Reveal>

            <Reveal className="mt-8 border border-line bg-canvas p-6">
              <h3 className="text-[0.72rem] font-semibold uppercase tracking-eyebrow text-cobalt-600">
                Why partner with PayConnect
              </h3>
              <ul className="mt-4 space-y-2.5">
                {whyPartner.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-cobalt-600" strokeWidth={1.75} />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Right — form */}
          <Reveal>
            <div className="border border-line bg-canvas p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-ink">Partnership enquiry</h2>
              <p className="mt-2 text-sm text-slate">
                Share a few details and our team will get back to you to explore the fit.
              </p>
              <div className="mt-6">
                <PartnerForm />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
