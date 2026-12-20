import { Direction, Slot } from "radix-ui";
import * as React from "react";
import { useIsomorphicLayoutEffect } from "~/hooks";
import { cn } from "~/utils";

import { StepperContext, type StepperContextValue } from "./stepper.context";
import { createStepperStore, type StepperStoreContext, StoreContext } from "./stepper.store";
import {
  type StepperActivationMode,
  type StepperDirection,
  type StepperNavigationDirection,
  type StepperOrientation
} from "./stepper.types";
import { NOOP } from "./stepper.utils";

export type StepperProps = React.ComponentProps<"div"> & {
  /**
   * The active step value. Use with `onValueChange` to control the stepper.
   */
  value?: string;
  /**
   * The step active on first render when the stepper is uncontrolled.
   */
  defaultValue?: string;
  /**
   * Called when navigation asks for another step.
   */
  onValueChange?: (value: string) => void;
  /**
   * Called when a step's `completed` prop changes.
   */
  onValueComplete?: (value: string, completed: boolean) => void;
  /**
   * Called when a step registers.
   */
  onValueAdd?: (value: string) => void;
  /**
   * Called when a step unregisters.
   */
  onValueRemove?: (value: string) => void;
  /**
   * Checks whether navigation to `value` may happen. Return `false` (or a promise of it) to stay on the current step.
   */
  onValidate?: (value: string, direction: StepperNavigationDirection) => boolean | Promise<boolean>;
  /**
   * `automatic` activates a step when its trigger receives keyboard focus; `manual` waits for Enter or Space.
   * @default "automatic"
   */
  activationMode?: StepperActivationMode;
  /**
   * Reading direction. Defaults to the closest `DirectionProvider`, else `ltr`.
   */
  dir?: StepperDirection;
  /**
   * Layout and arrow-key axis of the stepper.
   * @default "horizontal"
   */
  orientation?: StepperOrientation;
  /**
   * Disables every step.
   * @default false
   */
  disabled?: boolean;
  /**
   * Keyboard focus wraps from the last trigger to the first and back.
   * @default false
   */
  loop?: boolean;
  /**
   * Triggers only show progress; clicking or focusing them does not change the step.
   * @default false
   */
  nonInteractive?: boolean;
  /**
   * Render the child element instead of a `div`, merging props onto it.
   * @default false
   */
  asChild?: boolean;
};

/**
 * A sequence of steps with indicators, titles, panels and navigation between them.
 *
 * @summary Guides the user through a multi-step process, such as a wizard or a checkout.
 */
export function Stepper({
  value,
  defaultValue,
  onValueChange,
  onValueComplete,
  onValueAdd,
  onValueRemove,
  onValidate,
  dir: dirProp,
  orientation = "horizontal",
  activationMode = "automatic",
  asChild,
  disabled = false,
  nonInteractive = false,
  loop = false,
  className,
  id,
  ...props
}: StepperProps) {
  const storeContext: StepperStoreContext = {
    isValueControlled: value !== undefined,
    onValidate,
    onValueAdd: onValueAdd ?? NOOP,
    onValueChange: onValueChange ?? NOOP,
    onValueComplete: onValueComplete ?? NOOP,
    onValueRemove: onValueRemove ?? NOOP
  };

  const [store] = React.useState(() => {
    const store = createStepperStore({
      hasValidate: onValidate !== undefined,
      steps: new Map(),
      value: value ?? defaultValue ?? ""
    });
    store.setContext(storeContext);
    return store;
  });

  useIsomorphicLayoutEffect(() => {
    store.setContext(storeContext);
  });

  useIsomorphicLayoutEffect(() => {
    if (value === undefined) return;
    store.set("value", value);
  }, [store, value]);

  const hasValidate = onValidate !== undefined;

  useIsomorphicLayoutEffect(() => {
    store.update({ hasValidate });
  }, [store, hasValidate]);

  const dir = Direction.useDirection(dirProp);

  const instanceId = React.useId();
  const rootId = id ?? instanceId;

  const contextValue = React.useMemo<StepperContextValue>(
    () => ({
      activationMode,
      dir,
      disabled,
      loop,
      nonInteractive,
      orientation,
      rootId
    }),
    [rootId, dir, orientation, activationMode, disabled, nonInteractive, loop]
  );

  const RootPrimitive = asChild ? Slot.Root : "div";

  return (
    <StoreContext.Provider value={store}>
      <StepperContext.Provider value={contextValue}>
        <RootPrimitive
          data-disabled={disabled ? "" : undefined}
          data-orientation={orientation}
          data-slot="stepper"
          dir={dir}
          id={rootId}
          {...props}
          className={cn("flex gap-6", orientation === "horizontal" ? "w-full flex-col" : "flex-row", className)}
        />
      </StepperContext.Provider>
    </StoreContext.Provider>
  );
}
