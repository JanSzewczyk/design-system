import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import * as React from "react";

type TriggerPrimitiveProps = React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>;

export type DropdownMenuTriggerProps = TriggerPrimitiveProps & {
  /**
   * Stops the trigger from opening the menu.
   * @default false
   */
  disabled?: TriggerPrimitiveProps["disabled"];
  /**
   * Renders the single child element with the props of this part instead of a `button`.
   * @default false
   */
  asChild?: TriggerPrimitiveProps["asChild"];
};

/** The button that opens and closes the menu. */
export function DropdownMenuTrigger(props: DropdownMenuTriggerProps) {
  return <DropdownMenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}
