import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type BrowserFrameProps = {
  children: ReactNode;
  className?: string;
  /** Shown only after the Owner confirms the real URL (doc 04). Omitted by default. */
  url?: string;
  label?: string;
};

/* YAdmin dashboard frame: 1 px ring, radius lg, neutral top bar with three neutral dots,
   optional URL pill. No traffic-light colours. */
export function BrowserFrame({
  children,
  className,
  url,
  label = "Dashboard mockup",
}: BrowserFrameProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "overflow-hidden rounded-lg bg-white shadow-md ring-1 ring-(--hairline)",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-(--hairline) bg-mist px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-slate-400/50" />
          <span className="size-2.5 rounded-full bg-slate-400/50" />
          <span className="size-2.5 rounded-full bg-slate-400/50" />
        </span>
        {url ? (
          <span className="mx-auto rounded-full bg-white px-3 py-0.5 font-mono text-micro text-slate-500 shadow-ring">
            {url}
          </span>
        ) : (
          <span aria-hidden="true" className="mx-auto h-4" />
        )}
      </div>
      <div className="p-4 text-ink-900">{children}</div>
    </div>
  );
}
