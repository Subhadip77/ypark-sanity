import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type PhoneFrameProps = {
  children: ReactNode;
  className?: string;
  /** Accessible name for the mock screen content; the frame itself is decorative. */
  label?: string;
};

/* Aspect 9:19.5, 8 px ink-950 bezel, radius xl, inner screen radius 28 px, dynamic-island pill,
   subtle edge highlight, soft glass reflection, shadow-lg (doc 04, section 9). */
export function PhoneFrame({
  children,
  className,
  label = "App screen mockup",
}: PhoneFrameProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative mx-auto w-full max-w-[300px] rounded-xl bg-ink-950 p-2 shadow-lg ring-1 ring-white/10",
        className,
      )}
    >
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[28px] bg-white">
        <div
          aria-hidden="true"
          className="absolute top-2.5 left-1/2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-ink-950"
        />
        <div aria-hidden="true" className="relative z-10 flex h-full flex-col">
          {children}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-linear-to-br from-white/[0.08] via-transparent to-transparent"
        />
      </div>
    </div>
  );
}
