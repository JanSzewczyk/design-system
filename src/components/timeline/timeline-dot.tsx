import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

import { TIMELINE_DOT_NAME } from "./timeline.constants";
import { useTimelineContext } from "./timeline.context";
import { timelineDotVariants } from "./timeline-dot.styles";
import { useTimelineItemContext } from "./timeline-item.context";

export type TimelineDotProps = React.ComponentProps<"div"> & {
  /**
   * Renders the single child element with the part's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

export function TimelineDot({ asChild = false, className, ...props }: TimelineDotProps) {
  const { orientation, variant } = useTimelineContext(TIMELINE_DOT_NAME);
  const { status, isAlternateRight } = useTimelineItemContext(TIMELINE_DOT_NAME);

  const DotPrimitive = asChild ? Slot.Root : "div";

  return (
    <DotPrimitive
      data-orientation={orientation}
      data-slot="timeline-dot"
      data-status={status}
      {...props}
      className={cn(
        timelineDotVariants({
          className,
          isAlternateRight,
          orientation,
          status,
          variant
        })
      )}
    />
  );
}
