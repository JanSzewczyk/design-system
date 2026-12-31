import {
  type Active,
  type Announcements,
  DndContext,
  type DndContextProps,
  type DragCancelEvent,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
  KeyboardSensor,
  MeasuringStrategy,
  type Modifiers,
  MouseSensor,
  type Over,
  type ScreenReaderInstructions,
  TouchSensor,
  type UniqueIdentifier,
  useSensor,
  useSensors
} from "@dnd-kit/core";
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import { isKeyboardEvent } from "@dnd-kit/utilities";
import { Slot } from "radix-ui";
import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "~/utils";

import { dropAnimationConfig, orientationConfig, orientationKeys } from "./sortable.constants";
import { IsOverlayContext, SortableContentContext, SortableInternalContext } from "./sortable.context";
import { getPrefersReducedMotion } from "./sortable.utils";

export type SortableProps<T> = Omit<React.ComponentProps<"div">, "onDragStart" | "onDragEnd"> & {
  /** Items in their current order. */
  value: Array<T>;
  /** Called with the reordered items after a drop. Not called when `onMove` is set. */
  onValueChange: (value: Array<T>) => void;
  /** Returns the unique id of an item. It must match the `value` of its `SortableItem`. */
  getItemValue: (item: T) => string;
  /**
   * A `SortableContent` with the items and an optional `SortableOverlay`, or the `SortableItem` elements directly.
   * Without a `SortableContent` the dragged item's copy is rendered for you.
   */
  children: React.ReactNode;
  /** Handles a drop yourself, given the drag event and the old and new index. Replaces `onValueChange`. */
  onMove?: (event: { event: DragEndEvent; activeIndex: number; overIndex: number }) => void;
  /**
   * Layout of the items, which sets how they move while dragging. With a `SortableContent` use `orientation`, unless
   * the strategy must differ from it.
   * @default "vertical"
   */
  strategy?: "horizontal" | "vertical" | "grid";
  /**
   * Directions the items move in: a column, a row, or both for a grid. Sets the default modifiers, strategy, collision
   * detection and announced keys. Works with a `SortableContent`.
   * @default "vertical"
   */
  orientation?: "horizontal" | "vertical" | "mixed";
  /**
   * Keeps the default cursor instead of the grab and grabbing ones. Works with a `SortableContent`.
   * @default false
   */
  flatCursor?: boolean;
  /**
   * Returns the name screen readers announce for an item while it is dragged. Without it they announce the item's id.
   * Works with a `SortableContent`.
   */
  getItemLabel?: (item: T) => string;
  /** Called when the user starts dragging an item. */
  onDragStart?: (event: DragStartEvent) => void;
  /** Called when the user drops an item. */
  onDragEnd?: (event: DragEndEvent) => void;
  /** Called when the dragged item moves. */
  onDragMove?: DndContextProps["onDragMove"];
  /** Called when a drag is cancelled, such as with Escape. */
  onDragCancel?: (event: DragCancelEvent) => void;
  /** Called when a press ends before it becomes a drag. */
  onDragAbort?: DndContextProps["onDragAbort"];
  /** Called while a press waits for the distance or delay that starts a drag. */
  onDragPending?: DndContextProps["onDragPending"];
  /** Decides after a drop whether to cancel it. */
  cancelDrop?: DndContextProps["cancelDrop"];
  /** dnd-kit modifiers that limit the drag movement, such as to one axis. With a `SortableContent` they replace the ones set by `orientation`. */
  modifiers?: Modifiers;
  /** dnd-kit algorithm that finds the item under the dragged one. */
  collisionDetection?: DndContextProps["collisionDetection"];
  /** dnd-kit sensors that start and move a drag. By default the mouse, touch and the keyboard. */
  sensors?: DndContextProps["sensors"];
  /** When and how dnd-kit measures the items. */
  measuring?: DndContextProps["measuring"];
  /**
   * Scrolls the container when an item is dragged near its edge.
   * @default true
   */
  autoScroll?: DndContextProps["autoScroll"];
  /** Screen reader announcements and instructions. Each one you set replaces the default. */
  accessibility?: DndContextProps["accessibility"];
  /**
   * Renders the single child element with the root's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

/**
 * A list or grid whose items the user reorders by dragging them.
 *
 * @summary Lets the user change the order of items.
 */
export function Sortable<T>({
  value,
  onValueChange,
  getItemValue,
  className,
  asChild = false,
  onMove,
  strategy,
  orientation = "vertical",
  flatCursor = false,
  getItemLabel,
  onDragStart,
  onDragEnd,
  onDragMove,
  onDragCancel,
  onDragAbort,
  onDragPending,
  cancelDrop,
  modifiers: modifiersProp,
  collisionDetection,
  sensors: sensorsProp,
  measuring,
  autoScroll,
  accessibility,
  children,
  ...props
}: SortableProps<T>) {
  const id = React.useId();
  const [activeId, setActiveId] = React.useState<UniqueIdentifier | null>(null);
  const [mounted, setMounted] = React.useState(false);
  const [contentCount, setContentCount] = React.useState(0);
  const isKeyboardDragRef = React.useRef(false);
  const overIndexRef = React.useRef<number | undefined>(undefined);

  React.useLayoutEffect(() => setMounted(true), []);

  const registerContent = React.useCallback(() => {
    setContentCount((count) => count + 1);
    return () => setContentCount((count) => count - 1);
  }, []);

  const hasContent = contentCount > 0;
  const config = orientationConfig[orientation];
  const modifiers = modifiersProp ?? (hasContent ? config.modifiers : undefined);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: hasContent ? 4 : 10
      }
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5
      }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
      scrollBehavior: hasContent && getPrefersReducedMotion() ? "instant" : "smooth"
    })
  );

  const handleDragStart = React.useCallback(
    (event: DragStartEvent) => {
      isKeyboardDragRef.current = isKeyboardEvent(event.activatorEvent);
      setActiveId(event.active.id);
      onDragStart?.(event);
    },
    [onDragStart]
  );

  const handleDragEnd = React.useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      setActiveId(null);
      onDragEnd?.(event);

      if (!over) return;

      const activeIndex = value.findIndex((item: T) => getItemValue(item) === active.id);
      const overIndex = value.findIndex((item: T) => getItemValue(item) === over.id);

      if (activeIndex === -1 || overIndex === -1) return;

      if (activeIndex !== overIndex) {
        if (onMove) {
          onMove({ activeIndex, event, overIndex });
        } else {
          const newValue = arrayMove(value, activeIndex, overIndex);
          onValueChange(newValue);
        }
      }
    },
    [value, getItemValue, onValueChange, onMove, onDragEnd]
  );

  const handleDragCancel = React.useCallback(
    (event: DragCancelEvent) => {
      setActiveId(null);
      onDragCancel?.(event);
    },
    [onDragCancel]
  );

  const announcements: Announcements = React.useMemo(() => {
    const total = value.length;

    function getLabel(id: UniqueIdentifier) {
      const item = value.find((item) => getItemValue(item) === id);
      if (item === undefined || !getItemLabel) return String(id);
      return getItemLabel(item);
    }

    function getIndex(entry: Active | Over | null): number | undefined {
      return entry?.data.current?.sortable?.index;
    }

    return {
      onDragCancel({ active }) {
        return `Cancelled. ${getLabel(active.id)} is back at position ${(getIndex(active) ?? 0) + 1} of ${total}.`;
      },
      onDragEnd({ active, over }) {
        const overIndex = getIndex(over);
        if (overIndex === undefined) {
          return `Dropped ${getLabel(active.id)}. It stays at position ${(getIndex(active) ?? 0) + 1} of ${total}.`;
        }
        return `Dropped ${getLabel(active.id)} at position ${overIndex + 1} of ${total}.`;
      },
      onDragOver({ active, over }) {
        const overIndex = getIndex(over);
        if (overIndex === overIndexRef.current) return undefined;
        overIndexRef.current = overIndex;
        if (overIndex === undefined) {
          return `${getLabel(active.id)} is outside the list.`;
        }
        return `${getLabel(active.id)}, position ${overIndex + 1} of ${total}.`;
      },
      onDragStart({ active }) {
        const index = getIndex(active) ?? 0;
        overIndexRef.current = index;
        const message = `Grabbed ${getLabel(active.id)}, position ${index + 1} of ${total}.`;
        if (!isKeyboardDragRef.current) return message;
        return `${message} Use the ${orientationKeys[orientation]} to move it, Space or Enter to drop it, or Escape to cancel.`;
      }
    };
  }, [value, getItemValue, getItemLabel, orientation]);

  const screenReaderInstructions: ScreenReaderInstructions = React.useMemo(
    () => ({
      draggable: `To pick up an item, press Space or Enter. Use the ${orientationKeys[orientation]} to move it, Space or Enter to drop it, or Escape to cancel.`
    }),
    [orientation]
  );

  const getStrategy = () => {
    if (hasContent && !strategy) return config.strategy;

    switch (strategy) {
      case "horizontal":
        return rectSortingStrategy;
      case "grid":
        return rectSortingStrategy;
      default:
        return verticalListSortingStrategy;
    }
  };

  const sortingStrategy = getStrategy();

  const itemIds = React.useMemo(() => value.map(getItemValue), [value, getItemValue]);

  const contextValue = React.useMemo(
    () => ({
      activeId,
      flatCursor,
      hasContent,
      items: itemIds,
      modifiers,
      registerContent,
      strategy: sortingStrategy
    }),
    [activeId, flatCursor, hasContent, itemIds, modifiers, registerContent, sortingStrategy]
  );

  const overlayContent = React.useMemo(() => {
    if (!activeId) return null;
    let result: React.ReactNode = null;
    React.Children.forEach(children, (child) => {
      if (React.isValidElement<{ value?: string; className?: string }>(child) && child.props.value === activeId) {
        result = React.cloneElement(child, {
          ...child.props,
          className: cn(child.props.className, "z-50")
        });
      }
    });
    return result;
  }, [activeId, children]);

  const Comp = asChild ? Slot.Root : "div";

  return (
    <SortableInternalContext.Provider value={contextValue}>
      <DndContext
        accessibility={hasContent ? { announcements, screenReaderInstructions, ...accessibility } : accessibility}
        autoScroll={autoScroll}
        cancelDrop={cancelDrop}
        collisionDetection={collisionDetection ?? (hasContent ? config.collisionDetection : undefined)}
        id={id}
        measuring={measuring ?? (hasContent ? undefined : { droppable: { strategy: MeasuringStrategy.Always } })}
        modifiers={modifiers}
        onDragAbort={onDragAbort}
        onDragCancel={handleDragCancel}
        onDragEnd={handleDragEnd}
        onDragMove={onDragMove}
        onDragPending={onDragPending}
        onDragStart={handleDragStart}
        sensors={sensorsProp ?? sensors}
      >
        {/* A `SortableContent` has its own context. This one stays, emptied, so that the children never remount. */}
        <SortableContext items={hasContent ? [] : itemIds} strategy={sortingStrategy}>
          <SortableContentContext.Provider value={false}>
            <Comp
              className={cn(activeId !== null && !(hasContent && flatCursor) && "cursor-grabbing!", className)}
              data-dragging={activeId !== null}
              data-slot="sortable"
              {...props}
            >
              {children}
            </Comp>
          </SortableContentContext.Provider>
        </SortableContext>
        {mounted &&
          !hasContent &&
          createPortal(
            <DragOverlay
              className={cn("z-50", activeId && "cursor-grabbing")}
              dropAnimation={dropAnimationConfig}
              modifiers={modifiers}
            >
              <IsOverlayContext.Provider value={true}>{overlayContent}</IsOverlayContext.Provider>
            </DragOverlay>,
            document.body
          )}
      </DndContext>
    </SortableInternalContext.Provider>
  );
}
