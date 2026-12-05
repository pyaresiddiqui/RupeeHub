import { Container } from "./Container";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Reveal } from "./Reveal";
import type { LucideIcon } from "lucide-react";

type PageHeroProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  crumbs?: Crumb[];
  icon?: LucideIcon;
  children?: React.ReactNode;
  /** Optional element rendered on the right (e.g. a small visual or meta). */
  aside?: React.ReactNode;
};

/**
 * Light, editorial page header. Sits on the warm canvas with a hairline
 * baseline, generous whitespace and large display type.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  icon: Icon,
  children,
  aside,
}: PageHeroProps) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-canvas pt-32 pb-14 sm:pt-36 sm:pb-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-dots opacity-[0.5] [mask-image:radial-gradient(ellipse_70%_60%_at_80%_0%,black,transparent)]" />
      <Container className="relative">
        {crumbs && <Breadcrumbs items={crumbs} tone="dark" className="mb-8" />}
        <div className="grid items-end gap-10 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            {eyebrow && (
              <span className="inline-flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-eyebrow text-cobalt-600">
                {Icon && <Icon className="h-3.5 w-3.5" aria-hidden />}
                {eyebrow}
              </span>
            )}
            <h1 className="mt-5 max-w-3xl text-balance text-[2.4rem] font-semibold leading-[1.06] tracking-tightest text-ink sm:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-slate">
                {description}
              </p>
            )}
            {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
          </Reveal>
          {aside && (
            <Reveal className="hidden lg:block" delay={0.08}>
              {aside}
            </Reveal>
          )}
        </div>
      </Container>
    </header>
  );
}
