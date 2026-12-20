"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type SpotlightProps = {
  children: ReactNode;
  className?: string;
};

/* M8: cursor-following radial spotlight for interactive tiles (fine pointer only).
   Sets --mx and --my on the wrapper with a rAF-throttled pointer handler; the overlay class
   reads those variables. Disabled for touch and reduced motion. */
export function Spotlight({ children, className }: SpotlightProps) {
  const frame = useRef<number | null>(null);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (frame.current !== null) return;
    frame.current = window.requestAnimationFrame(() => {
      target.style.setProperty("--mx", `${x}px`);
      target.style.setProperty("--my", `${y}px`);
      frame.current = null;
    });
  }

  return (
    <div
      onPointerMove={onPointerMove}
      className={cn(
        "group relative overflow-hidden rounded-md bg-(--surface) shadow-(--surface-ring) transition-colors duration-(--duration-base) ease-standard hover:ring-1 hover:ring-brand-500/40",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="spotlight-overlay pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-(--duration-base) ease-standard group-hover:opacity-100"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
