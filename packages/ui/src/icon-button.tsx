"use client";

import type { ComponentProps, ReactNode } from "react";
import { buttonBase } from "./button.js";
import { cn } from "./cn.js";

export type IconButtonProps = Omit<ComponentProps<"button">, "children" | "aria-label"> & {
  /** What the button does, read by screen readers ("닫기", "더 보기"). Required. */
  label: string;
  icon: ReactNode;
};

/** A compact repeated action in a toolbar or row. 44×44 on consumer screens, 36×36 in workspace. */
export function IconButton({ label, icon, className, type, ...props }: IconButtonProps) {
  return (
    <button
      type={type ?? "button"}
      aria-label={label}
      title={label}
      className={cn(buttonBase, "size-11 bg-transparent text-fg hover:bg-fg/10 workspace:size-9", className)}
      {...props}
    >
      {icon}
    </button>
  );
}
