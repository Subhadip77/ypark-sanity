import { cn } from "@/lib/utils/cn";

export type MeshBackgroundProps = {
  /** 0 to 1; scales the overlay opacity of the token-based mesh gradient. */
  intensity?: number;
  className?: string;
};

/* CSS-only light source behind dark sections (doc 04, section 4). No JavaScript, no layout cost. */
export function MeshBackground({
  intensity = 1,
  className,
}: MeshBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "mesh-hero pointer-events-none absolute inset-0",
        className,
      )}
      style={{ opacity: Math.min(Math.max(intensity, 0), 1) }}
    />
  );
}
