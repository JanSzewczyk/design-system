import { Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { badgeVariants } from "~/components/badge/badge.styles";
import { cn } from "~/utils";

import { type BadgeVariant } from "./badge.types";

export type BadgeProps = React.ComponentProps<"span"> & {
  /**
   * Colour of the badge: `primary`, `secondary` and `outline` for neutral labels, `success`, `warning` and `error`
   * for a state.
   * @default "primary"
   */
  variant?: BadgeVariant;
  /**
   * Renders the single child element, such as a link, with the badge's styles instead of a `span`.
   * @default false
   */
  asChild?: boolean;
};

/**
 * A small inline label with a coloured background.
 *
 * @summary Labels an item with a short status, category or count.
 */
export function Badge({ className, variant = "primary", asChild = false, ...props }: BadgeProps) {
  const Comp = asChild ? SlotPrimitive.Slot : "span";

  return <Comp className={cn(badgeVariants({ variant }), className)} data-slot="badge" {...props} />;
}
