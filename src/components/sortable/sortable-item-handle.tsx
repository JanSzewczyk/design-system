import { Slot } from "radix-ui";
import * as React from "react";

import { useComposedRefs } from "~/hooks";
import { cn } from "~/utils";

import { SORTABLE_ITEM_HANDLE_NAME } from "./sortable.constants";
import { useIsInContent, useSortableInternalContext, useSortableItemContext } from "./sortable.context";

export type SortableItemHandleProps = React.ComponentProps<"div"> & {
  /**
   * Shows the grab and grabbing cursors.
   * @default true
   */
  cursor?: boolean;
  /** Stops the handle from starting a drag. Follows the item's `disabled` when not set. */
  disabled?: boolean;
  /**
   * Renders the single child element with the handle's props instead of its own element.
   * @default false
   */
  asChild?: boolean;
};

export function SortableItemHandle(props: SortableItemHandleProps) {
  const isInContent = useIsInContent();

  return isInContent ? <SortableContentItemHandle {...props} /> : <SortableListItemHandle {...props} />;
}

/** The handle of an item placed directly in a `Sortable`. */
function SortableListItemHandle({
  className,
  asChild = false,
  cursor = true,
  disabled: disabledProp,
  children,
  ...props
}: SortableItemHandleProps) {
  const { listeners, isDragging, disabled } = useSortableItemContext(SORTABLE_ITEM_HANDLE_NAME);

  const Comp = asChild ? Slot.Root : "div";

  return (
    <Comp
      data-disabled={disabledProp ?? disabled}
      data-dragging={isDragging}
      data-slot="sortable-item-handle"
      {...(disabledProp ? undefined : listeners)}
      className={cn(cursor && (isDragging ? "cursor-grabbing!" : "cursor-grab!"), className)}
      {...props}
    >
      {children}
    </Comp>
  );
}

/** The handle of an item placed in a `SortableContent`. */
function SortableContentItemHandle({
  asChild,
  cursor = true,
  disabled,
  className,
  ref,
  ...props
}: SortableItemHandleProps) {
  const context = useSortableInternalContext(SORTABLE_ITEM_HANDLE_NAME);
  const itemContext = useSortableItemContext(SORTABLE_ITEM_HANDLE_NAME);

  const isDisabled = disabled ?? itemContext.disabled;

  const { setActivatorNodeRef } = itemContext;

  const onActivatorNodeRef = React.useCallback(
    (node: HTMLElement | null) => {
      if (isDisabled) return;
      setActivatorNodeRef?.(node);
    },
    [isDisabled, setActivatorNodeRef]
  );

  const composedRef = useComposedRefs<HTMLDivElement>(ref, onActivatorNodeRef);

  const handleProps = isDisabled ? undefined : { ...itemContext.attributes, ...itemContext.listeners };

  // The props stay typed for the `div` of a list handle, while this handle renders a `button`.
  const Comp = (asChild ? Slot.Root : "button") as React.ElementType;

  return (
    <Comp
      aria-controls={itemContext.id}
      data-disabled={isDisabled ? "" : undefined}
      data-dragging={itemContext.isDragging ? "" : undefined}
      data-slot="sortable-item-handle"
      type="button"
      {...props}
      {...handleProps}
      className={cn(
        "select-none disabled:pointer-events-none disabled:opacity-50",
        cursor && (context.flatCursor ? "cursor-default" : "cursor-grab data-dragging:cursor-grabbing"),
        className
      )}
      disabled={isDisabled}
      ref={composedRef}
    />
  );
}
