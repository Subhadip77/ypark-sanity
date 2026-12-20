import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "className"
> & {
  invalid?: boolean;
  className?: string;
};

/* Height 48, radius sm, ring shadow, label above and helper text below (Field).
   Error state uses error-fg text and ring, never colour alone. */
export function Input({ invalid = false, className, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(
        "h-12 w-full rounded-sm bg-(--surface) px-3 text-body text-(--fg) shadow-(--control-ring) transition-shadow duration-(--duration-fast) ease-standard placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-500 disabled:cursor-not-allowed disabled:opacity-60",
        invalid && "shadow-(--shadow-error)",
        className,
      )}
      {...props}
    />
  );
}
