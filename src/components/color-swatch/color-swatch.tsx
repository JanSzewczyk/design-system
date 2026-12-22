import { Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { colorSwatchVariants } from "./color-swatch.styles";
import { type ColorSwatchSize } from "./color-swatch.types";
import { getHasAlpha, getIsCssColor } from "./color-swatch.utils";

export type ColorSwatchProps = React.ComponentProps<"div"> & {
  /**
   * Size of the swatch.
   * @default "default"
   */
  size?: ColorSwatchSize;
  /**
   * Any CSS colour to show. Without a value the swatch shows a diagonal line for "no colour".
   */
  color?: string;
  /**
   * Renders the single child element with the swatch's styles and background instead of a `div`.
   * @default false
   */
  asChild?: boolean;
  /**
   * Dims the swatch, ignores the pointer and sets `aria-disabled` and `data-disabled`.
   * @default false
   */
  disabled?: boolean;
  /**
   * Hides the checkerboard behind a colour with alpha. The colour stays transparent.
   * @default false
   */
  withoutTransparency?: boolean;
};

/**
 * A square that shows a colour, with a checkerboard behind transparent colours.
 *
 * @summary Previews a colour value, such as in a colour picker or a palette.
 */
export function ColorSwatch({
  color,
  size = "default",
  asChild = false,
  disabled = false,
  withoutTransparency = false,
  className,
  style,
  ...props
}: ColorSwatchProps) {
  const colorValue = color?.trim();

  const backgroundStyle = React.useMemo<React.CSSProperties>(() => {
    if (!colorValue) {
      return {
        background:
          "linear-gradient(to bottom right, transparent calc(50% - 1px), var(--error) calc(50% - 1px) calc(50% + 1px), transparent calc(50% + 1px)) no-repeat"
      };
    }

    if (!getIsCssColor(colorValue)) {
      return { backgroundColor: "transparent" };
    }

    if (!withoutTransparency && getHasAlpha(colorValue)) {
      return {
        background: `linear-gradient(${colorValue}, ${colorValue}), repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%) 0% 50% / 10px 10px`
      };
    }

    return { backgroundColor: colorValue };
  }, [colorValue, withoutTransparency]);

  const ariaLabel = !colorValue ? "No color selected" : `Color swatch: ${colorValue}`;

  const Primitive = asChild ? SlotPrimitive.Slot : "div";

  return (
    <Primitive
      aria-disabled={disabled || undefined}
      aria-label={ariaLabel}
      data-disabled={disabled ? "" : undefined}
      data-slot="color-swatch"
      role="img"
      {...(!asChild && { "data-size": size })}
      {...props}
      className={cn(colorSwatchVariants({ size }), className)}
      style={{
        ...backgroundStyle,
        forcedColorAdjust: "none",
        ...style
      }}
    />
  );
}
