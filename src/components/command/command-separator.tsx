import { Command as CommandPrimitive } from "cmdk";
import * as React from "react";

import { cn } from "~/utils";

export type CommandSeparatorProps = React.ComponentProps<typeof CommandPrimitive.Separator>;

export function CommandSeparator({ className, ...props }: CommandSeparatorProps) {
  return (
    <CommandPrimitive.Separator
      className={cn("bg-border -mx-1 h-px", className)}
      data-slot="command-separator"
      {...props}
    />
  );
}
