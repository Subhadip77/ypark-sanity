import { cn } from "@/lib/utils/cn";

/* Every coded mockup carries a visible "Sample data" caption in the DOM (doc 03 and doc 04). */
export function SampleDataCaption({
  preview = false,
  className,
}: {
  preview?: boolean;
  className?: string;
}) {
  return (
    <p className={cn("text-center text-micro text-slate-500", className)}>
      {preview ? "Preview. Sample data." : "Sample data"}
    </p>
  );
}
