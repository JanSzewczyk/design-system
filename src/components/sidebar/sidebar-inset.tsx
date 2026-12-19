import * as React from "react";

import { cn } from "~/utils";

export type SidebarInsetProps = React.ComponentProps<"main">;

/** Main content area next to the sidebar. */
export function SidebarInset({ className, ...props }: SidebarInsetProps) {
  return (
    <main
      className={cn(
        "bg-background relative flex w-full flex-1 flex-col md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ms-0 md:peer-data-[variant=inset]:rounded md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ms-2",
        className
      )}
      data-slot="sidebar-inset"
      {...props}
    />
  );
}
