"use client";

import type { ComponentProps } from "react";
import { cn } from "./cn.js";
import { useFieldControl } from "./field.js";
import { controlBase } from "./styles.js";

export type InputProps = ComponentProps<"input">;

/** One line of text. Put it inside a Field so it has a label and a linked error message. */
export function Input({ className, ...props }: InputProps) {
  const { labelId: _labelId, ...field } = useFieldControl(props);
  return <input {...props} {...field} className={cn(controlBase, className)} />;
}
