import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Industry } from "@/lib/industries";
import { cn } from "@/lib/cn";

/** Professional photography per sector (Unsplash, free for commercial use). */
const industryImage: Record<string, string> = {
  ecommerce: "/images/ecommerce.jpg",
  retail: "/images/retail.jpg",
  startups: "/images/startups.jpg",
  education: "/images/education.jpg",
  healthcare: "/images/healthcare.jpg",
  travel: "/images/travel.jpg",
  "professional-services": "/images/professional-services.jpg",
  "smes-enterprises": "/images/sme.jpg",
};

export function IndustryCard({ industry }: { industry: Industry }) {
  const Icon = industry.icon;
  const interactive = industry.hasPage;
  const href = industry.hasPage ? `/industries/${industry.slug}` : undefined;
  const img = industryImage[industry.slug] ?? "/images/global-network.jpg";

  const inner = (
    <>
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={img}
          alt={industry.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
        <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/15 text-white backdrop-blur-sm">
          <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
        </span>
        <h3 className="absolute inset-x-4 bottom-3 flex items-center justify-between text-[1.02rem] font-semibold text-white">
          {industry.title}
          {interactive && (
            <ArrowUpRight className="h-4.5 w-4.5 shrink-0 text-white/80 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          )}
        </h3>
      </div>
      {/* Caption */}
      <p className="flex-1 bg-paper p-5 text-sm leading-relaxed text-slate">{industry.summary}</p>
    </>
  );

  const classes = cn(
    "group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-paper shadow-sm transition-all duration-300",
    interactive && "hover:-translate-y-1 hover:shadow-lg"
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }
  return <div className={classes}>{inner}</div>;
}
