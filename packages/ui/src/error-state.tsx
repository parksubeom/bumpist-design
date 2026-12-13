import type { ReactNode } from "react";
import { Button } from "./button.js";
import { cn } from "./cn.js";
import { AlertIcon, LockIcon } from "./icons.js";

export type ErrorStateProps = {
  /** error: the view failed to load. forbidden: this person may not see it. */
  kind?: "error" | "forbidden";
  /** What happened, in the person's words. */
  title: ReactNode;
  /** What they can do now. */
  description?: ReactNode;
  /** Shows a retry button when given. */
  retry?: () => void;
  retryLabel?: string;
  /** Another action, for example a link back home. */
  action?: ReactNode;
  className?: string;
};

/** A view that failed to load, or that the person may not see. Says what happened and what to do. */
export function ErrorState({
  kind = "error",
  title,
  description,
  retry,
  retryLabel = "다시 시도",
  action,
  className,
}: ErrorStateProps) {
  const Icon = kind === "forbidden" ? LockIcon : AlertIcon;
  return (
    <div
      role={kind === "error" ? "alert" : undefined}
      className={cn("flex flex-col items-center gap-3 px-6 py-section text-center", className)}
    >
      <Icon className={cn("size-6", kind === "error" ? "text-negative" : "text-fg-muted")} />
      <p className="text-lg font-semibold text-fg workspace:text-base">{title}</p>
      {description ? <p className="max-w-prose text-base text-fg-muted workspace:text-sm">{description}</p> : null}
      {retry || action ? (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
          {retry ? (
            <Button variant="secondary" onClick={retry}>
              {retryLabel}
            </Button>
          ) : null}
          {action}
        </div>
      ) : null}
    </div>
  );
}
