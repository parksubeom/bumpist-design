"use client";

import * as SelectPrimitive from "@radix-ui/react-select";
import { cn } from "./cn.js";
import { useFieldControl } from "./field.js";
import { CheckIcon, ChevronDownIcon } from "./icons.js";
import { controlBase } from "./styles.js";

export type SelectOption = { value: string; label: string; disabled?: boolean };

export type SelectProps = {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Shown until something is chosen. Not a label: put the Select inside a Field. */
  placeholder?: string;
  /** Form field name. A hidden native select carries the value in form submissions. */
  name?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  /** Needed only when the Select is not inside a Field. */
  "aria-label"?: string;
  className?: string;
};

/** Choosing one of five or more known options. Keyboard and screen reader support from Radix Select. */
export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  name,
  disabled,
  required,
  className,
  "aria-label": ariaLabel,
  ...rest
}: SelectProps) {
  const { labelId, ...field } = useFieldControl({ ...rest, required });
  return (
    <SelectPrimitive.Root
      {...(value !== undefined ? { value } : {})}
      {...(defaultValue !== undefined ? { defaultValue } : {})}
      {...(onValueChange ? { onValueChange } : {})}
      {...(name !== undefined ? { name } : {})}
      {...(disabled !== undefined ? { disabled } : {})}
      {...(field.required ? { required: true } : {})}
    >
      <SelectPrimitive.Trigger
        id={field.id}
        aria-labelledby={ariaLabel ? undefined : labelId}
        aria-label={ariaLabel}
        aria-describedby={field["aria-describedby"]}
        aria-invalid={field["aria-invalid"]}
        className={cn(controlBase, "flex items-center justify-between gap-2 text-start data-[placeholder]:text-fg-muted", className)}
      >
        <SelectPrimitive.Value {...(placeholder !== undefined ? { placeholder } : {})} />
        <SelectPrimitive.Icon className="text-fg-muted">
          <ChevronDownIcon className="size-4" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={6}
          className="z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden rounded-control bg-surface-raised text-fg shadow-overlay"
        >
          <SelectPrimitive.Viewport className="p-1">
            {options.map((option) => (
              <SelectPrimitive.Item
                key={option.value}
                value={option.value}
                {...(option.disabled !== undefined ? { disabled: option.disabled } : {})}
                className="relative flex h-11 cursor-default select-none items-center rounded-control ps-9 pe-3 text-base outline-none data-[disabled]:opacity-60 data-[highlighted]:bg-fg/10 workspace:h-9 workspace:text-sm"
              >
                <SelectPrimitive.ItemIndicator className="absolute start-3 inline-flex items-center">
                  <CheckIcon className="size-4" />
                </SelectPrimitive.ItemIndicator>
                <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
