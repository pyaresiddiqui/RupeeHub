import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const points = [
  "Technology collaborations",
  "Channel & referral partnerships",
  "Long-term strategic opportunities",
];

export function PartnerCTA() {
  return (
    <Section tone="mist" spacing="lg">
      <Reveal>
        <div className="grid overflow-hidden rounded-2xl border border-line bg-paper shadow-sm lg:grid-cols-2">
          {/* Image side */}
          <div className="relative min-h-[260px] lg:min-h-full">
            <Image
              src="/images/partnership.jpg"
              alt="Business partners shaking hands"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent lg:bg-gradient-to-r" />
          </div>

          {/* Content side */}
          <div className="p-8 sm:p-10 lg:p-12">
            <span className="eyebrow">Partnerships</span>
            <h2 className="mt-5 text-balance text-[1.9rem] font-semibold leading-[1.12] tracking-tightest text-ink sm:text-[2.4rem]">
              Let&apos;s build something better together.
            </h2>
            <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-slate">
              Connect with PayConnect to explore technology collaborations and business
              opportunities that create value on both sides.
            </p>

            <ul className="mt-6 space-y-2.5">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cobalt-50 text-cobalt-600">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/partners" size="lg" variant="cobalt" icon={ArrowRight}>
                Become a Partner
              </Button>
              <Button href="/contact" size="lg" variant="secondary">
                Talk to Our Team
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
