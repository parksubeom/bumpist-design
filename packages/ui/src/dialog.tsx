"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import type { ComponentProps } from "react";
import { cn } from "./cn.js";
import { IconButton } from "./icon-button.js";
import { CloseIcon } from "./icons.js";

/**
 * Confirming a destructive action, or a short focused task that must keep the page behind it.
 * Radix Dialog: focus is trapped inside, Esc closes, focus returns to the trigger.
 */
export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export type DialogContentProps = ComponentProps<typeof DialogPrimitive.Content> & {
  /** Label of the close button in the corner. Set it to null to leave the button out. */
  closeLabel?: string | null;
};

export function DialogContent({ className, children, closeLabel = "닫기", ...props }: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-fg/40" />
      <DialogPrimitive.Content
        className={cn(
          "fixed z-50 flex flex-col gap-stack bg-surface-raised p-6 text-fg shadow-overlay outline-none",
          // consumer: a sheet from the bottom on phones; workspace: a centered panel
          "inset-x-0 bottom-0 max-h-[90dvh] overflow-y-auto rounded-t-container",
          "sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:w-full sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-container",
          "workspace:inset-x-auto workspace:bottom-auto workspace:left-1/2 workspace:top-1/2 workspace:w-full workspace:max-w-lg workspace:-translate-x-1/2 workspace:-translate-y-1/2 workspace:rounded-container",
          className,
        )}
        {...props}
      >
        {children}
        {closeLabel ? (
          <DialogPrimitive.Close asChild>
            <IconButton label={closeLabel} icon={<CloseIcon className="size-5" />} className="absolute end-3 top-3" />
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title className={cn("pe-10 text-lg font-semibold text-fg", className)} {...props} />;
}

export function DialogDescription({ className, ...props }: ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description className={cn("text-base text-fg-muted workspace:text-sm", className)} {...props} />;
}

/** Buttons at the bottom: the main action last (rightmost on wide screens, bottom on phones). */
export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col-reverse gap-3 sm:flex-row sm:justify-end", className)} {...props} />;
}
