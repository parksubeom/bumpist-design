"use client";

import { createContext, useContext, useId, type ReactNode } from "react";
import { cn } from "./cn.js";
import { AlertIcon } from "./icons.js";

type FieldContextValue = {
  controlId: string;
  labelId: string;
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
};

const FieldContext = createContext<FieldContextValue | null>(null);

export type FieldProps = {
  /** The visible label. Placeholder text is never the only label. */
  label: ReactNode;
  /** Help text under the label. */
  description?: ReactNode;
  /** The error message. When set, the control is marked invalid and the message is linked to it. */
  error?: ReactNode;
  required?: boolean;
  /** id for the control; generated when missing. */
  id?: string;
  className?: string;
  children: ReactNode;
};

/** Label, help text and error message around one form control (Input, Textarea, Select). */
export function Field({ label, description, error, required = false, id, className, children }: FieldProps) {
  const auto = useId();
  const controlId = id ?? `${auto}-control`;
  const labelId = `${auto}-label`;
  const descriptionId = description ? `${auto}-description` : undefined;
  const errorId = error ? `${auto}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label id={labelId} htmlFor={controlId} className="text-sm font-medium text-fg">
        {label}
        {required ? (
          <span aria-hidden="true" className="ms-1 text-fg-muted">
            *
          </span>
        ) : null}
      </label>
      {description ? (
        <p id={descriptionId} className="text-sm text-fg-muted">
          {description}
        </p>
      ) : null}
      <FieldContext.Provider value={{ controlId, labelId, describedBy, invalid: Boolean(error), required }}>
        {children}
      </FieldContext.Provider>
      {error ? (
        <p id={errorId} className="flex items-start gap-1.5 text-sm text-negative">
          <AlertIcon className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

/** The attributes a control inside a Field needs. Explicit props win over the Field's. */
export function useFieldControl(props: {
  id?: string | undefined;
  "aria-describedby"?: string | undefined;
  "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling" | undefined;
  required?: boolean | undefined;
}) {
  const field = useContext(FieldContext);
  return {
    id: props.id ?? field?.controlId,
    "aria-describedby": props["aria-describedby"] ?? field?.describedBy,
    "aria-invalid": props["aria-invalid"] ?? (field?.invalid ? true : undefined),
    required: props.required ?? (field?.required || undefined),
    labelId: field?.labelId,
  };
}
