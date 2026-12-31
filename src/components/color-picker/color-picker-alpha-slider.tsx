import { Slider as SliderPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { COLOR_PICKER_ALPHA_SLIDER_NAME } from "./color-picker.constants";
import { useColorPickerContext } from "./color-picker.context";
import { selectors, useColorPickerStoreContext, useStore } from "./color-picker.store";

export type ColorPickerAlphaSliderProps = Omit<
  React.ComponentProps<typeof SliderPrimitive.Root>,
  "aria-label" | "onValueChange"
> & {
  /**
   * Accessible name of the slider's thumb.
   * @default "Alpha"
   */
  "aria-label"?: string;
  /** Called with the new value, `[0-100]`, when the user moves the thumb. */
  onValueChange?: (value: Array<number>) => void;
};

export function ColorPickerAlphaSlider({
  "aria-label": ariaLabel = "Alpha",
  className,
  onValueChange: onValueChangeProp,
  ...props
}: ColorPickerAlphaSliderProps) {
  const context = useColorPickerContext(COLOR_PICKER_ALPHA_SLIDER_NAME);
  const store = useColorPickerStoreContext(COLOR_PICKER_ALPHA_SLIDER_NAME);

  const color = useStore(store, selectors.color);
  const hsv = useStore(store, selectors.hsv);

  const onValueChange = React.useCallback(
    (values: Array<number>) => {
      const alpha = (values[0] ?? 0) / 100;
      const newColor = { ...color, a: alpha };
      const newHsv = { ...hsv, a: alpha };
      store.setColor(newColor, newHsv);
      onValueChangeProp?.(values);
    },
    [color, hsv, store, onValueChangeProp]
  );

  const gradientColor = `rgb(${color?.r ?? 0}, ${color?.g ?? 0}, ${color?.b ?? 0})`;

  return (
    <SliderPrimitive.Root
      data-slot="color-picker-alpha-slider"
      {...props}
      className={cn("relative flex w-full touch-none items-center select-none", className)}
      disabled={context.disabled}
      max={100}
      onValueChange={onValueChange}
      step={1}
      value={[Math.round((color?.a ?? 1) * 100)]}
    >
      <SliderPrimitive.Track
        className="relative h-3 w-full grow overflow-hidden rounded-full"
        style={{
          background:
            "linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)",
          backgroundPosition: "0 0, 0 4px, 4px -4px, -4px 0px",
          backgroundSize: "8px 8px"
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `linear-gradient(to right, transparent, ${gradientColor})`
          }}
        />
        <SliderPrimitive.Range className="absolute h-full" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        aria-label={ariaLabel}
        className="border-primary/50 bg-background focus-visible:ring-ring block size-3 rounded-full border shadow transition-colors focus-visible:ring-1 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
      />
    </SliderPrimitive.Root>
  );
}
