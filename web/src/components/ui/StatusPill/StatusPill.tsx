import { cn } from "@/lib/utils/cn";

export type ProductStatus = "live" | "coming-soon";

export type StatusPillProps = {
  status: ProductStatus;
  onDark?: boolean;
  className?: string;
};

/* Quiet pills (doc 04): live is a white pill with a 6 px green dot; coming soon is indigo, no dot.
   The product name is a separate element: "YPartner" then the pill, never "Live — YPartner". */
const LABELS: Record<ProductStatus, string> = {
  live: "Live",
  "coming-soon": "Coming soon",
};

export function StatusPill({
  status,
  onDark = false,
  className,
}: StatusPillProps) {
  const isLive = status === "live";
  const toneClass = onDark
    ? "bg-white/[0.08] text-white/80"
    : isLive
      ? "bg-white text-ink-900 shadow-ring"
      : "bg-soon-bg text-soon-fg";

  return (
    <span
      className={cn(
        "inline-flex h-[22px] shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[12.5px] leading-none font-medium whitespace-nowrap",
        toneClass,
        className,
      )}
    >
      {isLive ? <span aria-hidden="true" className="live-dot" /> : null}
      {LABELS[status]}
    </span>
  );
}
