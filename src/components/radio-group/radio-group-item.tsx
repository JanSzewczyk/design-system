import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type RadioGroupItemRootProps = React.ComponentProps<typeof RadioGroupPrimitive.Item>;

export type RadioGroupItemProps = Omit<
  RadioGroupItemRootProps,
  "value" | "disabled" | "asChild" | "checked" | "required"
> & {
  /** Value the group takes when this radio is checked. Must be unique in the group. */
  value: RadioGroupItemRootProps["value"];
  /**
   * Stops all interaction with this radio and dims it. The other radios keep working.
   * @default false
   */
  disabled?: RadioGroupItemRootProps["disabled"];
  /**
   * Renders the child element instead of a `button` and passes the props to it.
   * @default false
   */
  asChild?: RadioGroupItemRootProps["asChild"];
  /** Has no effect. Set `value` or `defaultValue` on the `RadioGroup` instead. */
  checked?: RadioGroupItemRootProps["checked"];
  /** Has no effect. Set `required` on the `RadioGroup` instead. */
  required?: RadioGroupItemRootProps["required"];
};

/** A single radio button. */
export function RadioGroupItem({ className, ...props }: RadioGroupItemProps) {
  return (
    <RadioGroupPrimitive.Item
      className={cn(
        "group/radio-group-item peer border-input dark:bg-input/30 relative inline-flex aspect-square size-4 shrink-0 rounded-full border outline-none",
        "after:absolute after:-inset-x-3 after:-inset-y-2",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-3",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-error aria-invalid:ring-error/20 aria-invalid:aria-checked:border-primary dark:aria-invalid:border-error/50 dark:aria-invalid:ring-error/40 aria-invalid:ring-3",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary",
        className
      )}
      data-slot="radio-group-item"
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        className="flex size-4 items-center justify-center"
        data-slot="radio-group-indicator"
      >
        <span className="bg-primary-foreground dark:bg-background absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}
