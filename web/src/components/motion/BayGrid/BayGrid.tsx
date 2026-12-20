"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils/cn";

export type BayGridProps = {
  rows?: number;
  cols?: number;
  /** Slow loop where bays fill with brand light one by one (CSS animation, 14 s). */
  loop?: boolean;
  /** Deterministic seed so server and client render the same pattern (doc 05, section 7). */
  seed?: number;
  className?: string;
};

/* Deterministic PRNG: same seed gives the same delay pattern on server and client. */
function bayDelays(rows: number, cols: number, seed: number) {
  let state = (seed * 9301 + 49297) % 233280;
  const delays: number[] = [];
  for (let i = 0; i < rows * cols; i += 1) {
    state = (state * 9301 + 49297) % 233280;
    delays.push(Math.round((state / 233280) * 120) / 10);
  }
  return delays;
}

/* The bay-grid motif (doc 04, section 10): rounded parking-bay rectangles as lines and soft fills.
   With loop on, the CSS animation only runs while the grid is on-screen and the tab is visible. */
export function BayGrid({
  rows = 4,
  cols = 6,
  loop = false,
  seed = 1,
  className,
}: BayGridProps) {
  const delays = bayDelays(rows, cols, seed);
  const cellWidth = 36;
  const cellHeight = 64;
  const gap = 10;
  const width = cols * cellWidth + (cols - 1) * gap;
  const height = rows * cellHeight + (rows - 1) * gap;
  const svgRef = useRef<SVGSVGElement>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!loop) return;
    const node = svgRef.current;
    if (!node) return;
    let inView = false;
    const update = () => setRunning(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: 0.01 },
    );
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [loop]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={cn(
        "max-w-full",
        loop && "bay-grid-loop",
        running && "is-running",
        className,
      )}
    >
      {delays.map((delay, index) => {
        const row = Math.floor(index / cols);
        const col = index % cols;
        return (
          <rect
            key={index}
            className="bay-cell"
            x={col * (cellWidth + gap)}
            y={row * (cellHeight + gap)}
            width={cellWidth}
            height={cellHeight}
            rx={8}
            stroke="currentColor"
            strokeOpacity={0.16}
            style={{ "--bay-delay": `${delay}s` } as CSSProperties}
          />
        );
      })}
    </svg>
  );
}
