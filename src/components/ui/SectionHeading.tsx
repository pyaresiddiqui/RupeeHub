import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
  as: Heading = "h2",
}: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <Reveal
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center mx-auto max-w-2xl" : "items-start",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "inline-flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-eyebrow",
            light ? "text-cobalt-300" : "text-cobalt-600"
          )}
        >
          <span className={cn("h-px w-6", light ? "bg-cobalt-300/50" : "bg-cobalt-600/50")} />
          {eyebrow}
        </span>
      )}
      <Heading
        className={cn(
          "mt-5 text-3xl font-semibold leading-[1.1] tracking-tightest sm:text-[2.5rem]",
          light ? "text-white" : "text-ink"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-xl text-[1.05rem] leading-relaxed",
            light ? "text-white/70" : "text-slate",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
