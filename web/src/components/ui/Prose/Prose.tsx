import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type ProseProps = HTMLAttributes<HTMLDivElement>;

/* Long-form text block: max 68 characters per line, one colour, links use the tone's link token. */
export function Prose({ className, children, ...props }: ProseProps) {
  return (
    <div
      className={cn(
        "max-w-[68ch] text-(--fg) [&_a]:text-(--link) [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-8 [&_h2]:text-h2 [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:text-h3 [&_h3]:font-semibold [&_li]:mt-1 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mt-4 [&_p]:text-(--fg) [&_strong]:font-semibold [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
