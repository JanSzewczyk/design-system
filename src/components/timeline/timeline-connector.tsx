import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

import { TIMELINE_CONNECTOR_NAME } from "./timeline.constants";
import { useTimelineContext } from "./timeline.context";
import { selectors, useStore, useStoreContext } from "./timeline.store";
import { timelineConnectorVariants } from "./timeline-connector.styles";
import { useTimelineItemContext } from "./timeline-item.context";

export type TimelineConnectorProps = React.ComponentProps<"div"> & {
  /**
   * Renders the single child element with the part's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
  /**
   * Renders the connector on the last item too, where it is left out by default.
   * @default false
   */
  forceMount?: boolean;
};

export function TimelineConnector({ asChild = false, forceMount, className, ...props }: TimelineConnectorProps) {
  const { orientation, variant, activeIndex } = useTimelineContext(TIMELINE_CONNECTOR_NAME);
  const { id, status, isAlternateRight } = useTimelineItemContext(TIMELINE_CONNECTOR_NAME);

  const store = useStoreContext(TIMELINE_CONNECTOR_NAME);
  const nextItemStatus = useStore(store, selectors.nextItemStatus, id, activeIndex);

  const isLastItem = nextItemStatus === undefined;

  if (!forceMount && isLastItem) return null;

  const isConnectorCompleted = nextItemStatus === "completed" || nextItemStatus === "active";

  const ConnectorPrimitive = asChild ? Slot.Root : "div";

  return (
    <ConnectorPrimitive
      aria-hidden="true"
      data-completed={isConnectorCompleted ? "" : undefined}
      data-orientation={orientation}
      data-slot="timeline-connector"
      data-status={status}
      {...props}
      className={cn(
        timelineConnectorVariants({
          className,
          isAlternateRight,
          isCompleted: isConnectorCompleted,
          orientation,
          variant
        })
      )}
    />
  );
}
