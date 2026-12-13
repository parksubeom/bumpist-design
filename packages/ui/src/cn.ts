import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge has to know the Bumpist token names, or it can't tell that
// `bg-surface` and `bg-primary` (or `rounded-control` and `rounded-container`) conflict.
const merge = extendTailwindMerge({
  extend: {
    theme: {
      color: [
        "bg",
        "surface",
        "surface-raised",
        "fg",
        "fg-muted",
        "primary",
        "on-primary",
        "accent",
        "on-accent",
        "positive",
        "notice",
        "negative",
        "focus-ring",
        "input",
      ],
      radius: ["control", "container"],
      shadow: ["overlay"],
      spacing: ["stack", "section"],
    },
  },
});

/** Joins class names and lets later Bumpist classes override earlier ones. */
export function cn(...inputs: ClassValue[]): string {
  return merge(clsx(inputs));
}
