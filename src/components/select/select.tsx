import { ChevronDownIcon } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

export type SelectProps = React.ComponentProps<typeof SelectPrimitive.Root> &
  React.ComponentProps<typeof SelectPrimitive.Trigger> & {
    /**
     * Height of the trigger.
     * @default "default"
     */
    size?: "sm" | "default";
    /**
     * Marks the select as invalid: sets `aria-invalid` on the trigger and shows the error styles.
     * @default false
     */
    invalid?: boolean;
    /** Content shown in the trigger while no value is selected. */
    placeholder?: React.ReactNode;
  };

/**
 * A button that opens a list of options and shows the selected one.
 *
 * @summary Lets the user pick one value from a list of predefined options in a form.
 */
export function Select({
  children,
  disabled,
  defaultOpen,
  defaultValue,
  value,
  dir,
  open,
  form,
  name,
  onOpenChange,
  onValueChange,
  required,
  autoComplete,
  // value props
  placeholder,
  // trigger props
  className,
  size = "default",
  invalid = false,
  ...triggerProps
}: SelectProps) {
  const rootProps = {
    autoComplete,
    children,
    defaultOpen,
    defaultValue,
    dir,
    disabled,
    form,
    name,
    onOpenChange,
    onValueChange,
    open,
    required,
    value
  };

  return (
    <SelectPrimitive.Root data-slot="select" {...rootProps}>
      <SelectPrimitive.Trigger
        aria-invalid={triggerProps["aria-invalid"] || invalid ? true : undefined}
        className={cn(
          "border-input dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none",
          "*:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "aria-invalid:border-error aria-invalid:ring-error/20 dark:aria-invalid:ring-error/40",
          "data-[size=default]:h-8 data-[size=sm]:h-7",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
          "[&_svg:not([class*='text-'])]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          "data-[placeholder]:text-muted-foreground",

          className
        )}
        data-size={size}
        data-slot="select-trigger"
        {...triggerProps}
      >
        <SelectPrimitive.Value data-slot="select-value" placeholder={placeholder} />
        <SelectPrimitive.Icon asChild>
          <ChevronDownIcon className="size-4 opacity-50" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      {children}
    </SelectPrimitive.Root>
  );
}
