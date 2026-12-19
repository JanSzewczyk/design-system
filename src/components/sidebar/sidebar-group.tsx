import * as React from "react";

import { cn } from "~/utils";

export type SidebarGroupProps = React.ComponentProps<"div">;

/** A section of the sidebar. */
export function SidebarGroup({ className, ...props }: SidebarGroupProps) {
  return (
    <div
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      data-sidebar="group"
      data-slot="sidebar-group"
      {...props}
    />
  );
}
