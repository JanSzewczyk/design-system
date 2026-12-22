import { Popover as PopoverPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type ContentPrimitiveProps = React.ComponentProps<typeof PopoverPrimitive.Content>;

export type PopoverContentProps = Omit<
  ContentPrimitiveProps,
  "onCloseAutoFocus" | "onEscapeKeyDown" | "onInteractOutside" | "onOpenAutoFocus"
> & {
  /**
   * Side of the trigger the popover opens on. It flips to the opposite side when there is no room.
   * @default "bottom"
   */
  side?: ContentPrimitiveProps["side"];
  /**
   * Distance from the trigger in pixels.
   * @default 4
   */
  sideOffset?: ContentPrimitiveProps["sideOffset"];
  /**
   * Which edge of the trigger the popover lines up with.
   * @default "center"
   */
  align?: ContentPrimitiveProps["align"];
  /**
   * Shift in pixels from the `start` or `end` alignment.
   * @default 0
   */
  alignOffset?: ContentPrimitiveProps["alignOffset"];
  /**
   * Moves the popover to keep it in view when it would leave the screen.
   * @default true
   */
  avoidCollisions?: ContentPrimitiveProps["avoidCollisions"];
  /**
   * Smallest distance in pixels between the popover and the edge of the screen, for all sides or per side.
   * @default 0
   */
  collisionPadding?: ContentPrimitiveProps["collisionPadding"];
  /**
   * Called when focus moves into the popover on open. Call `event.preventDefault()` to focus something else.
   */
  onOpenAutoFocus?: ContentPrimitiveProps["onOpenAutoFocus"];
  /**
   * Called when focus returns to the trigger on close. Call `event.preventDefault()` to focus something else.
   */
  onCloseAutoFocus?: ContentPrimitiveProps["onCloseAutoFocus"];
  /**
   * Called when the user presses Escape. Call `event.preventDefault()` to keep the popover open.
   */
  onEscapeKeyDown?: ContentPrimitiveProps["onEscapeKeyDown"];
  /**
   * Called when the user clicks or moves focus outside the popover. Call `event.preventDefault()` to keep it open.
   */
  onInteractOutside?: ContentPrimitiveProps["onInteractOutside"];
};

export function PopoverContent({ className, align = "center", sideOffset = 4, ...props }: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        align={align}
        className={cn(
          "bg-popover text-popover-foreground ring-foreground/10 z-50 flex w-72 origin-(--radix-popover-content-transform-origin) flex-col gap-2.5 rounded p-2.5 text-sm shadow-md ring-1 outline-hidden duration-100",
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=open]:animate-in",
          "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          className
        )}
        data-slot="popover-content"
        sideOffset={sideOffset}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}
