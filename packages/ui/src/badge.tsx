import type { ComponentProps } from "react";
import { cn } from "./cn.js";

export type BadgeTone = "neutral" | "primary" | "positive" | "notice" | "negative";

// neutral is a translucent fg tint, so it shows on bg and on surface (a Card) alike.
// Status tones are solid: each status color reaches 4.5:1 against bg in the token gate,
// and contrast is symmetric, so bg-colored text on it passes too (UI-010).
const tones: Record<BadgeTone, string> = {
  neutral: "bg-fg/10 text-fg",
  primary: "bg-primary text-on-primary",
  positive: "bg-positive text-bg",
  notice: "bg-notice text-bg",
  negative: "bg-negative text-bg",
};

export type BadgeProps = ComponentProps<"span"> & { tone?: BadgeTone };

/** A short status or count next to an item. The status is always said in words, never by color alone. */
export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1 rounded-control px-2.5 text-xs font-medium whitespace-nowrap",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
