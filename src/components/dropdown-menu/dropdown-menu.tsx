import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import * as React from "react";

type RootPrimitiveProps = React.ComponentProps<typeof DropdownMenuPrimitive.Root>;

export type DropdownMenuProps = RootPrimitiveProps & {
  /**
   * Whether the menu is open. Use it with `onOpenChange` to control the menu.
   */
  open?: RootPrimitiveProps["open"];
  /**
   * Whether the menu is open on first render when you do not control it.
   * @default false
   */
  defaultOpen?: RootPrimitiveProps["defaultOpen"];
  /**
   * Called with the new open state when the menu asks to open or close.
   */
  onOpenChange?: RootPrimitiveProps["onOpenChange"];
  /**
   * Blocks interaction with the rest of the page and hides it from screen readers while the menu is open.
   * @default true
   */
  modal?: RootPrimitiveProps["modal"];
  /**
   * Reading direction. In `"rtl"` the menu is mirrored, and so are the arrow keys that open and close a submenu.
   */
  dir?: RootPrimitiveProps["dir"];
};

/**
 * A menu of actions or options that opens from a trigger.
 *
 * @summary Offers a list of actions or options that takes no space on the page until the user opens it.
 */
export function DropdownMenu(props: DropdownMenuProps) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}
