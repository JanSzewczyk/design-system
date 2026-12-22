import { Command as CommandPrimitive } from "cmdk";
import * as React from "react";

import { cn } from "~/utils";

type CommandGroupRootProps = React.ComponentProps<typeof CommandPrimitive.Group>;

export type CommandGroupProps = Omit<CommandGroupRootProps, "forceMount" | "heading" | "value"> & {
  /**
   * Keeps the group rendered whatever the search text is.
   */
  forceMount?: CommandGroupRootProps["forceMount"];
  /**
   * Title shown above the items of the group.
   */
  heading?: CommandGroupRootProps["heading"];
  /**
   * Unique value of the group. Inferred from `heading` when omitted; set it when `heading` is not plain text.
   */
  value?: CommandGroupRootProps["value"];
};

export function CommandGroup({ className, ...props }: CommandGroupProps) {
  return (
    <CommandPrimitive.Group
      className={cn(
        "text-foreground **:[[cmdk-group-heading]]:text-muted-foreground overflow-hidden p-1 **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium",
        className
      )}
      data-slot="command-group"
      {...props}
    />
  );
}
