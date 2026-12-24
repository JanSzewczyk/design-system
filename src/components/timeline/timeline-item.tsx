import { Slot } from "radix-ui";
import * as React from "react";
import { useComposedRefs, useIsomorphicLayoutEffect } from "~/hooks";
import { cn } from "~/utils";

import { TIMELINE_ITEM_NAME } from "./timeline.constants";
import { useTimelineContext } from "./timeline.context";
import { selectors, useStore, useStoreContext } from "./timeline.store";
import { type TimelineItemElement, type TimelineStatus } from "./timeline.types";
import { getItemStatus } from "./timeline.utils";
import { TimelineItemContext, type TimelineItemContextValue } from "./timeline-item.context";
import { timelineItemVariants } from "./timeline-item.styles";

export type TimelineItemProps = React.ComponentProps<"div"> & {
  /**
   * Renders the single child element with the part's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

export function TimelineItem({ asChild = false, className, id, ref, ...props }: TimelineItemProps) {
  const { dir, orientation, variant, activeIndex } = useTimelineContext(TIMELINE_ITEM_NAME);
  const store = useStoreContext(TIMELINE_ITEM_NAME);

  const instanceId = React.useId();
  const itemId = id ?? instanceId;
  const itemRef = React.useRef<TimelineItemElement | null>(null);
  const composedRef = useComposedRefs(ref, itemRef);

  const itemIndex = useStore(store, selectors.itemIndex, itemId);

  const status = React.useMemo<TimelineStatus>(() => {
    // The index is -1 until the item registers, which on the server is the whole render.
    return itemIndex < 0 ? "pending" : getItemStatus(itemIndex, activeIndex);
  }, [activeIndex, itemIndex]);

  useIsomorphicLayoutEffect(() => {
    store.registerItem(itemId, itemRef);
    return () => {
      store.unregisterItem(itemId);
    };
  }, [itemId, store]);

  const isAlternateRight = variant === "alternate" && itemIndex % 2 === 1;

  const itemContextValue = React.useMemo<TimelineItemContextValue>(
    () => ({ id: itemId, isAlternateRight, status }),
    [itemId, status, isAlternateRight]
  );

  const ItemPrimitive = asChild ? Slot.Root : "div";

  return (
    <TimelineItemContext.Provider value={itemContextValue}>
      <ItemPrimitive
        aria-current={status === "active" ? "step" : undefined}
        data-alternate-right={isAlternateRight ? "" : undefined}
        data-orientation={orientation}
        data-slot="timeline-item"
        data-status={status}
        dir={dir}
        id={itemId}
        role="listitem"
        {...props}
        className={cn(
          timelineItemVariants({
            className,
            isAlternateRight,
            orientation,
            variant
          })
        )}
        ref={composedRef}
      />
    </TimelineItemContext.Provider>
  );
}
