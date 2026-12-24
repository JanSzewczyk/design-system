import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

import { itemVariants } from "./item.styles";
import { type ItemSizeType, type ItemVariantType } from "./item.types";

export type ItemProps = React.ComponentProps<"div"> & {
  /**
   * Renders the single child element, such as a link, with the item's styles instead of a `div`.
   * @default false
   */
  asChild?: boolean;
  /**
   * Visual style of the item: `default` is transparent, `outline` has a border, `muted` has a filled background.
   * @default "default"
   */
  variant?: ItemVariantType;
  /**
   * Density of the item. `sm` keeps the padding of `default` and makes an image smaller; `xs` also reduces the
   * padding, the gap and the text of the description.
   * @default "default"
   */
  size?: ItemSizeType;
};

/**
 * A flexible row with media, a title, a description and actions.
 *
 * @summary Shows one entry in a list, such as a person, a file or a setting.
 */
export function Item({ className, variant = "default", size = "default", asChild = false, ...props }: ItemProps) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      className={cn(itemVariants({ className, size, variant }))}
      data-size={size}
      data-slot="item"
      data-variant={variant}
      {...props}
    />
  );
}
