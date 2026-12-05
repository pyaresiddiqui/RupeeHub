import { createElement } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
};

export function Container({ children, className, as: Tag = "div" }: ContainerProps) {
  return createElement(
    Tag,
    { className: cn("mx-auto w-full max-w-[1240px] container-px", className) },
    children
  );
}
