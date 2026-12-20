import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

// TODO: fix after fixing the bug in radix-ui
export type RadioGroupProps = React.ComponentPropsWithoutRef<"div"> & {
  /**
   * Renders the single child element with the group's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
  /** Name of the value when the group is submitted in a form. */
  name?: string;
  /**
   * Requires an option to be checked before the form can be submitted.
   * @default false
   */
  required?: boolean;
  /**
   * Disables every radio in the group.
   * @default false
   */
  disabled?: boolean;
  /** Reading direction, used for arrow key navigation. */
  dir?: "ltr" | "rtl";
  /** Direction of arrow key navigation between the radios. */
  orientation?: "horizontal" | "vertical";
  /**
   * Moves focus from the last radio back to the first with the arrow keys, and the other way.
   * @default true
   */
  loop?: boolean;
  /** Value checked on the first render, when the group is uncontrolled. */
  defaultValue?: string;
  /** Checked value, when the group is controlled. */
  value?: string | null;
  /** Called with the new value when the user checks a radio. */
  onValueChange?: (value: string) => void;
};

/**
 * A set of radio buttons where only one can be checked at a time.
 *
 * @summary Lets the user pick exactly one option from a short list that stays visible.
 */
export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return <RadioGroupPrimitive.Root className={cn("grid gap-3", className)} data-slot="radio-group" {...props} />;
}
