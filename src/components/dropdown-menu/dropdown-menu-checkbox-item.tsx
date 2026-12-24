import { CheckIcon } from "lucide-react";
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type CheckboxItemPrimitiveProps = React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>;

export type DropdownMenuCheckboxItemProps = CheckboxItemPrimitiveProps & {
  /**
   * Whether the item is checked. `"indeterminate"` marks a partly checked state. Use it with `onCheckedChange`.
   * @default false
   */
  checked?: CheckboxItemPrimitiveProps["checked"];
  /**
   * Called with the new checked state when the user picks the item.
   */
  onCheckedChange?: CheckboxItemPrimitiveProps["onCheckedChange"];
  /**
   * Indents the content to line it up with items that have an icon. Leave it out for no indent.
   */
  inset?: boolean;
  /**
   * Dims the item and stops interaction. The arrow keys skip it.
   * @default false
   */
  disabled?: CheckboxItemPrimitiveProps["disabled"];
  /**
   * Called when the user picks the item with the mouse or keyboard. Call `event.preventDefault()` to keep the menu open.
   */
  onSelect?: CheckboxItemPrimitiveProps["onSelect"];
  /**
   * Text matched when the user types to find the item. Set it when the content is not plain text.
   */
  textValue?: CheckboxItemPrimitiveProps["textValue"];
};

/** An item that turns an option on or off. */
export function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: DropdownMenuCheckboxItemProps) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      checked={checked}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded py-1 ps-1.5 pe-8 text-sm outline-hidden select-none data-inset:ps-7",
        "focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      data-inset={inset}
      data-slot="dropdown-menu-checkbox-item"
      {...props}
    >
      <span
        className="pointer-events-none absolute end-2 flex items-center justify-center"
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
}
