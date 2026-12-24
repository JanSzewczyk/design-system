import { DragOverlay, type UniqueIdentifier } from "@dnd-kit/core";
import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "~/utils";

import { dropAnimationConfig, SORTABLE_OVERLAY_NAME } from "./sortable.constants";
import { IsOverlayContext, useSortableInternalContext } from "./sortable.context";
import { getPrefersReducedMotion } from "./sortable.utils";

export type SortableOverlayProps = Omit<
  React.ComponentProps<typeof DragOverlay>,
  "children" | "dropAnimation" | "modifiers"
> & {
  /** dnd-kit animation of the drop, or `null` for none. By default the overlay moves to the item's new place. */
  dropAnimation?: React.ComponentProps<typeof DragOverlay>["dropAnimation"];
  /** dnd-kit modifiers that limit the overlay's movement. By default the ones of the `Sortable`. */
  modifiers?: React.ComponentProps<typeof DragOverlay>["modifiers"];
  /**
   * Element the overlay renders in.
   * @default document.body
   */
  container?: Element | DocumentFragment | null;
  /** What follows the pointer during a drag, or a function that gets the dragged item's `value` and returns it. */
  children?: React.ReactNode | ((params: { value: UniqueIdentifier }) => React.ReactNode);
};

export function SortableOverlay({ container: containerProp, children, className, ...props }: SortableOverlayProps) {
  const { activeId, flatCursor, hasContent, modifiers } = useSortableInternalContext(SORTABLE_OVERLAY_NAME);
  const [mounted, setMounted] = React.useState(false);

  React.useLayoutEffect(() => setMounted(true), []);

  const content =
    activeId && children ? (typeof children === "function" ? children({ value: activeId }) : children) : null;

  const container = containerProp ?? (mounted ? document.body : null);

  if (!container) return null;

  return createPortal(
    <DragOverlay
      className={
        hasContent
          ? cn(!flatCursor && "cursor-grabbing", className)
          : cn("z-50", activeId && "cursor-grabbing", className)
      }
      dropAnimation={hasContent && getPrefersReducedMotion() ? null : dropAnimationConfig}
      modifiers={modifiers}
      {...props}
    >
      <IsOverlayContext.Provider value={true}>{content}</IsOverlayContext.Provider>
    </DragOverlay>,
    container
  );
}
