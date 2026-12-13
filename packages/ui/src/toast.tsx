"use client";

import * as ToastPrimitive from "@radix-ui/react-toast";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { cn } from "./cn.js";
import { IconButton } from "./icon-button.js";
import { AlertIcon, CheckIcon, CloseIcon } from "./icons.js";

export type ToastTone = "neutral" | "positive" | "negative";

export type ToastOptions = {
  title: ReactNode;
  description?: ReactNode;
  /** negative toasts stay until the person closes them. */
  tone?: ToastTone;
  /** Milliseconds before it closes. Default 5000; negative toasts don't close by themselves. */
  duration?: number;
};

type ToastItem = ToastOptions & { id: number };

const ToastContext = createContext<((options: ToastOptions) => void) | null>(null);

export type ToastProviderProps = {
  children: ReactNode;
  /** Label of each toast's close button. */
  closeLabel?: string;
  /** Name of the toast region for screen readers; {hotkey} is replaced by the shortcut. */
  label?: string;
};

/** Put it once around the app. Then call `useToast()` to show short feedback after an action. */
export function ToastProvider({ children, closeLabel = "닫기", label = "알림 ({hotkey})" }: ToastProviderProps) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const show = useCallback((options: ToastOptions) => {
    setItems((current) => [...current, { ...options, id: Date.now() + Math.random() }]);
  }, []);
  const remove = (id: number) => setItems((current) => current.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={show}>
      <ToastPrimitive.Provider swipeDirection="down" label={label}>
        {children}
        {items.map((item) => {
          const tone = item.tone ?? "neutral";
          const Icon = tone === "negative" ? AlertIcon : tone === "positive" ? CheckIcon : null;
          return (
            <ToastPrimitive.Root
              key={item.id}
              defaultOpen
              onOpenChange={(open) => (open ? undefined : remove(item.id))}
              // errors interrupt; the rest wait for a pause (polite)
              type={tone === "negative" ? "foreground" : "background"}
              duration={item.duration ?? (tone === "negative" ? Number.POSITIVE_INFINITY : 5000)}
              className="relative flex items-start gap-3 rounded-container bg-surface-raised p-4 pe-12 text-fg shadow-overlay"
            >
              {Icon ? (
                <Icon className={cn("mt-0.5 size-5 shrink-0", tone === "negative" ? "text-negative" : "text-positive")} />
              ) : null}
              <div className="flex flex-col gap-1">
                <ToastPrimitive.Title className="text-base font-medium workspace:text-sm">{item.title}</ToastPrimitive.Title>
                {item.description ? (
                  <ToastPrimitive.Description className="text-sm text-fg-muted">{item.description}</ToastPrimitive.Description>
                ) : null}
              </div>
              <ToastPrimitive.Close asChild>
                <IconButton label={closeLabel} icon={<CloseIcon className="size-4" />} className="absolute end-1 top-1 size-10 workspace:size-8" />
              </ToastPrimitive.Close>
            </ToastPrimitive.Root>
          );
        })}
        <ToastPrimitive.Viewport className="fixed inset-x-0 bottom-0 z-50 mx-auto flex w-full max-w-md flex-col gap-3 p-4 outline-none workspace:inset-x-auto workspace:end-0" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

/** Returns `toast({ title, description, tone })`. Must be used inside ToastProvider. */
export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error("useToast must be used inside <ToastProvider>.");
  return useMemo(() => ({ toast: show }), [show]);
}
