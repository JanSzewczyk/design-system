import { Tooltip as TooltipPrimitive } from "radix-ui";
import * as React from "react";

export type TooltipTriggerProps = React.ComponentProps<typeof TooltipPrimitive.Trigger> & {
  /**
   * Makes the single child element, such as a `Button`, the trigger instead of a plain `button`.
   * @default false
   */
  asChild?: boolean;
};

export function TooltipTrigger(props: TooltipTriggerProps) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}
