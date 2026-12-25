import { Tooltip as TooltipPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type ContentPrimitiveProps = React.ComponentProps<typeof TooltipPrimitive.Content>;

export type TooltipContentProps = Omit<
  ContentPrimitiveProps,
  "aria-label" | "onEscapeKeyDown" | "onPointerDownOutside"
> & {
  /**
   * Side of the trigger the tooltip opens on. It flips to the opposite side when there is no room.
   * @default "top"
   */
  side?: ContentPrimitiveProps["side"];
  /**
   * Distance from the trigger in pixels.
   * @default 0
   */
  sideOffset?: ContentPrimitiveProps["sideOffset"];
  /**
   * Which edge of the trigger the tooltip lines up with.
   * @default "center"
   */
  align?: ContentPrimitiveProps["align"];
  /**
   * Shift in pixels from the `start` or `end` alignment.
   * @default 0
   */
  alignOffset?: ContentPrimitiveProps["alignOffset"];
  /**
   * Moves the tooltip to keep it in view when it would leave the screen.
   * @default true
   */
  avoidCollisions?: ContentPrimitiveProps["avoidCollisions"];
  /**
   * Smallest distance in pixels between the tooltip and the edge of the screen, for all sides or per side.
   * @default 0
   */
  collisionPadding?: ContentPrimitiveProps["collisionPadding"];
  /**
   * Text that screen readers announce instead of the content.
   */
  "aria-label"?: ContentPrimitiveProps["aria-label"];
  /**
   * Called when the user presses Escape. Call `event.preventDefault()` to keep the tooltip open.
   */
  onEscapeKeyDown?: ContentPrimitiveProps["onEscapeKeyDown"];
  /**
   * Called when the user presses the pointer outside the tooltip. Call `event.preventDefault()` to keep it open.
   */
  onPointerDownOutside?: ContentPrimitiveProps["onPointerDownOutside"];
};

export function TooltipContent({ className, sideOffset = 0, children, ...props }: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        className={cn(
          "bg-foreground text-background animate-in fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 z-50 inline-flex w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin) items-center gap-1.5 rounded px-3 py-1.5 text-xs has-data-[slot=kbd]:pe-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded",
          className
        )}
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="bg-foreground fill-foreground z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}
