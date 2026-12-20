import { Toggle as TogglePrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { toggleVariants } from "./toggle.styles";
import { type ToggleSize, type ToggleVariant } from "./toggle.types";

export type ToggleProps = React.ComponentProps<typeof TogglePrimitive.Root> & {
  /**
   * Visual style of the toggle: transparent, or `outline` with a border.
   * @default "default"
   */
  variant?: ToggleVariant;
  /**
   * Height and padding of the toggle.
   * @default "default"
   */
  size?: ToggleSize;
};

/**
 * A two-state button that is either on or off.
 *
 * @summary Turns a single option on or off, such as bold text in a toolbar.
 */
export function Toggle({ className, variant = "default", size = "default", ...props }: ToggleProps) {
  return (
    <TogglePrimitive.Root className={cn(toggleVariants({ size, variant }), className)} data-slot="toggle" {...props} />
  );
}
