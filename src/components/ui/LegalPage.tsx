import { PageHero } from "./PageHero";
import { Section } from "./Section";
import { site } from "@/lib/site";

export type LegalSection = {
  heading: string;
  body: Array<string | { list: string[] }>;
};

type LegalPageProps = {
  title: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
  crumbLabel: string;
  crumbHref: string;
};

export function LegalPage({
  title,
  intro,
  lastUpdated,
  sections,
  crumbLabel,
  crumbHref,
}: LegalPageProps) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        crumbs={[
          { name: "Home", href: "/" },
          { name: crumbLabel, href: crumbHref },
        ]}
        title={title}
        description={intro}
      />

      <Section tone="paper" spacing="lg">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line pb-6 text-sm text-slate">
            <span>
              <span className="font-medium text-ink">Last updated:</span> {lastUpdated}
            </span>
            <span>
              <span className="font-medium text-ink">Entity:</span> {site.name} (Proprietor:{" "}
              {site.proprietor})
            </span>
          </div>

          <div className="space-y-10">
            {sections.map((section, i) => (
              <section key={section.heading}>
                <h2 className="flex items-baseline gap-3 text-xl font-semibold text-ink">
                  <span className="font-display text-sm font-semibold text-cobalt-600">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 sm:pl-8">
                  {section.body.map((block, j) =>
                    typeof block === "string" ? (
                      <p key={j} className="max-w-prose text-[0.95rem] leading-relaxed text-slate">
                        {block}
                      </p>
                    ) : (
                      <ul key={j} className="space-y-2">
                        {block.list.map((item, k) => (
                          <li
                            key={k}
                            className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-slate"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cobalt-600" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )
                  )}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12 border-t border-line pt-8">
            <h3 className="text-base font-semibold text-ink">Questions about this page?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate">
              For any queries regarding this document, contact us at{" "}
              <a href={site.contact.emailHref} className="font-medium text-cobalt-600 hover:underline">
                {site.contact.email}
              </a>{" "}
              or{" "}
              <a href={site.contact.phoneHref} className="font-medium text-cobalt-600 hover:underline">
                {site.contact.phone}
              </a>
              .
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              This content is provided as an editable template and should be reviewed by a
              qualified legal professional before publication to ensure it accurately reflects the
              business&apos;s practices and complies with applicable law.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
