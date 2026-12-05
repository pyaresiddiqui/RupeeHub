import { Phone, Mail, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function ContactCTA() {
  return (
    <Section tone="lavender" spacing="lg">
      <Reveal>
        <div className="grid items-center gap-10 rounded-2xl border border-line bg-paper p-8 shadow-sm sm:p-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <span className="eyebrow">Get started</span>
            <h2 className="mt-5 text-balance text-[2rem] font-semibold leading-[1.1] tracking-tightest text-ink sm:text-[2.6rem]">
              Ready to simplify how your business handles payments?
            </h2>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-slate">
              Tell us a little about your business and our team will help you find the right
              technology approach.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg" variant="cobalt" icon={ArrowRight}>
                Get in Touch
              </Button>
              <Button href="/solutions" size="lg" variant="secondary">
                Browse Solutions
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={site.contact.phoneHref}
              className="group flex items-center gap-4 rounded-xl border border-line bg-canvas p-4 transition-colors hover:border-cobalt-200"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cobalt-50 text-cobalt-600">
                <Phone className="h-4.5 w-4.5" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block text-[0.7rem] font-semibold uppercase tracking-eyebrow text-muted">
                  Call us
                </span>
                <span className="block text-sm font-medium text-ink">{site.contact.phone}</span>
              </span>
            </a>
            <a
              href={site.contact.emailHref}
              className="group flex items-center gap-4 rounded-xl border border-line bg-canvas p-4 transition-colors hover:border-cobalt-200"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cobalt-50 text-cobalt-600">
                <Mail className="h-4.5 w-4.5" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block text-[0.7rem] font-semibold uppercase tracking-eyebrow text-muted">
                  Email us
                </span>
                <span className="block text-sm font-medium text-ink">{site.contact.email}</span>
              </span>
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
