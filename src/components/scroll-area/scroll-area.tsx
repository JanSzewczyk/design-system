import { ScrollArea as ScrollAreaPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { ScrollBar } from "./scroll-bar";

type ScrollAreaRootProps = React.ComponentProps<typeof ScrollAreaPrimitive.Root>;

export type ScrollAreaProps = Omit<ScrollAreaRootProps, "type" | "dir" | "scrollHideDelay"> & {
  /**
   * When the scrollbars are visible: `auto` shows them only when the content overflows, `always` keeps them
   * visible, `scroll` shows them while scrolling, `hover` shows them while scrolling or hovering.
   * @default "hover"
   */
  type?: ScrollAreaRootProps["type"];
  /**
   * Reading direction. Inherited from the document when not set.
   */
  dir?: ScrollAreaRootProps["dir"];
  /**
   * Milliseconds before the scrollbars hide after the pointer leaves or scrolling stops. Applies to the `hover` and
   * `scroll` types.
   * @default 600
   */
  scrollHideDelay?: ScrollAreaRootProps["scrollHideDelay"];
};

/**
 * Augments native scrolling with a styled, theme-aware scrollbar that looks the same in every browser.
 *
 * @summary Gives a scrollable region of fixed size a consistent scrollbar.
 */
export function ScrollArea({ className, children, type = "hover", scrollHideDelay = 600, ...props }: ScrollAreaProps) {
  return (
    <ScrollAreaPrimitive.Root
      className={cn("relative", className)}
      data-slot="scroll-area"
      scrollHideDelay={scrollHideDelay}
      type={type}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        className="focus-visible:ring-ring/50 size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:outline-1"
        data-slot="scroll-area-viewport"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}
