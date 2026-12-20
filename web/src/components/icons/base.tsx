import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/utils/cn";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** 20 px in lists, 24 px in tiles (doc 04, section 8). */
  size?: 20 | 24;
};

// Shared base: 24 px grid, 1.5 px stroke, round caps and joins, currentColor. No filled colour tiles.
export function IconBase({
  size = 24,
  className,
  children,
  ...props
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
}
