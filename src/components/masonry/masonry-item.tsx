import { Slot } from "radix-ui";
import type * as React from "react";

export type MasonryItemProps = React.ComponentProps<"div"> & {
  /**
   * Renders the item's child element instead of a `div` and passes it the item's props, position and ref.
   * @default false
   */
  asChild?: boolean;
};

export type MasonryItemElement = HTMLDivElement;

/**
 * One item of a `Masonry`. It must be a direct child of `Masonry`, which measures and positions it.
 */
export function MasonryItem({ asChild, ref, ...props }: MasonryItemProps) {
  const ItemPrimitive = asChild ? Slot.Root : "div";

  return <ItemPrimitive data-slot="masonry-item" {...props} ref={ref} />;
}
