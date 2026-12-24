import * as React from "react";

import { itemMediaVariants } from "~/components/item/item-media.styles";
import { type ItemMediaVariantType } from "~/components/item/item-media.types";
import { cn } from "~/utils";

export type ItemMediaProps = React.ComponentProps<"div"> & {
  /**
   * Kind of media: `icon` sets the size of an icon, `image` crops an image to a square, `default` leaves the content
   * as it is.
   * @default "default"
   */
  variant?: ItemMediaVariantType;
};

export function ItemMedia({ className, variant = "default", ...props }: ItemMediaProps) {
  return (
    <div
      className={cn(itemMediaVariants({ variant }), className)}
      data-slot="item-media"
      data-variant={variant}
      {...props}
    />
  );
}
