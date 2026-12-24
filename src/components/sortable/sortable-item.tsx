import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Slot } from "radix-ui";
import * as React from "react";
import { useComposedRefs } from "~/hooks";
import { cn } from "~/utils";

import {
  animateLayoutChanges,
  SORTABLE_CONTENT_NAME,
  SORTABLE_ITEM_NAME,
  SORTABLE_OVERLAY_NAME
} from "./sortable.constants";
import {
  IsOverlayContext,
  SortableInternalContext,
  SortableItemContext,
  type SortableItemContextValue,
  useIsInContent,
  useSortableInternalContext
} from "./sortable.context";

export type SortableItemProps = React.ComponentProps<"div"> & {
  /** Unique id of the item, the same one `getItemValue` returns. It cannot be an empty string. */
  value: string;
  /**
   * Stops the item from being dragged and dims it.
   * @default false
   */
  disabled?: boolean;
  /**
   * Makes the whole item start a drag, so it needs no `SortableItemHandle`. Works inside a `SortableContent`.
   * @default false
   */
  asHandle?: boolean;
  /**
   * Renders the single child element with the item's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

export function SortableItem({ asHandle, ...props }: SortableItemProps) {
  const isInContent = useIsInContent();
  const isOverlay = React.useContext(IsOverlayContext);
  const context = React.useContext(SortableInternalContext);

  if (isInContent) return <SortableContentItem asHandle={asHandle} {...props} />;

  if (context?.hasContent && !isOverlay) {
    throw new Error(
      `\`${SORTABLE_ITEM_NAME}\` must be used within \`${SORTABLE_CONTENT_NAME}\` or \`${SORTABLE_OVERLAY_NAME}\``
    );
  }

  return <SortableListItem {...props} />;
}

/** An item placed directly in a `Sortable`. */
function SortableListItem({
  value,
  className,
  asChild = false,
  disabled,
  children,
  ref,
  style: styleProp,
  ...props
}: Omit<SortableItemProps, "asHandle">) {
  const isOverlay = React.useContext(IsOverlayContext);

  const {
    setNodeRef,
    transform,
    transition,
    attributes,
    listeners,
    isDragging: isSortableDragging
  } = useSortable({
    animateLayoutChanges,
    disabled: disabled || isOverlay,
    id: value
  });

  const composedRef = useComposedRefs<HTMLDivElement>(ref, setNodeRef);

  if (isOverlay) {
    const Comp = asChild ? Slot.Root : "div";

    return (
      <SortableItemContext.Provider value={{ disabled: false, isDragging: true, listeners: undefined }}>
        <Comp
          className={cn(className)}
          data-dragging={true}
          data-slot="sortable-item"
          data-value={value}
          ref={ref}
          style={styleProp}
          {...props}
        >
          {children}
        </Comp>
      </SortableItemContext.Provider>
    );
  }

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    ...styleProp
  } as React.CSSProperties;

  const Comp = asChild ? Slot.Root : "div";

  return (
    <SortableItemContext.Provider value={{ disabled, isDragging: isSortableDragging, listeners }}>
      <Comp
        data-disabled={disabled}
        data-dragging={isSortableDragging}
        data-slot="sortable-item"
        data-value={value}
        ref={composedRef}
        style={style}
        {...attributes}
        className={cn(isSortableDragging && "z-50 opacity-50", disabled && "opacity-50", className)}
        {...props}
      >
        {children}
      </Comp>
    </SortableItemContext.Provider>
  );
}

/** An item placed in a `SortableContent`. */
function SortableContentItem({
  value,
  style,
  asHandle,
  asChild,
  disabled,
  className,
  ref,
  id: idProp,
  ...props
}: SortableItemProps) {
  if (value === "") {
    throw new Error(`\`${SORTABLE_ITEM_NAME}\` value cannot be an empty string`);
  }

  const context = useSortableInternalContext(SORTABLE_ITEM_NAME);
  const instanceId = React.useId();
  const id = idProp ?? instanceId;
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    disabled,
    id: value
  });

  const onNodeRefChange = React.useCallback(
    (node: HTMLElement | null) => {
      setNodeRef(node);
      if (asHandle && !disabled) setActivatorNodeRef(node);
    },
    [disabled, asHandle, setNodeRef, setActivatorNodeRef]
  );

  const composedRef = useComposedRefs<HTMLDivElement>(ref, onNodeRefChange);

  const composedStyle = React.useMemo<React.CSSProperties>(() => {
    return {
      transform: CSS.Translate.toString(transform),
      transition,
      ...style
    };
  }, [transform, transition, style]);

  const itemContext = React.useMemo<SortableItemContextValue>(
    () => ({
      attributes,
      disabled,
      id,
      isDragging,
      listeners,
      setActivatorNodeRef
    }),
    [id, attributes, listeners, setActivatorNodeRef, isDragging, disabled]
  );

  const handleProps = asHandle && !disabled ? { ...attributes, ...listeners } : undefined;

  const Comp = asChild ? Slot.Root : "div";

  return (
    <SortableItemContext.Provider value={itemContext}>
      <Comp
        data-disabled={disabled ? "" : undefined}
        data-dragging={isDragging ? "" : undefined}
        data-slot="sortable-item"
        data-value={value}
        id={id}
        {...props}
        {...handleProps}
        className={cn(
          "focus-visible:ring-ring focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:outline-hidden",
          {
            "cursor-default": context.flatCursor,
            "cursor-grab": !isDragging && asHandle && !context.flatCursor,
            "data-dragging:cursor-grabbing": !context.flatCursor,
            "opacity-50": isDragging,
            "pointer-events-none opacity-50": disabled,
            "touch-none select-none": asHandle
          },
          className
        )}
        ref={composedRef}
        style={composedStyle}
      />
    </SortableItemContext.Provider>
  );
}
