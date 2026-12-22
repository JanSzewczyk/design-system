import * as React from "react";

import { Input } from "~/components/input";
import { cn } from "~/utils";

export type SidebarInputProps = React.ComponentProps<typeof Input>;

/** Input styled for the sidebar, e.g. for search. */
export function SidebarInput({ className, ...props }: SidebarInputProps) {
  return (
    <Input
      className={cn("bg-background h-8 w-full shadow-none", className)}
      data-sidebar="input"
      data-slot="sidebar-input"
      {...props}
    />
  );
}
