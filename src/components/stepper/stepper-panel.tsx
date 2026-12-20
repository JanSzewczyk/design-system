import type * as React from "react";
import { cn } from "~/utils";

/**
 * @deprecated Not part of the Dice UI stepper. Wrap `StepperContent` in your own element instead.
 */
export type StepperPanelProps = React.ComponentProps<"div">;

/**
 * @deprecated Not part of the Dice UI stepper. Wrap `StepperContent` in your own element instead.
 */
export function StepperPanel({ className, ...props }: StepperPanelProps) {
  return <div className={cn("w-full", className)} data-slot="stepper-panel" {...props} />;
}
