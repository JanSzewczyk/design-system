import { Slot } from "radix-ui";
import type * as React from "react";
import { cn } from "~/utils";

import { SEPARATOR_NAME } from "./stepper.constants";
import { useStepperContext } from "./stepper.context";
import { selectors, useStore, useStoreContext } from "./stepper.store";
import { getDataState } from "./stepper.utils";
import { useStepperItemContext } from "./stepper-item.context";

export type StepperSeparatorProps = React.ComponentProps<"div"> & {
  /**
   * Keep the separator rendered after the last step.
   * @default false
   */
  forceMount?: boolean;
  /**
   * Render the child element instead of a `div`, merging props onto it.
   * @default false
   */
  asChild?: boolean;
};

export function StepperSeparator({ className, asChild, forceMount = false, ref, ...props }: StepperSeparatorProps) {
  const context = useStepperContext(SEPARATOR_NAME);
  const itemContext = useStepperItemContext(SEPARATOR_NAME);
  const store = useStoreContext(SEPARATOR_NAME);
  const value = useStore(store, selectors.value);
  const steps = useStore(store, selectors.steps);

  const orientation = context.orientation;

  const stepIndex = Array.from(steps.keys()).indexOf(itemContext.value);

  const isLastStep = stepIndex === steps.size - 1;

  if (isLastStep && !forceMount) return null;

  const dataState = getDataState(value, itemContext.value, itemContext.stepState, steps, "separator");

  const SeparatorPrimitive = asChild ? Slot.Root : "div";

  return (
    <SeparatorPrimitive
      aria-hidden="true"
      aria-orientation={orientation}
      data-orientation={orientation}
      data-slot="stepper-separator"
      data-state={dataState}
      dir={context.dir}
      role="separator"
      {...props}
      className={cn(
        "bg-border data-[state=active]:bg-primary data-[state=completed]:bg-primary transition-colors",
        orientation === "horizontal" ? "h-px flex-1" : "h-10 w-px",
        className
      )}
      ref={ref}
    />
  );
}
