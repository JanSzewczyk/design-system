import { Command as CommandPrimitive } from "cmdk";
import * as React from "react";

import { cn } from "~/utils";

export type CommandListProps = React.ComponentProps<typeof CommandPrimitive.List>;

export function CommandList({ className, ...props }: CommandListProps) {
  return (
    <CommandPrimitive.List
      className={cn("no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none", className)}
      data-slot="command-list"
      {...props}
    />
  );
}
