import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { type DropdownMenuItemVariantType } from "./dropdown-menu-item.types";

type ItemPrimitiveProps = React.ComponentProps<typeof DropdownMenuPrimitive.Item>;

export type DropdownMenuItemProps = ItemPrimitiveProps & {
  /**
   * Visual style of the item. Use `"error"` for a destructive action.
   * @default "default"
   */
  variant?: DropdownMenuItemVariantType;
  /**
   * Indents the content to line it up with items that have an icon. Leave it out for no indent.
   */
  inset?: boolean;
  /**
   * Dims the item and stops interaction. The arrow keys skip it.
   * @default false
   */
  disabled?: ItemPrimitiveProps["disabled"];
  /**
   * Called when the user picks the item with the mouse or keyboard. Call `event.preventDefault()` to keep the menu open.
   */
  onSelect?: ItemPrimitiveProps["onSelect"];
  /**
   * Text matched when the user types to find the item. Set it when the content is not plain text.
   */
  textValue?: ItemPrimitiveProps["textValue"];
  /**
   * Renders the single child element with the props of this part instead of a `div`.
   * @default false
   */
  asChild?: ItemPrimitiveProps["asChild"];
};

/** An action in the menu. */
export function DropdownMenuItem({ className, inset, variant = "default", ...props }: DropdownMenuItemProps) {
  return (
    <DropdownMenuPrimitive.Item
      className={cn(
        "group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded px-1.5 py-1 text-sm outline-hidden select-none data-inset:ps-7",
        "focus:bg-accent focus:text-accent-foreground not-data-[variant=error]:focus:**:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        "data-[variant=error]:text-error-text data-[variant=error]:focus:bg-error/10 data-[variant=error]:focus:text-error-text dark:data-[variant=error]:focus:bg-error/20 data-[variant=error]:*:[svg]:text-error-text",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      data-inset={inset}
      data-slot="dropdown-menu-item"
      data-variant={variant}
      {...props}
    />
  );
}
