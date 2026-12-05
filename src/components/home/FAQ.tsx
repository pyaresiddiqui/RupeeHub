import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/lib/faq";

export function FAQ() {
  return (
    <Section id="faq" tone="paper" spacing="lg" divider>
      <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered"
            description="A few common questions about PayConnect and how we work with businesses."
          />
          <Reveal className="mt-6">
            <Link href="/contact" className="link-accent">
              Still have a question? Contact us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <Reveal>
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </Section>
  );
}
