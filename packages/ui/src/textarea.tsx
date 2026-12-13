"use client";

import type { ComponentProps } from "react";
import { cn } from "./cn.js";
import { useFieldControl } from "./field.js";
import { controlBase } from "./styles.js";

export type TextareaProps = ComponentProps<"textarea">;

/** Several lines of free text. Put it inside a Field. */
export function Textarea({ className, rows = 4, ...props }: TextareaProps) {
  const { labelId: _labelId, ...field } = useFieldControl(props);
  return (
    <textarea
      rows={rows}
      {...props}
      {...field}
      className={cn(controlBase, "h-auto min-h-24 py-3 workspace:h-auto workspace:py-2", className)}
    />
  );
}
