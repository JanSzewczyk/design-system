import { Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { Button } from "~/components/button";
import { PopoverTrigger } from "~/components/popover";

import { COLOR_PICKER_TRIGGER_NAME } from "./color-picker.constants";
import { useColorPickerContext } from "./color-picker.context";

export type ColorPickerTriggerProps = React.ComponentProps<typeof PopoverTrigger> & {
  /**
   * Makes the single child element the trigger instead of a `Button`. Use an element that takes focus.
   * @default false
   */
  asChild?: boolean;
  /**
   * Disables the trigger. A disabled `ColorPicker` disables it as well.
   * @default false
   */
  disabled?: boolean;
};

export function ColorPickerTrigger({ asChild, disabled, ...props }: ColorPickerTriggerProps) {
  const context = useColorPickerContext(COLOR_PICKER_TRIGGER_NAME);

  const isDisabled = disabled || context.disabled;

  const TriggerPrimitive = asChild ? SlotPrimitive.Slot : Button;

  return (
    <PopoverTrigger asChild disabled={isDisabled}>
      <TriggerPrimitive data-slot="color-picker-trigger" {...props} />
    </PopoverTrigger>
  );
}
