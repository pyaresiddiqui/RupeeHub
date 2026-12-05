import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function AboutPreview() {
  return (
    <Section id="about" tone="paper" spacing="lg">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Left — editorial statement */}
        <div>
          <span className="eyebrow">About PayConnect</span>
          <Reveal>
            <h2 className="mt-6 text-balance text-[2rem] font-semibold leading-[1.12] tracking-tightest text-ink sm:text-[2.6rem]">
              Built around your business, not a product catalogue.
            </h2>
          </Reveal>
          <Reveal className="mt-7 max-w-xl space-y-4 text-[1.05rem] leading-relaxed text-slate">
            <p>
              PayConnect is a financial technology-focused business committed to helping businesses
              embrace modern digital payment experiences and technology-driven financial solutions.
            </p>
            <p>
              We start with your business — not a product catalogue — and apply the right technology
              to simplify how you operate, with a long-term view of where you&apos;re headed.
            </p>
          </Reveal>
          <Reveal className="mt-8">
            <Link href="/about" className="link-accent">
              More about our approach
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Right — payment-moment photograph with a floating brand chip */}
        <Reveal delay={0.05} className="relative">
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-line shadow-lg">
            <Image
              src="/images/mobile-payment.jpg"
              alt="A business owner accepting a digital payment on a smartphone"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/35 via-transparent to-transparent" />
          </div>
          {/* floating chip */}
          <div className="absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3 shadow-lg sm:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cobalt-50 text-cobalt-600">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.7rem] uppercase tracking-eyebrow text-muted">Approach</span>
              <span className="block text-[0.85rem] font-semibold text-ink">Secure by design</span>
            </span>
          </div>
        </Reveal>
      </div>

      {/* Vision / Mission band */}
      <Reveal className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        <div className="bg-canvas p-7 sm:p-8">
          <span className="text-[0.72rem] font-semibold uppercase tracking-eyebrow text-cobalt-600">
            Vision
          </span>
          <p className="mt-3 text-lg font-medium leading-snug text-ink">
            To contribute to a more connected, accessible and technology-driven business ecosystem.
          </p>
        </div>
        <div className="bg-canvas p-7 sm:p-8">
          <span className="text-[0.72rem] font-semibold uppercase tracking-eyebrow text-cobalt-600">
            Mission
          </span>
          <p className="mt-3 text-lg font-medium leading-snug text-ink">
            To simplify digital financial experiences through reliable technology, thoughtful
            innovation and business-focused solutions.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
