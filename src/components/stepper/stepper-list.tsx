import { Slot } from "radix-ui";
import * as React from "react";
import { useAsRef, useComposedRefs } from "~/hooks";
import { cn } from "~/utils";

import { ENTRY_FOCUS, EVENT_OPTIONS, LIST_NAME } from "./stepper.constants";
import { useStepperContext } from "./stepper.context";
import { selectors, useStore, useStoreContext } from "./stepper.store";
import { focusFirst } from "./stepper.utils";
import { FocusContext, type FocusContextValue, type ItemData } from "./stepper-focus.context";

type ListElement = HTMLDivElement;

export type StepperListProps = React.ComponentProps<"div"> & {
  /**
   * Render the child element instead of a `div`, merging props onto it.
   * @default false
   */
  asChild?: boolean;
};

export function StepperList({
  asChild,
  onBlur: onBlurProp,
  onFocus: onFocusProp,
  onMouseDown: onMouseDownProp,
  className,
  children,
  ref,
  ...props
}: StepperListProps) {
  const context = useStepperContext(LIST_NAME);
  const store = useStoreContext(LIST_NAME);
  const orientation = context.orientation;
  const currentValue = useStore(store, selectors.value);

  const propsRef = useAsRef({
    onBlur: onBlurProp,
    onFocus: onFocusProp,
    onMouseDown: onMouseDownProp
  });

  const [tabStopId, setTabStopId] = React.useState<string | null>(null);
  const [isTabbingBackOut, setIsTabbingBackOut] = React.useState(false);
  const [focusableItemCount, setFocusableItemCount] = React.useState(0);
  const isClickFocusRef = React.useRef(false);
  const itemsRef = React.useRef<Map<string, ItemData>>(new Map());
  const listRef = React.useRef<ListElement>(null);
  const composedRef = useComposedRefs(ref, listRef);

  const onItemFocus = React.useCallback((tabStopId: string) => {
    setTabStopId(tabStopId);
  }, []);

  const onItemShiftTab = React.useCallback(() => {
    setIsTabbingBackOut(true);
  }, []);

  const onFocusableItemAdd = React.useCallback(() => {
    setFocusableItemCount((prevCount) => prevCount + 1);
  }, []);

  const onFocusableItemRemove = React.useCallback(() => {
    setFocusableItemCount((prevCount) => prevCount - 1);
  }, []);

  const onItemRegister = React.useCallback((item: ItemData) => {
    itemsRef.current.set(item.id, item);
  }, []);

  const onItemUnregister = React.useCallback((id: string) => {
    itemsRef.current.delete(id);
  }, []);

  const getItems = React.useCallback(() => {
    return Array.from(itemsRef.current.values())
      .filter((item) => item.ref.current)
      .sort((a, b) => {
        const elementA = a.ref.current;
        const elementB = b.ref.current;
        if (!elementA || !elementB) return 0;
        const position = elementA.compareDocumentPosition(elementB);
        if (position & Node.DOCUMENT_POSITION_FOLLOWING) {
          return -1;
        }
        if (position & Node.DOCUMENT_POSITION_PRECEDING) {
          return 1;
        }
        return 0;
      });
  }, []);

  const onBlur = React.useCallback(
    (event: React.FocusEvent<ListElement>) => {
      propsRef.current.onBlur?.(event);
      if (event.defaultPrevented) return;

      setIsTabbingBackOut(false);
    },
    [propsRef]
  );

  const onFocus = React.useCallback(
    (event: React.FocusEvent<ListElement>) => {
      propsRef.current.onFocus?.(event);
      if (event.defaultPrevented) return;

      const isKeyboardFocus = !isClickFocusRef.current;
      if (event.target === event.currentTarget && isKeyboardFocus && !isTabbingBackOut) {
        const entryFocusEvent = new CustomEvent(ENTRY_FOCUS, EVENT_OPTIONS);
        event.currentTarget.dispatchEvent(entryFocusEvent);

        if (!entryFocusEvent.defaultPrevented) {
          const items = Array.from(itemsRef.current.values()).filter((item) => !item.disabled);
          const selectedItem = currentValue ? items.find((item) => item.value === currentValue) : undefined;
          const activeItem = items.find((item) => item.active);
          const currentItem = items.find((item) => item.id === tabStopId);

          const candidateItems = [selectedItem, activeItem, currentItem, ...items].filter(Boolean) as Array<ItemData>;
          const candidateRefs = candidateItems.map((item) => item.ref);
          focusFirst(candidateRefs, false);
        }
      }
      isClickFocusRef.current = false;
    },
    [propsRef, isTabbingBackOut, currentValue, tabStopId]
  );

  const onMouseDown = React.useCallback(
    (event: React.MouseEvent<ListElement>) => {
      propsRef.current.onMouseDown?.(event);

      if (event.defaultPrevented) return;

      isClickFocusRef.current = true;
    },
    [propsRef]
  );

  const focusContextValue = React.useMemo<FocusContextValue>(
    () => ({
      getItems,
      onFocusableItemAdd,
      onFocusableItemRemove,
      onItemFocus,
      onItemRegister,
      onItemShiftTab,
      onItemUnregister,
      tabStopId
    }),
    [
      tabStopId,
      onItemFocus,
      onItemShiftTab,
      onFocusableItemAdd,
      onFocusableItemRemove,
      onItemRegister,
      onItemUnregister,
      getItems
    ]
  );

  const ListPrimitive = asChild ? Slot.Root : "div";

  return (
    <FocusContext.Provider value={focusContextValue}>
      <ListPrimitive
        aria-orientation={orientation}
        data-orientation={orientation}
        data-slot="stepper-list"
        dir={context.dir}
        role="tablist"
        tabIndex={isTabbingBackOut || focusableItemCount === 0 ? -1 : 0}
        {...props}
        className={cn(
          "flex outline-none",
          orientation === "horizontal" ? "flex-row items-center" : "flex-col items-start",
          className
        )}
        onBlur={onBlur}
        onFocus={onFocus}
        onMouseDown={onMouseDown}
        ref={composedRef}
      >
        {children}
      </ListPrimitive>
    </FocusContext.Provider>
  );
}

/**
 * @deprecated Use `StepperList`.
 * @alias
 */
export const StepperNav = StepperList;
/** @deprecated Use `StepperListProps`. */
export type StepperNavProps = StepperListProps;
