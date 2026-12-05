import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { BreadcrumbJsonLd, LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import { site, mapsEmbedSrc } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with PayConnect. Call +91 9893763348, email payconnect48@gmail.com, or send us a message. Based in Gautam Buddha Nagar, Uttar Pradesh, India.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <LocalBusinessJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Contact Us", url: "/contact" },
        ]}
      />
      <PageHero
        eyebrow="Contact"
        icon={MessageSquare}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Contact Us", href: "/contact" },
        ]}
        title="Let's talk about your business"
        description="Whether you have a question or you're ready to get started, our team is here to help. Reach out and we'll get back to you."
      />

      <Section tone="paper" spacing="lg">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left — contact info */}
          <div>
            <h2 className="text-xl font-semibold text-ink">Contact information</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate">
              Prefer to reach out directly? Use any of the options below.
            </p>

            <div className="mt-8 border-t border-line">
              <a
                href={site.contact.phoneHref}
                className="group flex items-center gap-4 border-b border-line py-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-cobalt-600">
                  <Phone className="h-4.5 w-4.5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">Phone</p>
                  <p className="text-[0.98rem] font-medium text-ink group-hover:text-cobalt-600">
                    {site.contact.phone}
                  </p>
                </div>
              </a>
              <a
                href={site.contact.emailHref}
                className="group flex items-center gap-4 border-b border-line py-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-cobalt-600">
                  <Mail className="h-4.5 w-4.5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">Email</p>
                  <p className="text-[0.98rem] font-medium text-ink group-hover:text-cobalt-600">
                    {site.contact.email}
                  </p>
                </div>
              </a>
              <div className="flex items-start gap-4 border-b border-line py-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-cobalt-600">
                  <MapPin className="h-4.5 w-4.5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    Office address
                  </p>
                  <address className="mt-0.5 not-italic text-sm font-medium leading-relaxed text-ink">
                    {site.address.line1},<br />
                    {site.address.line2},<br />
                    {site.address.region} – {site.address.postalCode}, {site.address.country}
                  </address>
                </div>
              </div>
              <div className="flex items-start gap-4 py-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-cobalt-600">
                  <Clock className="h-4.5 w-4.5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    Business hours
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    Monday – Saturday, 10:00 AM – 7:00 PM IST
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 border border-line bg-canvas px-5 py-4 text-sm text-slate">
              <span className="font-medium text-ink">Proprietor:</span> {site.proprietor} ·{" "}
              <span className="font-medium text-ink">GSTIN:</span>{" "}
              <span className="font-mono">{site.gstin}</span>
            </div>
          </div>

          {/* Right — form */}
          <Reveal>
            <div className="border border-line bg-canvas p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-ink">Send us a message</h2>
              <p className="mt-2 text-sm text-slate">
                Fill in the form and we&apos;ll respond as soon as we can.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Map */}
      <Section tone="canvas" spacing="md" divider>
        <Reveal>
          <div className="overflow-hidden rounded-xl border border-line">
            <div className="flex items-center gap-2 border-b border-line bg-paper px-6 py-4">
              <MapPin className="h-4 w-4 text-cobalt-600" />
              <span className="text-sm font-medium text-ink">Find us on the map</span>
            </div>
            <iframe
              title={`${site.name} location map`}
              src={mapsEmbedSrc}
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full border-0"
              allowFullScreen
            />
          </div>
        </Reveal>
      </Section>
    </>
  );
}
