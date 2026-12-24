import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type ContentPrimitiveProps = React.ComponentProps<typeof DropdownMenuPrimitive.Content>;

export type DropdownMenuContentProps = Omit<ContentPrimitiveProps, "loop" | "onCloseAutoFocus"> & {
  /**
   * Side of the trigger the menu opens on. It flips to the opposite side when there is no room.
   * @default "bottom"
   */
  side?: ContentPrimitiveProps["side"];
  /**
   * Distance from the trigger in pixels.
   * @default 4
   */
  sideOffset?: ContentPrimitiveProps["sideOffset"];
  /**
   * Which edge of the trigger the menu lines up with.
   * @default "start"
   */
  align?: ContentPrimitiveProps["align"];
  /**
   * Shift in pixels from the `start` or `end` alignment.
   * @default 0
   */
  alignOffset?: ContentPrimitiveProps["alignOffset"];
  /**
   * Moves the menu to keep it in view when it would leave the screen.
   * @default true
   */
  avoidCollisions?: ContentPrimitiveProps["avoidCollisions"];
  /**
   * Smallest distance in pixels between the menu and the edge of the screen, for all sides or per side.
   * @default 0
   */
  collisionPadding?: ContentPrimitiveProps["collisionPadding"];
  /**
   * Moves focus from the last item back to the first with the arrow keys, and the other way.
   * @default false
   */
  loop?: ContentPrimitiveProps["loop"];
  /**
   * Called when focus returns to the trigger on close. Call `event.preventDefault()` to focus something else.
   */
  onCloseAutoFocus?: ContentPrimitiveProps["onCloseAutoFocus"];
  /**
   * Called when the user presses Escape. Call `event.preventDefault()` to keep the menu open.
   */
  onEscapeKeyDown?: ContentPrimitiveProps["onEscapeKeyDown"];
  /**
   * Called when the user clicks or moves focus outside the menu. Call `event.preventDefault()` to keep it open.
   */
  onInteractOutside?: ContentPrimitiveProps["onInteractOutside"];
};

/** The floating panel that holds the items, with its portal. */
export function DropdownMenuContent({
  className,
  align = "start",
  sideOffset = 4,
  ...props
}: DropdownMenuContentProps) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        align={align}
        className={cn(
          "bg-popover text-popover-foreground ring-foreground/10 z-50 max-h-(--radix-dropdown-menu-content-available-height) w-(--radix-dropdown-menu-trigger-width) min-w-32 origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded p-1 shadow-md ring-1 duration-100",
          "data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:overflow-hidden",
          "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          className
        )}
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}
