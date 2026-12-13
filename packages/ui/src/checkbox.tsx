"use client";

import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "./cn.js";
import { CheckIcon } from "./icons.js";
import { focusRing } from "./styles.js";

export type CheckboxProps = Omit<ComponentProps<typeof CheckboxPrimitive.Root>, "children"> & {
  /** Clickable text next to the box. Without it, pass aria-label. */
  label?: ReactNode;
  /** Help text under the label. */
  description?: ReactNode;
};

/** An on/off choice, or one of several independent choices. */
export function Checkbox({ label, description, id, className, ...props }: CheckboxProps) {
  const auto = useId();
  const boxId = id ?? `${auto}-checkbox`;
  const descriptionId = description ? `${auto}-description` : undefined;
  // A 20px box: the 12px control radius would make it look like a radio button, so it keeps a small radius.
  const box = (
    <CheckboxPrimitive.Root
      id={boxId}
      aria-describedby={descriptionId}
      className={cn(
        "inline-flex size-5 shrink-0 items-center justify-center rounded-[6px] border border-input bg-bg text-on-primary",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary",
        "disabled:cursor-not-allowed disabled:opacity-60",
        focusRing,
        label || description ? undefined : className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator>
        <CheckIcon className="size-4" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
  if (!label && !description) return box;
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <span className="flex h-6 items-center">{box}</span>
      <span className="flex flex-col gap-1">
        {label ? (
          <label htmlFor={boxId} className={cn("text-base text-fg workspace:text-sm", props.disabled && "opacity-60")}>
            {label}
          </label>
        ) : null}
        {description ? (
          <span id={descriptionId} className="text-sm text-fg-muted">
            {description}
          </span>
        ) : null}
      </span>
    </div>
  );
}
