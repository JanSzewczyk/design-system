import { Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { colorSwatchVariants } from "~/components/color-swatch/color-swatch.styles";
import { type ColorSwatchSize } from "~/components/color-swatch/color-swatch.types";
import { getHasAlpha, getIsCssColor } from "~/components/color-swatch/color-swatch.utils";
import { cn } from "~/utils";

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
   * Marks the swatch as disabled with `aria-disabled` and `data-disabled`.
   * @default false
   */
  disabled?: boolean;
  /**
   * Shows a colour with alpha as opaque, without the checkerboard behind it.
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
          "linear-gradient(to bottom right, transparent calc(50% - 1px), hsl(var(--destructive)) calc(50% - 1px) calc(50% + 1px), transparent calc(50% + 1px)) no-repeat"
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
