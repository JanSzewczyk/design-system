import * as React from "react";

import { cn } from "~/utils";

export type SidebarContentProps = React.ComponentProps<"div">;

/** Scrollable area between the header and the footer. */
export function SidebarContent({ className, ...props }: SidebarContentProps) {
  return (
    <div
      className={cn(
        "no-scrollbar flex min-h-0 flex-1 flex-col gap-0 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className
      )}
      data-sidebar="content"
      data-slot="sidebar-content"
      {...props}
    />
  );
}
