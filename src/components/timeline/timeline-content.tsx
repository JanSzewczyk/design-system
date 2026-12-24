import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

import { TIMELINE_CONTENT_NAME } from "./timeline.constants";
import { useTimelineContext } from "./timeline.context";
import { timelineContentVariants } from "./timeline-content.styles";
import { useTimelineItemContext } from "./timeline-item.context";

export type TimelineContentProps = React.ComponentProps<"div"> & {
  /**
   * Renders the single child element with the part's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

export function TimelineContent({ asChild = false, className, ...props }: TimelineContentProps) {
  const { variant, orientation } = useTimelineContext(TIMELINE_CONTENT_NAME);
  const { status, isAlternateRight } = useTimelineItemContext(TIMELINE_CONTENT_NAME);

  const ContentPrimitive = asChild ? Slot.Root : "div";

  return (
    <ContentPrimitive
      data-slot="timeline-content"
      data-status={status}
      {...props}
      className={cn(
        timelineContentVariants({
          className,
          isAlternateRight,
          orientation,
          variant
        })
      )}
    />
  );
}
