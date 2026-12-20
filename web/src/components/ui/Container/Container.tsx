import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  /** Wide moments (mockups, bento) may break out to 1320 px. */
  width?: "default" | "wide";
};

export function Container({
  width = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6",
        width === "wide" ? "max-w-(--container-wide)" : "max-w-(--container)",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
