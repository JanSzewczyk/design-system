import { ScrollArea as ScrollAreaPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type ScrollBarRootProps = React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>;

export type ScrollBarProps = Omit<ScrollBarRootProps, "orientation" | "forceMount"> & {
  /**
   * The axis the scrollbar controls. Render a `horizontal` one inside `ScrollArea` for content wider than the area.
   * @default "vertical"
   */
  orientation?: ScrollBarRootProps["orientation"];
  /**
   * Keeps the scrollbar mounted while hidden, for use with animation libraries.
   */
  forceMount?: ScrollBarRootProps["forceMount"];
};

export function ScrollBar({ className, orientation = "vertical", ...props }: ScrollBarProps) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      className={cn(
        "flex touch-none p-px transition-colors select-none",
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2.5 data-[orientation=vertical]:border-l data-[orientation=vertical]:border-l-transparent",
        "data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:border-t data-[orientation=horizontal]:border-t-transparent",
        className
      )}
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb
        className="bg-border relative flex-1 rounded-full"
        data-slot="scroll-area-thumb"
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  );
}
