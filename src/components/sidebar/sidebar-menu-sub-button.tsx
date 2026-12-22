import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

import { type SidebarMenuSubButtonSize } from "./sidebar-menu-sub-button.types";

export type SidebarMenuSubButtonProps = React.ComponentProps<"a"> & {
  /**
   * Renders the child element instead of the default one, merging props into it.
   * @default false
   */
  asChild?: boolean;
  /**
   * Text size.
   * @default "md"
   */
  size?: SidebarMenuSubButtonSize;
  /**
   * Highlights the link as the current page.
   * @default false
   */
  isActive?: boolean;
};

/** Link of a nested row. */
export function SidebarMenuSubButton({
  asChild = false,
  size = "md",
  isActive = false,
  className,
  ...props
}: SidebarMenuSubButtonProps) {
  const Comp = asChild ? Slot.Root : "a";

  return (
    <Comp
      className={cn(
        "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent active:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground [&>svg]:text-sidebar-accent-foreground flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded px-2 outline-hidden group-data-[collapsible=icon]:hidden focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[size=md]:text-sm data-[size=sm]:text-xs rtl:translate-x-px [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
        className
      )}
      data-active={isActive}
      data-sidebar="menu-sub-button"
      data-size={size}
      data-slot="sidebar-menu-sub-button"
      {...props}
    />
  );
}
