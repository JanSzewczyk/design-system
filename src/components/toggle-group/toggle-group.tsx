import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import * as React from "react";

import { type ToggleSize, type ToggleVariant } from "~/components/toggle/toggle.types";
import { cn } from "~/utils";

import { ToggleGroupContext } from "./toggle-group.context";

type ToggleGroupRootProps = React.ComponentProps<typeof ToggleGroupPrimitive.Root>;

export type ToggleGroupProps = ToggleGroupRootProps & {
  /**
   * How many items can be on at the same time: one (`single`) or any number (`multiple`). It also sets the type of
   * `value`: a string, or an array of strings.
   */
  type: "single" | "multiple";
  /**
   * Direction the items are laid out in. All four arrow keys move focus in both layouts.
   * @default "horizontal"
   */
  orientation?: ToggleGroupRootProps["orientation"];
  /**
   * Reading direction. In `"rtl"` the left and right arrow keys are swapped. Set it on the group: a `dir` on a parent
   * element is not read.
   * @default "ltr"
   */
  dir?: ToggleGroupRootProps["dir"];
  /**
   * Moves focus from the last item back to the first with the arrow keys, and the other way.
   * @default true
   */
  loop?: ToggleGroupRootProps["loop"];
  /**
   * Renders the single child element with the group's props instead of a `div`.
   * @default false
   */
  asChild?: ToggleGroupRootProps["asChild"];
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
   * @default 0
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
