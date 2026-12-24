import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import * as React from "react";

type RadioGroupPrimitiveProps = React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>;

export type DropdownMenuRadioGroupProps = RadioGroupPrimitiveProps & {
  /**
   * Value of the checked item. Use it with `onValueChange`.
   */
  value?: RadioGroupPrimitiveProps["value"];
  /**
   * Called with the value of the item the user picks.
   */
  onValueChange?: RadioGroupPrimitiveProps["onValueChange"];
};

/** Groups radio items, of which one is checked. */
export function DropdownMenuRadioGroup(props: DropdownMenuRadioGroupProps) {
  return <DropdownMenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
}
