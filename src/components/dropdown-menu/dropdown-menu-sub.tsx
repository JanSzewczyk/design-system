import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import * as React from "react";

type SubPrimitiveProps = React.ComponentProps<typeof DropdownMenuPrimitive.Sub>;

export type DropdownMenuSubProps = SubPrimitiveProps & {
  /**
   * Whether the submenu is open. Use it with `onOpenChange` to control the submenu.
   */
  open?: SubPrimitiveProps["open"];
  /**
   * Whether the submenu is open when its parent menu opens and you do not control it.
   * @default false
   */
  defaultOpen?: SubPrimitiveProps["defaultOpen"];
  /**
   * Called with the new open state when the submenu asks to open or close.
   */
  onOpenChange?: SubPrimitiveProps["onOpenChange"];
};

/** Holds the open state of a submenu. */
export function DropdownMenuSub(props: DropdownMenuSubProps) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />;
}
