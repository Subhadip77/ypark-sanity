import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type SectionTone = "light" | "mist" | "dark";

export type SectionProps = HTMLAttributes<HTMLElement> & {
  /** Sets the tone scope; everything inside adapts through --bg, --fg and related variables. */
  tone?: SectionTone;
};

export function Section({
  tone = "light",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-tone={tone}
      className={cn(
        "relative bg-(--bg) py-(--section-y) text-(--fg)",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
