import { cn } from "@/lib/utils/cn";

export type WordmarkProps = {
  href?: string;
  className?: string;
};

/* Text wordmark placeholder until the Owner supplies logo files (D-06). Never redraw the logo. */
export function Wordmark({ href = "/", className }: WordmarkProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center rounded-xs text-[1.25rem] leading-none font-semibold tracking-[-0.03em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500",
        className,
      )}
    >
      YPark
    </a>
  );
}
