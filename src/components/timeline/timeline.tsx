import { Direction, Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

import { TimelineContext, type TimelineContextValue } from "./timeline.context";
import { createStore, StoreContext } from "./timeline.store";
import { timelineVariants } from "./timeline.styles";
import { type TimelineDirection, type TimelineOrientation, type TimelineVariant } from "./timeline.types";

export type TimelineProps = React.ComponentProps<"div"> & {
  /**
   * Renders the single child element with the timeline's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
  /**
   * Text direction. Defaults to the direction of the nearest `Direction` provider.
   */
  dir?: TimelineDirection;
  /**
   * Direction the line runs in.
   * @default "vertical"
   */
  orientation?: TimelineOrientation;
  /**
   * Layout of the items: on one side of the line, or `alternate` on both sides.
   * @default "default"
   */
  variant?: TimelineVariant;
  /**
   * Zero-based index of the current item. Items before it are completed, items after it are pending.
   */
  activeIndex?: number;
};

/**
 * A list of events on a vertical or horizontal line, each with a dot, a time, a title and a description.
 *
 * @summary Shows events in chronological order or the progress of a process.
 */
export function Timeline({
  orientation = "vertical",
  variant = "default",
  dir: dirProp,
  activeIndex,
  asChild = false,
  className,
  ...props
}: TimelineProps) {
  const dir = Direction.useDirection(dirProp);

  const [store] = React.useState(createStore);

  const contextValue = React.useMemo<TimelineContextValue>(
    () => ({
      activeIndex,
      dir,
      orientation,
      variant
    }),
    [dir, orientation, variant, activeIndex]
  );

  const RootPrimitive = asChild ? Slot.Root : "div";

  return (
    <StoreContext.Provider value={store}>
      <TimelineContext.Provider value={contextValue}>
        <RootPrimitive
          data-orientation={orientation}
          data-slot="timeline"
          data-variant={variant}
          dir={dir}
          role="list"
          {...props}
          className={cn(timelineVariants({ className, orientation, variant }))}
        />
      </TimelineContext.Provider>
    </StoreContext.Provider>
  );
}
