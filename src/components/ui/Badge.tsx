import { cn } from "@/lib/cn";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark" | "accent";
};

export function Badge({ children, className, tone = "light" }: BadgeProps) {
  const tones = {
    light: "border-line bg-paper text-slate",
    dark: "border-white/15 bg-white/5 text-white/80",
    accent: "border-cobalt-200 bg-cobalt-50 text-cobalt-700",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-eyebrow",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
