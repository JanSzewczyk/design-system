import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
  KeyboardSensor,
  MeasuringStrategy,
  type Modifiers,
  MouseSensor,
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
import { Slot } from "radix-ui";
import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "~/utils";

import { dropAnimationConfig } from "./sortable.constants";
import { IsOverlayContext, SortableInternalContext } from "./sortable.context";

export type SortableProps<T> = Omit<React.ComponentProps<"div">, "onDragStart" | "onDragEnd"> & {
  /** Items in their current order. */
  value: T[];
  /** Called with the reordered items after a drop. Not called when `onMove` is set. */
  onValueChange: (value: T[]) => void;
  /** Returns the unique id of an item. It must match the `value` of its `SortableItem`. */
  getItemValue: (item: T) => string;
  /** The `SortableContent` with its items, and an optional `SortableOverlay`. */
  children: React.ReactNode;
  /** Handles a drop yourself, given the drag event and the old and new index. Replaces `onValueChange`. */
  onMove?: (event: { event: DragEndEvent; activeIndex: number; overIndex: number }) => void;
  /**
   * Layout of the items, which sets how they move while dragging.
   * @default "vertical"
   */
  strategy?: "horizontal" | "vertical" | "grid";
  /** Called when the user starts dragging an item. */
  onDragStart?: (event: DragStartEvent) => void;
  /** Called when the user drops an item. */
  onDragEnd?: (event: DragEndEvent) => void;
  /** dnd-kit modifiers that limit the drag movement, such as to one axis. */
  modifiers?: Modifiers;
  /**
   * Renders the single child element with the root's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

/**
 * A list or grid whose items the user reorders by dragging, with the mouse, touch or the keyboard.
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
  strategy = "vertical",
  onDragStart,
  onDragEnd,
  modifiers,
  children,
  ...props
}: SortableProps<T>) {
  const [activeId, setActiveId] = React.useState<UniqueIdentifier | null>(null);
  const [mounted, setMounted] = React.useState(false);

  React.useLayoutEffect(() => setMounted(true), []);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 10
      }
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5
      }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  const handleDragStart = React.useCallback(
    (event: DragStartEvent) => {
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

  const handleDragCancel = React.useCallback(() => {
    setActiveId(null);
  }, []);

  const getStrategy = () => {
    switch (strategy) {
      case "horizontal":
        return rectSortingStrategy;
      case "grid":
        return rectSortingStrategy;
      default:
        return verticalListSortingStrategy;
    }
  };

  const itemIds = React.useMemo(() => value.map(getItemValue), [value, getItemValue]);

  const contextValue = React.useMemo(() => ({ activeId, modifiers }), [activeId, modifiers]);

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
        measuring={{
          droppable: {
            strategy: MeasuringStrategy.Always
          }
        }}
        modifiers={modifiers}
        onDragCancel={handleDragCancel}
        onDragEnd={handleDragEnd}
        onDragStart={handleDragStart}
        sensors={sensors}
      >
        <SortableContext items={itemIds} strategy={getStrategy()}>
          <Comp
            className={cn(activeId !== null && "cursor-grabbing!", className)}
            data-dragging={activeId !== null}
            data-slot="sortable"
            {...props}
          >
            {children}
          </Comp>
        </SortableContext>
        {mounted &&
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
