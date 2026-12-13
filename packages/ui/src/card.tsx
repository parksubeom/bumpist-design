"use client";

import { Slot } from "@radix-ui/react-slot";
import type { ComponentProps } from "react";
import { cn } from "./cn.js";
import { focusRing } from "./styles.js";

export type CardProps = ComponentProps<"div"> & {
  /** Render the child element (for example a link to the item) as the card. */
  asChild?: boolean;
};

/**
 * One item in a list or grid. No border and no shadow: the surface color and spacing
 * separate it from the page. A card that opens something is a link (asChild).
 */
export function Card({ asChild = false, className, ...props }: CardProps) {
  const Component = asChild ? Slot : "div";
  return (
    <Component
      className={cn(
        "flex flex-col gap-3 rounded-container bg-surface p-6 text-fg workspace:gap-2 workspace:p-4",
        asChild && "transition-colors hover:bg-fg/10 motion-reduce:transition-none",
        asChild && focusRing,
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={cn("text-lg font-semibold text-fg workspace:text-base", className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-base text-fg-muted workspace:text-sm", className)} {...props} />;
}
