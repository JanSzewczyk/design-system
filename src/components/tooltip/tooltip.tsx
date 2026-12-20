import { Tooltip as TooltipPrimitive } from "radix-ui";
import * as React from "react";

import { TooltipProvider } from "./tooltip-provider";

export type TooltipProps = React.ComponentProps<typeof TooltipPrimitive.Root>;

/**
 * A short text label that appears next to an element on hover or keyboard focus.
 *
 * @summary Names or explains an icon button or control whose purpose is not obvious from its look.
 */
export function Tooltip(props: TooltipProps) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  );
}
