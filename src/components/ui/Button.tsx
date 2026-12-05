import Link from "next/link";
import { cn } from "@/lib/cn";
import type { LucideIcon } from "lucide-react";

type Variant = "primary" | "cobalt" | "secondary" | "ghost" | "link" | "on-dark";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 whitespace-nowrap disabled:opacity-60 disabled:pointer-events-none select-none";

const variants: Record<Variant, string> = {
  // Default premium CTA — solid midnight
  primary:
    "rounded-lg bg-ink text-white hover:bg-ink-700 shadow-xs",
  // Deliberate accent CTA — rich cobalt (used sparingly)
  cobalt: "rounded-lg bg-cobalt-600 text-white hover:bg-cobalt-700 shadow-xs",
  // Quiet outline action
  secondary:
    "rounded-lg border border-line-strong bg-paper text-ink hover:border-ink/30 hover:bg-canvas",
  ghost: "rounded-lg text-ink hover:bg-ink/5",
  // Inline text link with arrow
  link: "text-cobalt-600 hover:text-cobalt-700 font-semibold",
  // For dark sections
  "on-dark":
    "rounded-lg bg-white text-ink hover:bg-white/90 shadow-xs",
};

const sizes: Record<Size, string> = {
  sm: "text-sm px-4 py-2",
  md: "text-[0.95rem] px-5 py-2.5",
  lg: "text-base px-6 py-3",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  className?: string;
  children: React.ReactNode;
};

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type ButtonAsButton = CommonProps & {
  href?: undefined;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    icon: Icon,
    iconPosition = "right",
    className,
    children,
    ...rest
  } = props;

  const isLink = variant === "link";
  const classes = cn(base, variants[variant], !isLink && sizes[size], className);
  const content = (
    <>
      {Icon && iconPosition === "left" && <Icon className="h-[1.05em] w-[1.05em]" aria-hidden />}
      {children}
      {Icon && iconPosition === "right" && (
        <Icon
          className="h-[1.05em] w-[1.05em] transition-transform duration-200 group-hover/btn:translate-x-0.5"
          aria-hidden
        />
      )}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorRest } = rest as ButtonAsLink;
    if (external) {
      return (
        <a
          href={href}
          className={cn("group/btn", classes)}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          {...anchorRest}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cn("group/btn", classes)} {...anchorRest}>
        {content}
      </Link>
    );
  }

  return (
    <button className={cn("group/btn", classes)} {...(rest as ButtonAsButton)}>
      {content}
    </button>
  );
}
