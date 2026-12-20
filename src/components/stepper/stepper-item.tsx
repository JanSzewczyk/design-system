import { Slot } from "radix-ui";
import * as React from "react";
import { useIsomorphicLayoutEffect } from "~/hooks";
import { cn } from "~/utils";

import { ITEM_NAME } from "./stepper.constants";
import { useStepperContext } from "./stepper.context";
import { selectors, useStore, useStoreContext } from "./stepper.store";
import { getDataState } from "./stepper.utils";
import { StepperItemContext, type StepperItemContextValue } from "./stepper-item.context";

export type StepperItemProps = React.ComponentProps<"div"> & {
  /**
   * Unique value of the step; matches the `value` of its `StepperContent`.
   */
  value: string;
  /**
   * Marks the step as completed regardless of the active step.
   * @default false
   */
  completed?: boolean;
  /**
   * Prevents activating the step.
   * @default false
   */
  disabled?: boolean;
  /**
   * Render the child element instead of a `div`, merging props onto it.
   * @default false
   */
  asChild?: boolean;
};

export function StepperItem({
  value: itemValue,
  completed = false,
  disabled = false,
  asChild,
  className,
  children,
  ref,
  ...props
}: StepperItemProps) {
  const context = useStepperContext(ITEM_NAME);
  const store = useStoreContext(ITEM_NAME);
  const orientation = context.orientation;
  const value = useStore(store, selectors.value);

  // Registers the step once per value; `completed` and `disabled` changes go through `setStep` below, so they
  // reach `onValueComplete` and keep the step's position in the store.
  useIsomorphicLayoutEffect(() => {
    store.addStep(itemValue, completed, disabled);

    return () => {
      store.removeStep(itemValue);
    };
  }, [itemValue, store]);

  useIsomorphicLayoutEffect(() => {
    store.setStep(itemValue, completed, disabled);
  }, [itemValue, completed, disabled, store]);

  const stepState = useStore(store, selectors.step, itemValue);
  const steps = useStore(store, selectors.steps);
  const dataState = getDataState(value, itemValue, stepState, steps);

  const itemContextValue = React.useMemo<StepperItemContextValue>(
    () => ({
      stepState,
      value: itemValue
    }),
    [itemValue, stepState]
  );

  const ItemPrimitive = asChild ? Slot.Root : "div";

  return (
    <StepperItemContext.Provider value={itemContextValue}>
      <ItemPrimitive
        data-disabled={stepState?.disabled ? "" : undefined}
        data-orientation={orientation}
        data-slot="stepper-item"
        data-state={dataState}
        dir={context.dir}
        {...props}
        className={cn(
          "relative flex items-center not-last:flex-1",
          orientation === "horizontal" ? "flex-row" : "flex-col",
          className
        )}
        ref={ref}
      >
        {children}
      </ItemPrimitive>
    </StepperItemContext.Provider>
  );
}
