import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck, Lock } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { SolutionCard } from "@/components/ui/SolutionCard";
import { Reveal } from "@/components/ui/Reveal";
import { solutions } from "@/lib/solutions";

export function SolutionsGrid() {
  const featured = solutions[0]; // Payment Gateway
  const rest = solutions.slice(1, 5);

  return (
    <Section id="solutions" tone="ice" spacing="lg">
      {/* Split header */}
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow">Solutions</span>
          <Reveal>
            <h2 className="mt-5 max-w-xl text-balance text-[2rem] font-semibold leading-[1.12] tracking-tightest text-ink sm:text-[2.5rem]">
              A financial technology toolkit, built to be activated as you grow.
            </h2>
          </Reveal>
        </div>
        <Reveal>
          <Button href="/solutions" icon={ArrowRight} className="whitespace-nowrap">
            Explore Solutions
          </Button>
        </Reveal>
      </div>

      {/* Feature row — image-led block + illustrative checkout preview */}
      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        {/* Featured solution over photography */}
        <Reveal>
          <Link
            href={featured.hasPage ? `/solutions/${featured.slug}` : "/solutions"}
            className="group relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-2xl border border-line shadow-sm"
          >
            <Image
              src="/images/card-terminal.jpg"
              alt="Accepting a card payment"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/10" />
            <div className="relative p-7 sm:p-8">
              <span className="text-[0.7rem] font-semibold uppercase tracking-eyebrow text-cobalt-200">
                Featured
              </span>
              <h3 className="mt-2 flex items-center gap-2 text-xl font-semibold text-white sm:text-2xl">
                {featured.title}
                <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">{featured.summary}</p>
            </div>
          </Link>
        </Reveal>

        {/* Illustrative checkout preview */}
        <Reveal delay={0.05}>
          <div className="flex h-full flex-col justify-center rounded-2xl border border-line bg-paper p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between">
              <span className="text-[0.7rem] font-semibold uppercase tracking-eyebrow text-cobalt-600">
                Checkout preview
              </span>
              <span className="text-[0.62rem] uppercase tracking-eyebrow text-muted">Illustrative</span>
            </div>

            <div className="mt-5 rounded-xl border border-line bg-canvas p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate">Amount payable</span>
                <span className="text-lg font-semibold text-ink">₹ 1,499.00</span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {["Card", "UPI", "Wallet"].map((m, i) => (
                  <span
                    key={m}
                    className={
                      "rounded-lg border py-2 text-center text-xs font-medium " +
                      (i === 0
                        ? "border-cobalt-600 bg-cobalt-50 text-cobalt-700"
                        : "border-line bg-paper text-slate")
                    }
                  >
                    {m}
                  </span>
                ))}
              </div>

              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2 rounded-lg border border-line bg-paper px-3 py-2.5 text-xs text-muted">
                  <Lock className="h-3.5 w-3.5 text-slate-light" />
                  <span className="font-mono tracking-widest">4242 4242 4242 4242</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-line bg-paper px-3 py-2.5 text-xs text-muted">MM / YY</div>
                  <div className="rounded-lg border border-line bg-paper px-3 py-2.5 text-xs text-muted">CVV</div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-cobalt-600 py-2.5 text-sm font-semibold text-white">
                <ShieldCheck className="h-4 w-4" strokeWidth={2} />
                Pay securely
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate">
              A clean, familiar checkout across cards, UPI, net banking and wallets — designed for
              conversion and clarity.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Remaining solutions */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rest.map((solution, i) => (
          <Reveal key={solution.slug} delay={(i % 4) * 0.05}>
            <SolutionCard solution={solution} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
