import { ChevronRightIcon } from "lucide-react";
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type SubTriggerPrimitiveProps = React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger>;

export type DropdownMenuSubTriggerProps = SubTriggerPrimitiveProps & {
  /**
   * Indents the content to line it up with items that have an icon. Leave it out for no indent.
   */
  inset?: boolean;
  /**
   * Dims the item and keeps its submenu closed. The arrow keys skip it.
   * @default false
   */
  disabled?: SubTriggerPrimitiveProps["disabled"];
  /**
   * Text matched when the user types to find the item. Set it when the content is not plain text.
   */
  textValue?: SubTriggerPrimitiveProps["textValue"];
};

/** The item that opens a submenu, with a chevron at its end. */
export function DropdownMenuSubTrigger({ className, inset, children, ...props }: DropdownMenuSubTriggerProps) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      className={cn(
        "flex cursor-default items-center gap-1.5 rounded px-1.5 py-1 text-sm outline-hidden select-none",
        "data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
        "focus:bg-accent focus:text-accent-foreground not-data-[variant=error]:focus:**:text-accent-foreground",
        "data-inset:ps-7",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      data-inset={inset}
      data-slot="dropdown-menu-sub-trigger"
      {...props}
    >
      {children}
      <ChevronRightIcon className="ms-auto rtl:rotate-180" />
    </DropdownMenuPrimitive.SubTrigger>
  );
}
