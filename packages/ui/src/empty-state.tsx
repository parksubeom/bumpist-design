import type { ReactNode } from "react";
import { cn } from "./cn.js";

export type EmptyStateProps = {
  /** Why it's empty, in the person's words ("아직 요청이 없어요"). */
  title: ReactNode;
  /** What to do about it. */
  description?: ReactNode;
  /** The first action, usually a Button. */
  action?: ReactNode;
  /** An optional illustration or icon; decorative. */
  icon?: ReactNode;
  className?: string;
};

/** A list or view with nothing in it yet. Says why and offers the first action. */
export function EmptyState({ title, description, action, icon, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center gap-3 px-6 py-section text-center", className)}>
      {icon ? (
        <div aria-hidden="true" className="text-fg-muted">
          {icon}
        </div>
      ) : null}
      <p className="text-lg font-semibold text-fg workspace:text-base">{title}</p>
      {description ? <p className="max-w-prose text-base text-fg-muted workspace:text-sm">{description}</p> : null}
      {action ? <div className="mt-3">{action}</div> : null}
    </div>
  );
}
