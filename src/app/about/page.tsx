import type { Metadata } from "next";
import { Building2, Users, Cpu, Lightbulb, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PartnerCTA } from "@/components/home/PartnerCTA";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "PayConnect is a financial technology-focused business helping businesses embrace modern digital payment experiences and technology-driven financial solutions.",
  alternates: { canonical: "/about" },
};

const philosophy = [
  {
    icon: Users,
    title: "Customer-focused approach",
    text: "Every engagement starts with understanding the business in front of us — its goals, its constraints and the outcomes that matter.",
  },
  {
    icon: Cpu,
    title: "Technology-driven mindset",
    text: "We believe thoughtful technology, applied well, can meaningfully simplify how businesses handle payments and money movement.",
  },
  {
    icon: Lightbulb,
    title: "Thoughtful innovation",
    text: "We value practical innovation over novelty — ideas that genuinely improve the day-to-day experience of running a business.",
  },
  {
    icon: ShieldCheck,
    title: "A secure-by-design attitude",
    text: "We approach payment technology with care and responsibility, keeping security considerations central to how we design.",
  },
];

const snapshot = [
  { label: "Brand", value: site.name },
  { label: "Proprietor", value: site.proprietor },
  { label: "Focus", value: "Financial Technology Services" },
  { label: "Based in", value: "Gautam Buddha Nagar, Uttar Pradesh, India" },
  { label: "GSTIN", value: site.gstin, mono: true },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about" },
        ]}
      />
      <PageHero
        eyebrow="About PayConnect"
        icon={Building2}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "About Us", href: "/about" },
        ]}
        title="Technology that moves businesses forward."
        description="PayConnect is a financial technology-focused business committed to helping businesses embrace modern digital payment experiences and technology-driven financial solutions."
      />

      {/* Intro two-column */}
      <Section tone="paper" spacing="lg">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2 className="mt-5 max-w-xl text-balance text-[1.8rem] font-semibold leading-[1.14] tracking-tightest text-ink sm:text-[2.2rem]">
              A technology-first approach to business payments
            </h2>
            <div className="mt-6 max-w-prose space-y-4 text-[1.02rem] leading-relaxed text-slate">
              <p>
                PayConnect was founded on a simple belief: that modern businesses deserve payment
                experiences and financial technology that are clean, dependable and genuinely built
                around how they work.
              </p>
              <p>
                As a financial technology-focused business, our role is to help organisations of all
                sizes adopt digital payment experiences with confidence — understanding their needs
                first, and applying the right technology second.
              </p>
              <p>
                We care as much about the conversation and the integration as we do about the
                technology itself. That combination — business understanding plus technical focus —
                is what defines how we work.
              </p>
            </div>
          </div>

          {/* Business snapshot */}
          <Reveal>
            <div className="border border-line bg-canvas p-7">
              <h3 className="text-[0.72rem] font-semibold uppercase tracking-eyebrow text-cobalt-600">
                Business Snapshot
              </h3>
              <dl className="mt-6 divide-y divide-line">
                {snapshot.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                      {row.label}
                    </dt>
                    <dd className={`text-right text-sm font-medium text-ink ${row.mono ? "font-mono" : ""}`}>
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Philosophy */}
      <Section tone="canvas" spacing="lg" divider>
        <SectionHeading
          eyebrow="Our Philosophy"
          title="The principles behind how we work"
          description="A few ideas guide every decision we make with the businesses we serve."
          className="max-w-2xl"
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {philosophy.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={(i % 2) * 0.05}>
                <div className="h-full bg-paper p-7">
                  <Icon className="h-5 w-5 text-cobalt-600" strokeWidth={1.75} />
                  <h3 className="mt-5 text-[1.05rem] font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Vision & Mission */}
      <Section tone="paper" spacing="lg" divider>
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-2">
          <Reveal>
            <div className="h-full bg-paper p-8 sm:p-10">
              <span className="text-[0.72rem] font-semibold uppercase tracking-eyebrow text-cobalt-600">
                Our Vision
              </span>
              <p className="mt-4 text-[1.4rem] font-medium leading-snug text-ink">
                To contribute to a more connected, accessible and technology-driven business
                ecosystem.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="h-full bg-paper p-8 sm:p-10">
              <span className="text-[0.72rem] font-semibold uppercase tracking-eyebrow text-cobalt-600">
                Our Mission
              </span>
              <p className="mt-4 text-[1.4rem] font-medium leading-snug text-ink">
                To simplify digital financial experiences through reliable technology, thoughtful
                innovation and business-focused solutions.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8 max-w-prose text-sm leading-relaxed text-slate">
          <p>
            <strong className="font-medium text-ink">Looking ahead:</strong> PayConnect is building
            toward a broader financial technology platform over time. We take a deliberate,
            responsible approach — growing our capabilities in step with real business needs and the
            permissions that apply to them.
          </p>
        </Reveal>
      </Section>

      <PartnerCTA />
    </>
  );
}
