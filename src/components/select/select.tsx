import { ChevronDownIcon } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type SelectRootProps = React.ComponentProps<typeof SelectPrimitive.Root>;
type SelectTriggerProps = React.ComponentProps<typeof SelectPrimitive.Trigger>;

type DocumentedRootProps =
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "open"
  | "defaultOpen"
  | "onOpenChange"
  | "disabled"
  | "required"
  | "name"
  | "form"
  | "autoComplete"
  | "dir";

export type SelectProps = Omit<SelectRootProps & SelectTriggerProps, DocumentedRootProps> & {
  /** Controlled value of the selected item. Use with `onValueChange`; an empty string shows the `placeholder`. */
  value?: SelectRootProps["value"];
  /** Value selected when the select is first rendered. Use it when you do not need to control the value. */
  defaultValue?: SelectRootProps["defaultValue"];
  /** Called with the value of the item the user selects. */
  onValueChange?: SelectRootProps["onValueChange"];
  /** Controlled open state of the list. Use with `onOpenChange`. */
  open?: SelectRootProps["open"];
  /**
   * Opens the list when the select is first rendered. Use it when you do not need to control the open state.
   * @default false
   */
  defaultOpen?: SelectRootProps["defaultOpen"];
  /** Called with the new open state when the list opens or closes. */
  onOpenChange?: SelectRootProps["onOpenChange"];
  /**
   * Stops all interaction and dims the select.
   * @default false
   */
  disabled?: SelectRootProps["disabled"];
  /**
   * An item must be selected before the form can be submitted.
   * @default false
   */
  required?: SelectRootProps["required"];
  /** Name submitted with the form. */
  name?: SelectRootProps["name"];
  /** `id` of the form the select belongs to, when it is rendered outside that form. */
  form?: SelectRootProps["form"];
  /** Tells the browser how to fill in the value, such as `country`. */
  autoComplete?: SelectRootProps["autoComplete"];
  /** Reading direction of the trigger and the list. */
  dir?: SelectRootProps["dir"];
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
          "border-input dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-1.5 rounded border bg-transparent py-2 ps-2.5 pe-2 text-sm whitespace-nowrap transition-colors outline-none select-none",
          "*:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-3",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "aria-invalid:border-error aria-invalid:ring-error/20 dark:aria-invalid:border-error/50 dark:aria-invalid:ring-error/40 aria-invalid:ring-3",
          "data-placeholder:text-muted-foreground",
          "data-[size=default]:h-8 data-[size=sm]:h-7",
          "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          className
        )}
        data-size={size}
        data-slot="select-trigger"
        {...triggerProps}
      >
        <SelectPrimitive.Value data-slot="select-value" placeholder={placeholder} />
        <SelectPrimitive.Icon asChild>
          <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      {children}
    </SelectPrimitive.Root>
  );
}
