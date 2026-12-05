import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  {
    title: "Business-first approach",
    text: "We lead with your business goals and let the technology follow — not the other way around.",
  },
  {
    title: "Modern technology",
    text: "Current, well-engineered tools and practices underpin everything we build and recommend.",
  },
  {
    title: "Scalable architecture",
    text: "Solutions designed with room to grow, so they extend naturally as your needs expand.",
  },
  {
    title: "Seamless integration",
    text: "A strong focus on fitting payments cleanly into the systems you already use.",
  },
  {
    title: "Dedicated support",
    text: "Hands-on engagement through planning, integration and beyond go-live.",
  },
  {
    title: "Customer-centric & innovative",
    text: "Thoughtful experiences, shaped around the people who use them, with an eye on what's next.",
  },
];

export function WhyChoose() {
  return (
    <Section id="why-payconnect" tone="dark" spacing="lg" className="overflow-hidden">
      <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        {/* Left — sticky heading */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="inline-flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-eyebrow text-cobalt-300">
            <span className="h-px w-6 bg-cobalt-300/50" />
            Why PayConnect
          </span>
          <Reveal>
            <h2 className="mt-6 text-balance text-[2rem] font-semibold leading-[1.12] tracking-tightest text-white sm:text-[2.6rem]">
              Technology that moves business forward.
            </h2>
          </Reveal>
          <Reveal className="mt-5 max-w-sm text-[1.05rem] leading-relaxed text-white/70">
            <p>
              We combine a modern technology foundation with an innovation-focused, business-first
              mindset — and the hands-on support to make it count.
            </p>
          </Reveal>
        </div>

        {/* Right — numbered list with hairline dividers */}
        <Reveal className="border-t border-white/10">
          <dl className="grid sm:grid-cols-2">
            {reasons.map((reason, i) => (
              <div
                key={reason.title}
                className="group border-b border-white/10 py-7 transition-colors hover:bg-white/[0.03] sm:px-6 sm:[&:nth-child(odd)]:pl-0 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(even)]:border-white/10"
              >
                <dt className="flex items-baseline gap-3 text-[1.05rem] font-semibold text-white">
                  <span className="font-display text-sm font-semibold text-cobalt-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {reason.title}
                </dt>
                <dd className="mt-2 pl-7 text-sm leading-relaxed text-white/65">{reason.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
