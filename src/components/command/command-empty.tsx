import { Command as CommandPrimitive } from "cmdk";
import * as React from "react";

import { cn } from "~/utils";

export type CommandEmptyProps = React.ComponentProps<typeof CommandPrimitive.Empty>;

export function CommandEmpty({ className, ...props }: CommandEmptyProps) {
  return (
    <CommandPrimitive.Empty
      className={cn("py-6 text-center text-sm", className)}
      data-slot="command-empty"
      {...props}
    />
  );
}
