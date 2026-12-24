import { SortableContext, type SortableContextProps } from "@dnd-kit/sortable";
import { Slot } from "radix-ui";
import * as React from "react";
import { useIsomorphicLayoutEffect } from "~/hooks";

import { SORTABLE_CONTENT_NAME } from "./sortable.constants";
import { SortableContentContext, useSortableInternalContext } from "./sortable.context";

export type SortableContentProps = React.ComponentProps<"div"> & {
  /** dnd-kit sorting strategy of the items. Replaces the one the `Sortable` picks. */
  strategy?: SortableContextProps["strategy"];
  /** The `SortableItem` elements. */
  children: React.ReactNode;
  /**
   * Renders the single child element with the content's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
  /**
   * Renders the children with no element around them. `asChild` is then ignored.
   * @default false
   */
  withoutSlot?: boolean;
};

export function SortableContent({
  strategy: strategyProp,
  asChild,
  withoutSlot,
  children,
  ref,
  ...props
}: SortableContentProps) {
  const { items, registerContent, strategy } = useSortableInternalContext(SORTABLE_CONTENT_NAME);

  useIsomorphicLayoutEffect(() => registerContent(), [registerContent]);

  const Comp = asChild ? Slot.Root : "div";

  return (
    <SortableContentContext.Provider value={true}>
      <SortableContext items={items} strategy={strategyProp ?? strategy}>
        {withoutSlot ? (
          children
        ) : (
          <Comp data-slot="sortable-content" {...props} ref={ref}>
            {children}
          </Comp>
        )}
      </SortableContext>
    </SortableContentContext.Provider>
  );
}
