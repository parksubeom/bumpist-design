"use client";

import { Slot } from "@radix-ui/react-slot";
import type { ComponentProps } from "react";
import { cn } from "./cn.js";
import { SpinnerIcon } from "./icons.js";
import { focusRing } from "./styles.js";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "md" | "sm";

// Every pair here is one the token gate checks: on-primary/primary, fg/surface, fg/bg, and
// negative/bg (contrast is symmetric, so bg text on a negative background passes too).
const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary/90",
  secondary: "bg-surface text-fg hover:bg-fg/10",
  ghost: "bg-transparent text-fg hover:bg-fg/10",
  danger: "bg-negative text-bg hover:bg-negative/90",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-12 px-6 text-base workspace:h-10 workspace:px-4 workspace:text-sm",
  sm: "h-10 px-4 text-sm workspace:h-8 workspace:px-3",
};

export const buttonBase = [
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-control font-medium",
  "transition-colors motion-reduce:transition-none",
  "disabled:cursor-not-allowed disabled:opacity-60",
  focusRing,
].join(" ");

export type ButtonProps = ComponentProps<"button"> & {
  /** primary: the one next action in a view. danger: destroys something. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner, keeps the label, disables the button and sets aria-busy. */
  loading?: boolean;
  /** Render the child element (for example a link) with button styles. */
  asChild?: boolean;
};

/** The action a person takes next: submit, save, continue. */
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  asChild = false,
  disabled,
  className,
  children,
  type,
  ...props
}: ButtonProps) {
  const classes = cn(buttonBase, variants[variant], sizes[size], className);
  if (asChild) {
    return (
      <Slot className={classes} {...props}>
        {children}
      </Slot>
    );
  }
  return (
    <button
      type={type ?? "button"}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <SpinnerIcon className="size-4 animate-spin motion-reduce:animate-none" /> : null}
      {children}
    </button>
  );
}
