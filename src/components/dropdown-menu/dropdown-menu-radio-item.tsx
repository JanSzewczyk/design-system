import { CheckIcon } from "lucide-react";
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type RadioItemPrimitiveProps = React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>;

export type DropdownMenuRadioItemProps = RadioItemPrimitiveProps & {
  /**
   * Identifies the item in the `value` of its `DropdownMenuRadioGroup`.
   */
  value: RadioItemPrimitiveProps["value"];
  /**
   * Indents the content to line it up with items that have an icon. Leave it out for no indent.
   */
  inset?: boolean;
  /**
   * Dims the item and stops interaction. The arrow keys skip it.
   * @default false
   */
  disabled?: RadioItemPrimitiveProps["disabled"];
  /**
   * Called when the user picks the item with the mouse or keyboard. Call `event.preventDefault()` to keep the menu open.
   */
  onSelect?: RadioItemPrimitiveProps["onSelect"];
  /**
   * Text matched when the user types to find the item. Set it when the content is not plain text.
   */
  textValue?: RadioItemPrimitiveProps["textValue"];
};

/** One option of a `DropdownMenuRadioGroup`. */
export function DropdownMenuRadioItem({ className, children, inset, ...props }: DropdownMenuRadioItemProps) {
  return (
    <DropdownMenuPrimitive.RadioItem
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded py-1 ps-1.5 pe-8 text-sm outline-hidden select-none",
        "focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        "data-inset:ps-7",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      data-inset={inset}
      data-slot="dropdown-menu-radio-item"
      {...props}
    >
      <span
        className="pointer-events-none absolute end-2 flex items-center justify-center"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
}
