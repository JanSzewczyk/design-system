import { closestCenter, closestCorners, type DropAnimation, defaultDropAnimationSideEffects } from "@dnd-kit/core";
import { restrictToHorizontalAxis, restrictToParentElement, restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  type AnimateLayoutChanges,
  defaultAnimateLayoutChanges,
  horizontalListSortingStrategy,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";

export const SORTABLE_ROOT_NAME = "Sortable";
export const SORTABLE_CONTENT_NAME = "SortableContent";
export const SORTABLE_ITEM_NAME = "SortableItem";
export const SORTABLE_ITEM_HANDLE_NAME = "SortableItemHandle";
export const SORTABLE_OVERLAY_NAME = "SortableOverlay";

export const orientationConfig = {
  horizontal: {
    collisionDetection: closestCenter,
    modifiers: [restrictToHorizontalAxis, restrictToParentElement],
    strategy: horizontalListSortingStrategy
  },
  mixed: {
    collisionDetection: closestCorners,
    modifiers: [restrictToParentElement],
    strategy: undefined
  },
  vertical: {
    collisionDetection: closestCenter,
    modifiers: [restrictToVerticalAxis, restrictToParentElement],
    strategy: verticalListSortingStrategy
  }
};

export const orientationKeys = {
  horizontal: "left and right arrow keys",
  mixed: "arrow keys",
  vertical: "up and down arrow keys"
};

export const animateLayoutChanges: AnimateLayoutChanges = (args) =>
  defaultAnimateLayoutChanges({ ...args, wasDragging: true });

export const dropAnimationConfig: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: "0.4"
      }
    }
  })
};
