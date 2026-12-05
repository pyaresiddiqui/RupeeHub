import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Solution } from "@/lib/solutions";
import { cn } from "@/lib/cn";

export function SolutionCard({ solution }: { solution: Solution }) {
  const Icon = solution.icon;
  const href = solution.hasPage ? `/solutions/${solution.slug}` : "/contact";

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex h-full flex-col bg-paper p-6 transition-colors duration-200",
        "border border-line hover:border-ink/20 hover:bg-paper"
      )}
    >
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink transition-colors duration-200 group-hover:border-cobalt-600 group-hover:text-cobalt-600">
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <ArrowUpRight className="h-4.5 w-4.5 text-muted transition-all duration-200 group-hover:text-cobalt-600 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>

      <h3 className="mt-5 text-[1.05rem] font-semibold leading-snug text-ink">{solution.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{solution.summary}</p>
    </Link>
  );
}
