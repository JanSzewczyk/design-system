import { Slider as SliderPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type SliderRootProps = React.ComponentProps<typeof SliderPrimitive.Root>;

type DocumentedRootProps =
  | "defaultValue"
  | "value"
  | "onValueChange"
  | "onValueCommit"
  | "min"
  | "max"
  | "step"
  | "minStepsBetweenThumbs"
  | "preserveThumbOrder"
  | "orientation"
  | "dir"
  | "inverted"
  | "thumbAlignment"
  | "disabled"
  | "name"
  | "form"
  | "asChild";

export type SliderProps = Omit<SliderRootProps, DocumentedRootProps> & {
  /**
   * Values when the slider is first rendered, one per thumb. Use it when you do not need to control the state.
   * Pass `value` or `defaultValue`: the slider renders one thumb per entry.
   */
  defaultValue?: SliderRootProps["defaultValue"];
  /**
   * Controlled values, one per thumb. Use with `onValueChange`.
   */
  value?: SliderRootProps["value"];
  /**
   * Called on every change while the user drags or presses a key.
   */
  onValueChange?: SliderRootProps["onValueChange"];
  /**
   * Called once when an interaction ends (pointer released, key pressed). Use it to save the final value.
   */
  onValueCommit?: SliderRootProps["onValueCommit"];
  /**
   * The lowest value.
   * @default 0
   */
  min?: SliderRootProps["min"];
  /**
   * The highest value.
   * @default 100
   */
  max?: SliderRootProps["max"];
  /**
   * The interval between values. PageUp, PageDown and Shift + arrows move by ten steps.
   * @default 1
   */
  step?: SliderRootProps["step"];
  /**
   * The smallest number of steps allowed between two thumbs.
   * @default 0
   */
  minStepsBetweenThumbs?: SliderRootProps["minStepsBetweenThumbs"];
  /**
   * Keeps thumbs in their order: a dragged thumb stops at its neighbour instead of crossing it.
   * @default false
   */
  preserveThumbOrder?: SliderRootProps["preserveThumbOrder"];
  /**
   * Layout and arrow-key axis. A vertical slider needs a height.
   * @default "horizontal"
   */
  orientation?: SliderRootProps["orientation"];
  /**
   * Reading direction; inherited when not set. In `"rtl"` the range fills from the right and ArrowRight decreases the value.
   */
  dir?: SliderRootProps["dir"];
  /**
   * Fills the range from the end of the track and reverses the horizontal arrow keys.
   * @default false
   */
  inverted?: SliderRootProps["inverted"];
  /**
   * How thumbs sit at the ends of the track: inside it (`"edge-proportional"`, `"edge"`) or centred on its ends (`"center"`).
   * @default "edge-proportional"
   */
  thumbAlignment?: SliderRootProps["thumbAlignment"];
  /**
   * Stops all interaction and dims the slider.
   * @default false
   */
  disabled?: SliderRootProps["disabled"];
  /**
   * Submits each thumb's value with the surrounding form (`name` for one thumb, `name[]` for several).
   */
  name?: SliderRootProps["name"];
  /**
   * The id of a form to submit with when the slider is outside it.
   */
  form?: SliderRootProps["form"];
  /**
   * Renders the root as its single child element instead of a `span`.
   * @default false
   */
  asChild?: SliderRootProps["asChild"];
  /**
   * Accessible name of each thumb, in thumb order (e.g. `["Minimum price", "Maximum price"]`). Required for every
   * slider: thumbs have no visible label.
   */
  thumbLabels?: Array<string>;
};

/**
 * An input where the user selects one value, or a range, by dragging a thumb along a track.
 *
 * @summary Lets the user pick a value or a range on a continuous scale.
 */
export function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  step = 1,
  minStepsBetweenThumbs = 0,
  preserveThumbOrder = false,
  orientation = "horizontal",
  inverted = false,
  thumbAlignment = "edge-proportional",
  disabled = false,
  asChild = false,
  thumbLabels,
  ...props
}: SliderProps) {
  const _values = React.useMemo(
    () => (Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min, max]),
    [value, defaultValue, min, max]
  );

  return (
    <SliderPrimitive.Root
      asChild={asChild}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className
      )}
      data-slot="slider"
      defaultValue={defaultValue}
      disabled={disabled}
      inverted={inverted}
      max={max}
      min={min}
      minStepsBetweenThumbs={minStepsBetweenThumbs}
      orientation={orientation}
      preserveThumbOrder={preserveThumbOrder}
      step={step}
      thumbAlignment={thumbAlignment}
      value={value}
      {...props}
    >
      <SliderPrimitive.Track
        className="bg-muted relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
        data-slot="slider-track"
      >
        <SliderPrimitive.Range
          className="bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
          data-slot="slider-range"
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          aria-label={thumbLabels?.[index]}
          className="border-primary bg-background ring-ring/50 block size-4 shrink-0 rounded-full border shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
          data-slot="slider-thumb"
          // biome-ignore lint/suspicious/noArrayIndexKey: thumbs are positional and never reorder
          key={index}
        />
      ))}
    </SliderPrimitive.Root>
  );
}
