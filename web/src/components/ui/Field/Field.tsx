import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type FieldProps = {
  /** Must match the input's id. */
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

/* Label above, helper text below, error text with an icon and aria-live so it is never colour alone. */
export function Field({
  id,
  label,
  hint,
  error,
  required,
  className,
  children,
}: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-small font-medium text-ink-900">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {children}
      {hint ? (
        <p id={hintId} className="text-small text-slate-500">
          {hint}
        </p>
      ) : null}
      <p
        id={errorId}
        aria-live="polite"
        className="text-small text-error-fg empty:hidden"
      >
        {error ? (
          <span className="inline-flex items-center gap-1">
            <span aria-hidden="true">!</span>
            {error}
          </span>
        ) : null}
      </p>
    </div>
  );
}
