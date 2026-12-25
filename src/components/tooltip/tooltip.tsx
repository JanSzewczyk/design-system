import { Tooltip as TooltipPrimitive } from "radix-ui";
import * as React from "react";

import { useHasTooltipProvider } from "./tooltip.context";

type TooltipPrimitiveProps = React.ComponentProps<typeof TooltipPrimitive.Root>;

export type TooltipProps = Omit<TooltipPrimitiveProps, "delayDuration" | "disableHoverableContent"> & {
  /**
   * Whether the tooltip is open. Use it with `onOpenChange` to control the tooltip.
   */
  open?: TooltipPrimitiveProps["open"];
  /**
   * Whether the tooltip is open on first render when you do not control it.
   * @default false
   */
  defaultOpen?: TooltipPrimitiveProps["defaultOpen"];
  /**
   * Called with the new open state when the tooltip asks to open or close.
   */
  onOpenChange?: TooltipPrimitiveProps["onOpenChange"];
  /**
   * How long in milliseconds the pointer rests on the trigger before the tooltip opens. Overrides the
   * `TooltipProvider` value; without a provider it is `0`.
   */
  delayDuration?: TooltipPrimitiveProps["delayDuration"];
  /**
   * Closes the tooltip as soon as the pointer leaves the trigger, so the pointer cannot move onto the content.
   * @default false
   */
  disableHoverableContent?: TooltipPrimitiveProps["disableHoverableContent"];
};

/**
 * A short text label that appears next to an element on hover or keyboard focus.
 *
 * @summary Names or explains an icon button or control whose purpose is not obvious from its look.
 */
export function Tooltip(props: TooltipProps) {
  const hasProvider = useHasTooltipProvider();
  const root = <TooltipPrimitive.Root data-slot="tooltip" {...props} />;

  return hasProvider ? root : <TooltipPrimitive.Provider delayDuration={0}>{root}</TooltipPrimitive.Provider>;
}
