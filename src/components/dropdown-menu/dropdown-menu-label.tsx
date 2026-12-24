import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type LabelPrimitiveProps = React.ComponentProps<typeof DropdownMenuPrimitive.Label>;

export type DropdownMenuLabelProps = LabelPrimitiveProps & {
  /**
   * Indents the content to line it up with items that have an icon. Leave it out for no indent.
   */
  inset?: boolean;
};

/** A heading for a group of items. The arrow keys skip it. */
export function DropdownMenuLabel({ className, inset, ...props }: DropdownMenuLabelProps) {
  return (
    <DropdownMenuPrimitive.Label
      className={cn("text-muted-foreground px-1.5 py-1 text-xs font-medium data-inset:ps-7", className)}
      data-inset={inset}
      data-slot="dropdown-menu-label"
      {...props}
    />
  );
}
