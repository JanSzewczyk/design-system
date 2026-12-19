import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

export type SidebarGroupActionProps = React.ComponentProps<"button"> & {
  /**
   * Renders the child element instead of the default one, merging props into it.
   * @default false
   */
  asChild?: boolean;
};

/** Icon button in the corner of a group. */
export function SidebarGroupAction({ className, asChild = false, ...props }: SidebarGroupActionProps) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      className={cn(
        "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded p-0 outline-hidden transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 focus-visible:ring-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
        className
      )}
      data-sidebar="group-action"
      data-slot="sidebar-group-action"
      {...props}
    />
  );
}
