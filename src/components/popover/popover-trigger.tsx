import { Popover as PopoverPrimitive } from "radix-ui";
import * as React from "react";

export type PopoverTriggerProps = React.ComponentProps<typeof PopoverPrimitive.Trigger> & {
  /**
   * Makes the single child element, such as a `Button`, the trigger instead of a plain `button`.
   * @default false
   */
  asChild?: boolean;
};

export function PopoverTrigger(props: PopoverTriggerProps) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}
