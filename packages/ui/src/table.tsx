import type { ComponentProps } from "react";
import { cn } from "./cn.js";

/**
 * Rows compared across the same columns, on workspace screens. A real <table>: header cells
 * get scope="col". Rows are separated by alternating surface color, not lines.
 * Show Skeleton, EmptyState or ErrorState in place of the table for those states.
 */
export function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={cn("w-full border-separate border-spacing-0 text-start text-sm text-fg", className)} {...props} />
    </div>
  );
}

export function TableCaption({ className, ...props }: ComponentProps<"caption">) {
  return <caption className={cn("pb-3 text-start text-sm text-fg-muted", className)} {...props} />;
}

export function TableHeader(props: ComponentProps<"thead">) {
  return <thead {...props} />;
}

export function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody className={cn("[&>tr:nth-child(odd)]:bg-surface", className)} {...props} />;
}

export function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return <tr className={cn("h-10", className)} {...props} />;
}

export function TableHead({ className, scope = "col", ...props }: ComponentProps<"th">) {
  return (
    <th
      scope={scope}
      className={cn("h-10 px-3 text-start align-middle text-xs font-medium text-fg-muted", className)}
      {...props}
    />
  );
}

export function TableCell({ className, ...props }: ComponentProps<"td">) {
  return (
    <td
      className={cn("px-3 align-middle first:rounded-s-control last:rounded-e-control", className)}
      {...props}
    />
  );
}
