import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "text";
export type ButtonSize = "md" | "lg" | "xl";

const base =
  "inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400 " +
  "disabled:pointer-events-none aria-disabled:pointer-events-none";

/*
 * Class strings are written out in full so Tailwind can find them.
 * `idle` is the resting look plus its hover: variants; `hovered` is the same
 * hover look applied statically, for showing the state in documentation.
 */
const variants: Record<ButtonVariant, { idle: string; hovered: string; disabled: string }> = {
  primary: {
    idle: "bg-primary-500 text-white hover:bg-primary-600",
    hovered: "bg-primary-600 text-white",
    disabled:
      "disabled:bg-primary-100 disabled:text-primary-300 aria-disabled:bg-primary-100 aria-disabled:text-primary-300",
  },
  secondary: {
    idle: "border border-primary-500 bg-white text-primary-500 hover:bg-primary-100/50 hover:text-primary-600",
    hovered: "border border-primary-500 bg-primary-100/50 text-primary-600",
    disabled:
      "disabled:border-primary-200 disabled:text-primary-300 aria-disabled:border-primary-200 aria-disabled:text-primary-300",
  },
  tertiary: {
    idle: "border border-neutral-200 bg-white text-neutral-900 hover:border-neutral-300 hover:bg-neutral-50",
    hovered: "border border-neutral-300 bg-neutral-50 text-neutral-900",
    disabled:
      "disabled:border-neutral-100 disabled:text-neutral-300 aria-disabled:border-neutral-100 aria-disabled:text-neutral-300",
  },
  text: {
    idle: "text-primary-500 hover:text-primary-600",
    hovered: "text-primary-600",
    disabled: "disabled:text-primary-300 aria-disabled:text-primary-300",
  },
};

/** Height, radius and type per size. xl is the hero call to action on the home page. */
const sizes: Record<ButtonSize, string> = {
  md: "h-11 gap-2 rounded-md text-sm",
  lg: "h-11 gap-2 rounded-md text-base",
  xl: "h-15 gap-5 rounded-sm text-lg",
};
const paddings: Record<ButtonSize, string> = { md: "px-3", lg: "px-4", xl: "px-6" };

export function buttonStyles({
  variant = "primary",
  size = "md",
  forceHover = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Renders the hover look without hovering. For documentation only. */
  forceHover?: boolean;
  className?: string;
}) {
  const v = variants[variant];
  return cn(
    base,
    forceHover ? v.hovered : v.idle,
    v.disabled,
    sizes[size],
    // The text button has no box, so it takes no horizontal padding.
    variant !== "text" && paddings[size],
    className,
  );
}

type StyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  forceHover?: boolean;
  /** Icon rendered after the label, as in the tertiary and text buttons. */
  trailingIcon?: ReactNode;
};

export function Button({
  variant,
  size,
  forceHover,
  trailingIcon,
  className,
  children,
  type = "button",
  ...props
}: ComponentProps<"button"> & StyleProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, forceHover, className })}
      {...props}
    >
      {children}
      {trailingIcon}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  forceHover,
  trailingIcon,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & StyleProps) {
  return (
    <Link className={buttonStyles({ variant, size, forceHover, className })} {...props}>
      {children}
      {trailingIcon}
    </Link>
  );
}
