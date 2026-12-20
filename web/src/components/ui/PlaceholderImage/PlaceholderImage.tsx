import { cn } from "@/lib/utils/cn";

export type PlaceholderImageProps = {
  /** Planned dimensions, recorded in data attributes for the image register and QA. */
  width: number;
  height: number;
  className?: string;
  /** Decorative placeholders are hidden from assistive tech; meaningful ones get a label. */
  label?: string;
};

/* Bay-grid gradient panel used until an Owner image arrives (doc 04, section 11).
   No visible text; CI fails if this renders in production without NEXT_PUBLIC_ALLOW_PLACEHOLDERS. */
export function PlaceholderImage({
  width,
  height,
  className,
  label,
}: PlaceholderImageProps) {
  const decorative = !label;
  return (
    <div
      role={decorative ? undefined : "img"}
      aria-label={label}
      aria-hidden={decorative || undefined}
      data-placeholder="true"
      data-planned-width={width}
      data-planned-height={height}
      style={{ aspectRatio: `${width} / ${height}` }}
      className={cn(
        "relative w-full overflow-hidden rounded-lg bg-ink-800 shadow-ring",
        className,
      )}
    >
      <div aria-hidden="true" className="grain bay-grid-bg absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-br from-brand-500/25 via-transparent to-violet-500/20"
      />
    </div>
  );
}
