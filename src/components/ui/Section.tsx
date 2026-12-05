import { cn } from "@/lib/cn";
import { Container } from "./Container";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  /** Background treatment. */
  tone?: "canvas" | "paper" | "ice" | "lavender" | "mist" | "dark" | "none";
  /** Vertical padding scale. */
  spacing?: "sm" | "md" | "lg";
  /** Add a hairline divider at the top. */
  divider?: boolean;
  bleed?: boolean;
};

const tones: Record<NonNullable<SectionProps["tone"]>, string> = {
  canvas: "bg-canvas",
  paper: "bg-paper",
  ice: "bg-ice",
  lavender: "bg-lavender",
  mist: "bg-mist",
  dark: "section-navy text-white",
  none: "",
};

const spacings: Record<NonNullable<SectionProps["spacing"]>, string> = {
  sm: "py-14 sm:py-16",
  md: "py-16 sm:py-24",
  lg: "py-24 sm:py-32",
};

export function Section({
  children,
  className,
  containerClassName,
  id,
  tone = "canvas",
  spacing = "md",
  divider = false,
  bleed = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24",
        tones[tone],
        spacings[spacing],
        divider && "border-t border-line",
        className
      )}
    >
      {bleed ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}
