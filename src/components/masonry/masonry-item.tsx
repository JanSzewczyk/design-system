import { Slot } from "radix-ui";
import type React from "react";

export type MasonryItemProps = React.ComponentProps<"div"> & {
  asChild?: boolean;
};
export type MasonryItemElement = HTMLDivElement;

export function MasonryItem({ asChild, ref, ...props }: MasonryItemProps) {
  const ItemPrimitive = asChild ? Slot.Root : "div";

  return <ItemPrimitive data-slot="masonry-item" ref={ref} {...props} />;
}
