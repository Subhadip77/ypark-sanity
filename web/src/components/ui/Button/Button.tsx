import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "link";
export type ButtonSize = "md" | "lg";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Set on dark tones: primary becomes white with ink text (doc 04). */
  onDark?: boolean;
  loading?: boolean;
  className?: string;
  children?: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined;
  };
type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] rounded-sm transition-[background-color,color,transform,box-shadow] duration-(--duration-base) ease-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px";

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-4 text-[15px]",
  lg: "h-13 px-6 text-base",
};

function variantClass(variant: ButtonVariant, onDark: boolean) {
  if (variant === "link") {
    return "link-underline h-auto px-0 text-(--link) text-[15px] hover:text-(--link)";
  }
  if (variant === "primary") {
    return onDark
      ? "btn-sheen bg-white text-ink-900 shadow-(--shadow-sm) hover:bg-brand-50"
      : "btn-sheen bg-brand-600 text-white shadow-brand hover:bg-brand-700";
  }
  return onDark
    ? "bg-white/[0.06] text-white shadow-ring-dark hover:bg-white/[0.1]"
    : "bg-white text-ink-900 shadow-ring hover:bg-mist";
}

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    onDark = false,
    loading = false,
    className,
    children,
    ...rest
  } = props;
  const classes = cn(
    base,
    variant === "link" ? "" : sizes[size],
    variantClass(variant, onDark),
    className,
  );

  if (rest.href !== undefined) {
    const { href, ...anchorRest } = rest as ButtonAsLink;
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  const { type = "button", disabled, ...buttonRest } = rest as ButtonAsButton;
  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...buttonRest}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : null}
      {children}
    </button>
  );
}
