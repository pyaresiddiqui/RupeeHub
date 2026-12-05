import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { site, footerNav } from "@/lib/site";
import { industries } from "@/lib/industries";

const year = new Date().getFullYear();
const copyrightYear = Math.max(year, 2026);

const industryLinks = industries
  .slice(0, 6)
  .map((i) => ({ label: i.title, href: i.hasPage ? `/industries/${i.slug}` : "/industries" }));

export function Footer() {
  const columns = [
    footerNav.company,
    footerNav.solutions,
    { title: "Industries", links: industryLinks },
    footerNav.legal,
  ];

  return (
    <footer className="section-navy relative overflow-hidden text-white">
      {/* top accent line */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cobalt-400/60 to-transparent"
      />
      <Container className="relative py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-6 lg:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2 lg:max-w-sm">
            <Link href="/" aria-label={`${site.name} — home`} className="inline-flex items-center gap-2.5">
              <Image
                src={site.logo.symbol}
                alt=""
                width={512}
                height={512}
                className="h-9 w-9 rounded-lg"
              />
              <span className="font-display text-[1.2rem] font-semibold tracking-tight text-white">
                PayConnect
              </span>
            </Link>
            <p className="mt-6 text-sm leading-relaxed text-white/60">{site.description}</p>

            <ul className="mt-7 space-y-3.5 text-sm">
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="group inline-flex items-center gap-3 text-white/75 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-cobalt-300" aria-hidden strokeWidth={1.75} />
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.emailHref}
                  className="group inline-flex items-center gap-3 text-white/75 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-cobalt-300" aria-hidden strokeWidth={1.75} />
                  {site.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-300" aria-hidden strokeWidth={1.75} />
                <span className="leading-relaxed">{site.address.full}</span>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[0.72rem] font-semibold uppercase tracking-eyebrow text-white/45">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={`${col.title}-${link.href}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal / business info strip */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-4 text-sm text-white/70 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-1">
              <span>
                Proprietor: <span className="text-white">{site.proprietor}</span>
              </span>
              <span className="hidden text-white/25 sm:inline">•</span>
              <span>
                GSTIN: <span className="font-mono text-white">{site.gstin}</span>
              </span>
            </div>
            {site.social.length > 0 && (
              <ul className="flex items-center gap-4">
                {site.social.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/70 transition-colors hover:text-white"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-3 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <p>© {copyrightYear} {site.name}. All Rights Reserved.</p>
            <p className="max-w-xl sm:text-right">
              PayConnect is a financial technology-focused business. Information on this website is
              provided for general purposes and does not constitute financial advice.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
