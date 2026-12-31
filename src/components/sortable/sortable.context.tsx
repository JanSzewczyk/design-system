import {
  type DraggableAttributes,
  type DraggableSyntheticListeners,
  type Modifiers,
  type UniqueIdentifier
} from "@dnd-kit/core";
import { type SortableContextProps } from "@dnd-kit/sortable";
import * as React from "react";

import { SORTABLE_ITEM_NAME, SORTABLE_ROOT_NAME } from "./sortable.constants";

export interface SortableItemContextValue {
  listeners: DraggableSyntheticListeners | undefined;
  isDragging?: boolean;
  disabled?: boolean;
  /** Id of the item's element. Set inside `SortableContent`. */
  id?: string;
  /** ARIA attributes for the element that starts the drag. Set inside `SortableContent`. */
  attributes?: DraggableAttributes;
  /** Registers the element that starts the drag. Set inside `SortableContent`. */
  setActivatorNodeRef?: (node: HTMLElement | null) => void;
}

export const SortableItemContext = React.createContext<SortableItemContextValue | null>(null);

export function useSortableItemContext(consumerName: string) {
  const context = React.useContext(SortableItemContext);

  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${SORTABLE_ITEM_NAME}\``);
  }

  return context;
}

export const IsOverlayContext = React.createContext(false);

export const SortableContentContext = React.createContext(false);

export interface SortableInternalContextValue {
  activeId: UniqueIdentifier | null;
  modifiers?: Modifiers;
  items: Array<UniqueIdentifier>;
  strategy: SortableContextProps["strategy"];
  flatCursor: boolean;
  /** Whether the items sit in a `SortableContent`. */
  hasContent: boolean;
  registerContent: () => () => void;
}

export const SortableInternalContext = React.createContext<SortableInternalContextValue | null>(null);

export function useSortableInternalContext(consumerName: string) {
  const context = React.useContext(SortableInternalContext);

  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${SORTABLE_ROOT_NAME}\``);
  }

  return context;
}

/** Whether the part belongs to a `SortableContent`, directly or as its copy in a `SortableOverlay`. */
export function useIsInContent() {
  const inContent = React.useContext(SortableContentContext);
  const isOverlay = React.useContext(IsOverlayContext);
  const context = React.useContext(SortableInternalContext);

  return inContent || (isOverlay && context?.hasContent === true);
}
