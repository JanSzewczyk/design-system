import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type SubContentPrimitiveProps = React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>;

export type DropdownMenuSubContentProps = Omit<SubContentPrimitiveProps, "loop"> & {
  /**
   * Distance from the item that opens the submenu, in pixels.
   * @default 0
   */
  sideOffset?: SubContentPrimitiveProps["sideOffset"];
  /**
   * Shift in pixels along the edge of the item that opens the submenu.
   * @default 0
   */
  alignOffset?: SubContentPrimitiveProps["alignOffset"];
  /**
   * Moves the menu to keep it in view when it would leave the screen.
   * @default true
   */
  avoidCollisions?: SubContentPrimitiveProps["avoidCollisions"];
  /**
   * Smallest distance in pixels between the menu and the edge of the screen, for all sides or per side.
   * @default 0
   */
  collisionPadding?: SubContentPrimitiveProps["collisionPadding"];
  /**
   * Moves focus from the last item back to the first with the arrow keys, and the other way.
   * @default false
   */
  loop?: SubContentPrimitiveProps["loop"];
  /**
   * Called when the user presses Escape. Escape closes the whole menu; call `event.preventDefault()` to
   * keep it open.
   */
  onEscapeKeyDown?: SubContentPrimitiveProps["onEscapeKeyDown"];
};

/** The floating panel of a submenu. Wrap it in `DropdownMenuPortal`. */
export function DropdownMenuSubContent({ className, ...props }: DropdownMenuSubContentProps) {
  return (
    <DropdownMenuPrimitive.SubContent
      className={cn(
        "bg-popover text-popover-foreground ring-foreground/10 z-50 min-w-[96px] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded p-1 shadow-lg ring-1 duration-100",
        "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        "data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=closed]:animate-out data-[state=open]:animate-in",
        className
      )}
      data-slot="dropdown-menu-sub-content"
      {...props}
    />
  );
}
