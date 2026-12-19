import * as React from "react";

import { Separator } from "~/components/separator";
import { cn } from "~/utils";

export type SidebarSeparatorProps = React.ComponentProps<typeof Separator>;

/** Divider between sidebar sections. */
export function SidebarSeparator({ className, ...props }: SidebarSeparatorProps) {
  return (
    <Separator
      className={cn("bg-sidebar-border mx-2 w-auto", className)}
      data-sidebar="separator"
      data-slot="sidebar-separator"
      {...props}
    />
  );
}
