import { Slot } from "radix-ui";
import * as React from "react";

import { useComposedRefs, useIsomorphicLayoutEffect } from "~/hooks";
import { COLUMN_WIDTH, DEBOUNCE_DELAY, GAP, ITEM_HEIGHT, OVERSCAN, SCROLL_FPS } from "./masonry.constants";
import { MasonryContext, type MasonryContextValue } from "./masonry.context";
import { useDebouncedWindowSize, useMasonryPositioner, useResizeObserver, useScroller } from "./masonry.hooks";
import { type ItemElement } from "./masonry.types";
import { MasonryViewport } from "./masonry-viewport";

export type MasonryProps = React.ComponentProps<"div"> & {
  /**
   * The smallest width of a column in pixels. The number of columns is worked out from it, and the columns then grow
   * to fill the container. Ignored when `columnCount` is set.
   * @default 200
   */
  columnWidth?: number;
  /**
   * A fixed number of columns. Without it, the number follows the container width and `columnWidth`.
   */
  columnCount?: number;
  /**
   * The largest number of columns when the number follows the container width. Ignored when `columnCount` is set.
   */
  maxColumnCount?: number;
  /**
   * The gap between items in pixels: one number for both directions, or separate `column` and `row` gaps.
   * @default 0
   * @example
   * gap={20}
   * gap={{ column: 16, row: 24 }}
   */
  gap?: number | { column: number; row: number };
  /**
   * The height in pixels assumed for an item that has not been measured yet.
   * @default 300
   */
  itemHeight?: number;
  /**
   * The window width in pixels to start from on the server. It has no effect on the output at present: items are rendered
   * only after mount, when the real width is known.
   */
  defaultWidth?: number;
  /**
   * The window height in pixels to start from on the server. It has no effect on the output at present: items are rendered
   * only after mount, when the real height is known.
   */
  defaultHeight?: number;
  /**
   * How far beyond the visible area items are rendered, as a number of viewport heights.
   * @default 2
   */
  overscan?: number;
  /**
   * The largest number of scroll position updates per second. Higher values follow the scroll more closely and
   * render more often.
   * @default 12
   */
  scrollFps?: number;
  /**
   * Content shown in place of the items until the masonry is mounted, for example on the server.
   */
  fallback?: React.ReactNode;
  /**
   * Prefers to place items in order from left to right. An item still goes to the shortest column when its own column is
   * already much taller.
   * @default false
   */
  linear?: boolean;
  /**
   * Leaves out the outer `div` and puts the props of the masonry on the element that holds the items.
   * That element then takes its height from its parent, so give the parent a height.
   * @default false
   */
  asChild?: boolean;
};

export type MasonryElement = React.ComponentRef<"div">;

/**
 * A layout that packs items of different heights into columns and renders only those near the visible part of the page.
 *
 * @summary Lays out cards or images of different heights in columns without gaps.
 * @example
 * <Masonry columnWidth={250} gap={16}>
 *   {items.map((item) => (
 *     <MasonryItem key={item.id}>
 *       <Card>{item.content}</Card>
 *     </MasonryItem>
 *   ))}
 * </Masonry>
 */
export function Masonry({
  columnWidth = COLUMN_WIDTH,
  columnCount,
  maxColumnCount,
  gap = GAP,
  itemHeight = ITEM_HEIGHT,
  defaultWidth,
  defaultHeight,
  overscan = OVERSCAN,
  scrollFps = SCROLL_FPS,
  fallback,
  linear = false,
  asChild,
  children,
  style,
  ref,
  ...props
}: MasonryProps) {
  const gapValue = typeof gap === "object" ? gap : { column: gap, row: gap };
  const columnGap = gapValue.column;
  const rowGap = gapValue.row;

  const containerRef = React.useRef<MasonryElement | null>(null);
  const composedRef = useComposedRefs(ref, containerRef);

  const size = useDebouncedWindowSize({
    containerRef,
    defaultHeight,
    defaultWidth,
    delayMs: DEBOUNCE_DELAY
  });

  const [containerPosition, setContainerPosition] = React.useState<{
    offset: number;
    width: number;
  }>({ offset: 0, width: 0 });

  useIsomorphicLayoutEffect(() => {
    if (!containerRef.current) return;

    let offset = 0;
    let container = containerRef.current;

    do {
      offset += container.offsetTop ?? 0;
      container = container.offsetParent as MasonryElement;
    } while (container);

    if (offset !== containerPosition.offset || containerRef.current.offsetWidth !== containerPosition.width) {
      setContainerPosition({
        offset,
        width: containerRef.current.offsetWidth
      });
    }
  }, [containerPosition, size]);

  const positioner = useMasonryPositioner({
    columnCount,
    columnGap,
    columnWidth,
    linear,
    maxColumnCount,
    rowGap,
    width: containerPosition.width ?? size.width
  });
  const itemMapRef = React.useRef(new WeakMap<Element, number>());
  const resizeObserver = useResizeObserver(positioner, itemMapRef);
  const { scrollTop, isScrolling } = useScroller({
    fps: scrollFps,
    offset: containerPosition.offset
  });

  const onItemRegister = React.useCallback(
    (index: number) => (node: ItemElement | null) => {
      if (!node) return;

      itemMapRef.current.set(node, index);
      if (resizeObserver) {
        resizeObserver.observe(node);
      }
      if (positioner.get(index) === void 0) {
        positioner.set(index, node.offsetHeight);
      }
    },
    [positioner, resizeObserver]
  );

  const contextValue = React.useMemo<MasonryContextValue>(
    () => ({
      columnWidth: positioner.columnWidth,
      fallback,
      isScrolling,
      itemHeight,
      onItemRegister,
      overscan,
      positioner,
      resizeObserver,
      scrollTop,
      windowHeight: size.height
    }),
    [positioner, resizeObserver, onItemRegister, scrollTop, size.height, itemHeight, overscan, fallback, isScrolling]
  );

  const RootPrimitive = asChild ? Slot.Root : "div";

  return (
    <MasonryContext.Provider value={contextValue}>
      <RootPrimitive
        {...props}
        data-slot="masonry"
        ref={composedRef}
        style={{
          height: "100%",
          position: "relative",
          width: "100%",
          ...style
        }}
      >
        <MasonryViewport>{children}</MasonryViewport>
      </RootPrimitive>
    </MasonryContext.Provider>
  );
}
