import { cloneElement, isValidElement, type ReactNode } from "react";
import { Close } from "@/components/icons";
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

type DescribableProps = {
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
};

/* Label above, helper text below, error text with an icon and aria-live so it is never colour alone.
   Tone-aware through the section scope, and wires aria-describedby/aria-invalid onto the control. */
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
  const errorId = `${id}-error`;
  const describedBy =
    [
      isValidElement<DescribableProps>(children)
        ? children.props["aria-describedby"]
        : undefined,
      hintId,
      errorId,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  const control = isValidElement<DescribableProps>(children)
    ? cloneElement(children, {
        "aria-describedby": describedBy,
        ...(error ? { "aria-invalid": true } : {}),
      })
    : children;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-small font-medium text-(--fg)">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {control}
      {hint ? (
        <p id={hintId} className="text-small text-(--fg-muted)">
          {hint}
        </p>
      ) : null}
      <p id={errorId} aria-live="polite" className="text-small text-error-fg">
        {error ? (
          <span className="inline-flex items-start gap-1.5 rounded-xs bg-error-bg px-2 py-1 text-error-fg">
            <Close
              size={20}
              className="mt-px size-4 shrink-0"
              aria-hidden="true"
            />
            {error}
          </span>
        ) : null}
      </p>
    </div>
  );
}
