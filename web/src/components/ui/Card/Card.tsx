import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** Radius follows hierarchy: md for small cards, lg for large panels (doc 04). */
  size?: "md" | "lg";
  interactive?: boolean;
};

/* Surface panel: uses the tone scope's surface and ring tokens. At most two card styles per page. */
export function Card({
  size = "md",
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "relative bg-(--surface) text-(--fg) shadow-(--surface-ring)",
        size === "lg" ? "rounded-lg p-6" : "rounded-md p-5",
        interactive &&
          "transition-shadow duration-(--duration-base) ease-standard focus-within:shadow-md hover:shadow-md",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
