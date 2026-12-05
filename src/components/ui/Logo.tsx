import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

type LogoProps = {
  variant?: "full" | "symbol";
  className?: string;
  priority?: boolean;
  href?: string | null;
};

/**
 * PayConnect brand logo. Uses the official assets in /public/brand.
 * `full` is the horizontal lockup; `symbol` is the standalone mark.
 */
export function Logo({ variant = "full", className, priority, href = "/" }: LogoProps) {
  const img =
    variant === "full" ? (
      <Image
        src={site.logo.full}
        alt={`${site.name} logo`}
        width={1000}
        height={260}
        priority={priority}
        className={cn("h-9 w-auto sm:h-10", className)}
      />
    ) : (
      <Image
        src={site.logo.symbol}
        alt={`${site.name} symbol`}
        width={512}
        height={512}
        priority={priority}
        className={cn("h-9 w-auto", className)}
      />
    );

  if (href === null) return img;

  return (
    <Link href={href} aria-label={`${site.name} — home`} className="inline-flex items-center">
      {img}
    </Link>
  );
}
