import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { type ToggleSize, type ToggleVariant } from "../toggle/toggle.types";

import { ToggleGroupContext } from "./toggle-group.context";

export type ToggleGroupProps = React.ComponentProps<typeof ToggleGroupPrimitive.Root> & {
  /**
   * Visual style of every item: transparent, or `outline` with a border.
   * @default "default"
   */
  variant?: ToggleVariant;
  /**
   * Height and padding of every item.
   * @default "default"
   */
  size?: ToggleSize;
  /**
   * Gap between items in spacing scale units. Use 0 to join items without gap.
   */
  spacing?: number;
};

/**
 * A set of toggle buttons where one or more can be on.
 *
 * @summary Lets the user switch related options on and off, such as text formatting or a view mode in a toolbar.
 */
export function ToggleGroup({
  className,
  variant = "default",
  size = "default",
  spacing = 0,
  orientation = "horizontal",
  children,
  ...props
}: ToggleGroupProps) {
  return (
    <ToggleGroupPrimitive.Root
      className={cn(
        "group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded",
        "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className
      )}
      data-orientation={orientation}
      data-size={size}
      data-slot="toggle-group"
      data-spacing={spacing}
      data-variant={variant}
      style={{ "--gap": spacing } as React.CSSProperties}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ orientation, size, spacing, variant }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  );
}
