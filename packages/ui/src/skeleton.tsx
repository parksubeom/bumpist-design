import type { ComponentProps } from "react";
import { cn } from "./cn.js";

/**
 * A placeholder in the shape of content that is loading. Hidden from screen readers:
 * set aria-busy on the region that is loading instead.
 */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn("h-4 animate-pulse rounded-control bg-surface motion-reduce:animate-none", className)}
      {...props}
    />
  );
}
