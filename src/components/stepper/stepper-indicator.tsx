import { CheckIcon } from "lucide-react";
import { Slot } from "radix-ui";
import type * as React from "react";
import { cn } from "~/utils";

import { INDICATOR_NAME } from "./stepper.constants";
import { useStepperContext } from "./stepper.context";
import { selectors, useStore, useStoreContext } from "./stepper.store";
import { type StepperDataState } from "./stepper.types";
import { getDataState } from "./stepper.utils";
import { useStepperItemContext } from "./stepper-item.context";

export type StepperIndicatorProps = Omit<React.ComponentProps<"div">, "children"> & {
  /**
   * Content of the indicator, or a function of the step state. Without it the indicator shows a check
   * when the step is completed and the step number otherwise.
   */
  children?: React.ReactNode | ((dataState: StepperDataState) => React.ReactNode);
  /**
   * Render the child element instead of a `div`, merging props onto it.
   * @default false
   */
  asChild?: boolean;
};

export function StepperIndicator({ className, children, asChild, ref, ...props }: StepperIndicatorProps) {
  const context = useStepperContext(INDICATOR_NAME);
  const itemContext = useStepperItemContext(INDICATOR_NAME);
  const store = useStoreContext(INDICATOR_NAME);

  const value = useStore(store, selectors.value);
  const itemValue = itemContext.value;
  const stepState = useStore(store, selectors.step, itemValue);
  const steps = useStore(store, selectors.steps);

  const stepPosition = Array.from(steps.keys()).indexOf(itemValue) + 1;

  const dataState = getDataState(value, itemValue, stepState, steps);

  const IndicatorPrimitive = asChild ? Slot.Root : "div";

  return (
    <IndicatorPrimitive
      data-slot="stepper-indicator"
      data-state={dataState}
      dir={context.dir}
      {...props}
      className={cn(
        "border-muted bg-background text-muted-foreground data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=completed]:border-primary data-[state=completed]:bg-primary data-[state=completed]:text-primary-foreground flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors",
        className
      )}
      ref={ref}
    >
      {typeof children === "function" ? (
        children(dataState)
      ) : // biome-ignore lint/nursery/noMisusedPromises: ReactNode includes Promise in React 19 types, but children is never a Promise here
      children ? (
        children
      ) : dataState === "completed" ? (
        <CheckIcon className="size-4" />
      ) : (
        stepPosition
      )}
    </IndicatorPrimitive>
  );
}
