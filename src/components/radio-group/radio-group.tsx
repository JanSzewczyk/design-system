import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type RadioGroupRootProps = React.ComponentProps<typeof RadioGroupPrimitive.Root>;

type DocumentedRootProps =
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "disabled"
  | "required"
  | "name"
  | "form"
  | "orientation"
  | "dir"
  | "loop"
  | "asChild";

export type RadioGroupProps = Omit<RadioGroupRootProps, DocumentedRootProps> & {
  /** Checked value, when the group is controlled. Use with `onValueChange`; `null` checks nothing. */
  value?: RadioGroupRootProps["value"];
  /** Value checked on the first render, when the group is uncontrolled. */
  defaultValue?: RadioGroupRootProps["defaultValue"];
  /** Called with the new value when the user checks a radio. */
  onValueChange?: RadioGroupRootProps["onValueChange"];
  /**
   * Disables every radio in the group.
   * @default false
   */
  disabled?: RadioGroupRootProps["disabled"];
  /**
   * Requires an option to be checked before the form can be submitted.
   * @default false
   */
  required?: RadioGroupRootProps["required"];
  /** Name of the value when the group is submitted in a form. */
  name?: RadioGroupRootProps["name"];
  /** `id` of the form the group belongs to, when it is rendered outside that form. */
  form?: RadioGroupRootProps["form"];
  /**
   * Direction announced to assistive technology. It does not change the layout, and all four arrow keys work in both
   * directions.
   */
  orientation?: RadioGroupRootProps["orientation"];
  /** Reading direction. In `"rtl"` the left and right arrow keys are swapped. */
  dir?: RadioGroupRootProps["dir"];
  /**
   * Moves focus from the last radio back to the first with the arrow keys, and the other way.
   * @default true
   */
  loop?: RadioGroupRootProps["loop"];
  /**
   * Renders the single child element with the group's props instead of a `div`.
   * @default false
   */
  asChild?: RadioGroupRootProps["asChild"];
};

/**
 * A set of radio buttons where only one can be checked at a time.
 *
 * @summary Lets the user pick exactly one option from a short list that stays visible.
 */
export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return <RadioGroupPrimitive.Root className={cn("grid w-full gap-2", className)} data-slot="radio-group" {...props} />;
}
