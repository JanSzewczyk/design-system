import { Slot } from "radix-ui";
import * as React from "react";
import { useAsRef } from "~/hooks";

import { PREV_NAME } from "./stepper.constants";
import { selectors, useStore, useStoreContext } from "./stepper.store";

export type StepperPrevProps = React.ComponentProps<"button"> & {
  /**
   * Render the child element instead of a `button`, merging props onto it.
   * @default false
   */
  asChild?: boolean;
};

export function StepperPrev({ asChild, onClick: onClickProp, disabled, ...props }: StepperPrevProps) {
  const store = useStoreContext(PREV_NAME);
  const value = useStore(store, selectors.value);
  const steps = useStore(store, selectors.steps);

  const propsRef = useAsRef({
    onClick: onClickProp
  });

  const stepKeys = Array.from(steps.keys());
  const currentIndex = value ? stepKeys.indexOf(value) : -1;
  const isDisabled = disabled || currentIndex <= 0;

  const onClick = React.useCallback(
    async (event: React.MouseEvent<HTMLButtonElement>) => {
      propsRef.current.onClick?.(event);
      if (event.defaultPrevented || isDisabled) return;

      const prevIndex = Math.max(currentIndex - 1, 0);
      const prevStepValue = stepKeys[prevIndex];

      if (prevStepValue) {
        store.setValue(prevStepValue);
      }
    },
    [propsRef, isDisabled, currentIndex, stepKeys, store]
  );

  const PrevPrimitive = asChild ? Slot.Root : "button";

  return <PrevPrimitive data-slot="stepper-prev" disabled={isDisabled} type="button" {...props} onClick={onClick} />;
}

/**
 * @deprecated Use `StepperPrev`.
 * @alias
 */
export const StepperPrevTrigger = StepperPrev;
/** @deprecated Use `StepperPrevProps`. */
export type StepperPrevTriggerProps = StepperPrevProps;
