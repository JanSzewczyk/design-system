import { Slider as SliderPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { COLOR_PICKER_HUE_SLIDER_NAME } from "./color-picker.constants";
import { useColorPickerContext } from "./color-picker.context";
import { selectors, useColorPickerStoreContext, useStore } from "./color-picker.store";
import { type HSVColorValue } from "./color-picker.types";
import { hsvToRgb } from "./color-picker.utils";

export type ColorPickerHueSliderProps = Omit<
  React.ComponentProps<typeof SliderPrimitive.Root>,
  "aria-label" | "onValueChange"
> & {
  /**
   * Accessible name of the slider's thumb.
   * @default "Hue"
   */
  "aria-label"?: string;
  /** Called with the new value, `[0-360]`, when the user moves the thumb. */
  onValueChange?: (value: Array<number>) => void;
};

export function ColorPickerHueSlider({
  "aria-label": ariaLabel = "Hue",
  className,
  onValueChange: onValueChangeProp,
  ...props
}: ColorPickerHueSliderProps) {
  const context = useColorPickerContext(COLOR_PICKER_HUE_SLIDER_NAME);
  const store = useColorPickerStoreContext(COLOR_PICKER_HUE_SLIDER_NAME);

  const hsv = useStore(store, selectors.hsv);

  const onValueChange = React.useCallback(
    (values: Array<number>) => {
      const newHsv: HSVColorValue = {
        a: hsv?.a ?? 1,
        h: values[0] ?? 0,
        s: hsv?.s ?? 0,
        v: hsv?.v ?? 0
      };
      store.setColor(hsvToRgb(newHsv), newHsv);
      onValueChangeProp?.(values);
    },
    [hsv, store, onValueChangeProp]
  );

  return (
    <SliderPrimitive.Root
      data-slot="color-picker-hue-slider"
      {...props}
      className={cn("relative flex w-full touch-none items-center select-none", className)}
      disabled={context.disabled}
      max={360}
      onValueChange={onValueChange}
      step={1}
      value={[hsv?.h ?? 0]}
    >
      <SliderPrimitive.Track className="relative h-3 w-full grow overflow-hidden rounded-full bg-[linear-gradient(to_right,#ff0000_0%,#ffff00_16.66%,#00ff00_33.33%,#00ffff_50%,#0000ff_66.66%,#ff00ff_83.33%,#ff0000_100%)]">
        <SliderPrimitive.Range className="absolute h-full" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        aria-label={ariaLabel}
        className="border-primary/50 bg-background focus-visible:ring-ring block size-3 rounded-full border shadow transition-colors focus-visible:ring-1 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
      />
    </SliderPrimitive.Root>
  );
}
