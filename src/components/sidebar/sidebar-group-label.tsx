import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

export type SidebarGroupLabelProps = React.ComponentProps<"div"> & {
  /**
   * Renders the child element instead of the default one, merging props into it.
   * @default false
   */
  asChild?: boolean;
};

/** Heading of a group. Hidden when collapsed to icons. */
export function SidebarGroupLabel({ className, asChild = false, ...props }: SidebarGroupLabelProps) {
  const Comp = asChild ? Slot.Root : "div";

  return (
    <Comp
      className={cn(
        "text-sidebar-foreground/70 ring-sidebar-ring flex h-8 shrink-0 items-center rounded px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        className
      )}
      data-sidebar="group-label"
      data-slot="sidebar-group-label"
      {...props}
    />
  );
}
