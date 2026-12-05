import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    num: "01",
    title: "Understand your business",
    text: "We learn how your business works, where payments fit and what outcomes matter most.",
  },
  {
    num: "02",
    title: "Identify the right solution",
    text: "We map your needs to the right payment and technology approach — no unnecessary complexity.",
  },
  {
    num: "03",
    title: "Technology & integration",
    text: "We plan and implement the integration across your web, mobile and back-office systems.",
  },
  {
    num: "04",
    title: "Ongoing business support",
    text: "We stay engaged after launch with technical support, so your solution keeps performing.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="paper" spacing="lg">
      <div className="max-w-2xl">
        <SectionHeading
          eyebrow="How It Works"
          title="A clear path from conversation to launch"
          description="A straightforward, four-step engagement designed to stay transparent and grounded at every stage."
        />
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <Reveal key={step.num} delay={(i % 4) * 0.06}>
            <div className="group h-full bg-paper p-7 transition-colors hover:bg-canvas">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-[2.5rem] font-semibold leading-none text-line-strong transition-colors group-hover:text-cobalt-600">
                  {step.num}
                </span>
              </div>
              <h3 className="mt-6 text-[1.05rem] font-semibold text-ink">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate">{step.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
