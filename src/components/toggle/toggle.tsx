import { Toggle as TogglePrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { toggleVariants } from "./toggle.styles";
import { type ToggleSize, type ToggleVariant } from "./toggle.types";

type ToggleRootProps = React.ComponentProps<typeof TogglePrimitive.Root>;

type DocumentedRootProps = "pressed" | "defaultPressed" | "onPressedChange" | "disabled" | "asChild";

export type ToggleProps = Omit<ToggleRootProps, DocumentedRootProps> & {
  /**
   * Visual style of the toggle: transparent, or `outline` with a border.
   * @default "default"
   */
  variant?: ToggleVariant;
  /**
   * Height, padding and text size of the toggle.
   * @default "default"
   */
  size?: ToggleSize;
  /**
   * Whether the toggle is on. Update it in `onPressedChange`.
   */
  pressed?: ToggleRootProps["pressed"];
  /**
   * Whether the toggle is on at the start, when you do not control `pressed` yourself.
   * @default false
   */
  defaultPressed?: ToggleRootProps["defaultPressed"];
  /**
   * Called with the new state when the user turns the toggle on or off.
   */
  onPressedChange?: ToggleRootProps["onPressedChange"];
  /**
   * Stops all interaction and dims the toggle.
   * @default false
   */
  disabled?: ToggleRootProps["disabled"];
  /**
   * Renders the child element with the toggle's styles and behaviour instead of a `button`. The child must be a button
   * itself, or the keyboard stops working.
   * @default false
   */
  asChild?: ToggleRootProps["asChild"];
};

/**
 * A two-state button that is either on or off.
 *
 * @summary Turns a single option on or off, such as bold text in a toolbar.
 */
export function Toggle({ className, variant = "default", size = "default", ...props }: ToggleProps) {
  return (
    <TogglePrimitive.Root
      className={cn(toggleVariants({ size, variant }), className)}
      data-size={size}
      data-slot="toggle"
      data-variant={variant}
      {...props}
    />
  );
}
