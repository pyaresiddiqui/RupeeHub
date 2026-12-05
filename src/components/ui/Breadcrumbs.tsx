import Link from "next/link";
import { cn } from "@/lib/cn";

export type Crumb = { name: string; href: string };

export function Breadcrumbs({
  items,
  tone = "dark",
  className,
}: {
  items: Crumb[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const light = tone === "light";
  const base = light ? "text-white/50" : "text-muted";
  const active = light ? "text-white/90" : "text-ink";
  const hover = light ? "hover:text-white" : "hover:text-ink";

  return (
    <nav aria-label="Breadcrumb" className={cn("text-[0.8rem]", className)}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {last ? (
                <span className={cn("font-medium", active)} aria-current="page">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.href} className={cn("transition-colors", base, hover)}>
                    {item.name}
                  </Link>
                  <span className={base}>/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
