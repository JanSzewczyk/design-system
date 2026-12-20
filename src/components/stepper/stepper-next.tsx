import { Slot } from "radix-ui";
import * as React from "react";
import { useAsRef } from "~/hooks";

import { NEXT_NAME } from "./stepper.constants";
import { selectors, useStore, useStoreContext } from "./stepper.store";

export type StepperNextProps = React.ComponentProps<"button"> & {
  /**
   * Render the child element instead of a `button`, merging props onto it.
   * @default false
   */
  asChild?: boolean;
};

export function StepperNext({ asChild, onClick: onClickProp, disabled, ...props }: StepperNextProps) {
  const store = useStoreContext(NEXT_NAME);
  const value = useStore(store, selectors.value);
  const steps = useStore(store, selectors.steps);

  const propsRef = useAsRef({
    onClick: onClickProp
  });

  const stepKeys = Array.from(steps.keys());
  const currentIndex = value ? stepKeys.indexOf(value) : -1;
  const isDisabled = disabled || currentIndex >= stepKeys.length - 1;

  const onClick = React.useCallback(
    async (event: React.MouseEvent<HTMLButtonElement>) => {
      propsRef.current.onClick?.(event);
      if (event.defaultPrevented || isDisabled) return;

      const nextIndex = Math.min(currentIndex + 1, stepKeys.length - 1);
      const nextStepValue = stepKeys[nextIndex];

      if (nextStepValue) {
        await store.setValueWithValidation(nextStepValue, "next");
      }
    },
    [propsRef, isDisabled, currentIndex, stepKeys, store]
  );

  const NextPrimitive = asChild ? Slot.Root : "button";

  return <NextPrimitive data-slot="stepper-next" disabled={isDisabled} type="button" {...props} onClick={onClick} />;
}

/**
 * @deprecated Use `StepperNext`.
 * @alias
 */
export const StepperNextTrigger = StepperNext;
/** @deprecated Use `StepperNextProps`. */
export type StepperNextTriggerProps = StepperNextProps;
