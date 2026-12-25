import { Tooltip as TooltipPrimitive } from "radix-ui";
import * as React from "react";

import { TooltipProviderContext } from "./tooltip.context";

type TooltipProviderPrimitiveProps = React.ComponentProps<typeof TooltipPrimitive.Provider>;

export type TooltipProviderProps = Omit<
  TooltipProviderPrimitiveProps,
  "delayDuration" | "disableHoverableContent" | "skipDelayDuration"
> & {
  /**
   * How long in milliseconds the pointer rests on a trigger before its tooltip opens.
   * @default 0
   */
  delayDuration?: TooltipProviderPrimitiveProps["delayDuration"];
  /**
   * After a tooltip closes, how long in milliseconds the next one still opens without a delay.
   * @default 300
   */
  skipDelayDuration?: TooltipProviderPrimitiveProps["skipDelayDuration"];
  /**
   * Closes a tooltip as soon as the pointer leaves its trigger, so the pointer cannot move onto the content.
   * @default false
   */
  disableHoverableContent?: TooltipProviderPrimitiveProps["disableHoverableContent"];
};

export function TooltipProvider({ delayDuration = 0, ...props }: TooltipProviderProps) {
  return (
    <TooltipProviderContext.Provider value={true}>
      <TooltipPrimitive.Provider data-slot="tooltip-provider" delayDuration={delayDuration} {...props} />
    </TooltipProviderContext.Provider>
  );
}
