import type * as React from "react";
import { cn } from "~/utils";

export type BranchGraphHeaderProps = React.ComponentProps<"div">;

export function BranchGraphHeader({ className, ...props }: BranchGraphHeaderProps) {
  return (
    <div
      className={cn("flex min-h-5 flex-wrap items-center gap-x-2 gap-y-1", className)}
      data-slot="branch-graph-header"
      {...props}
    />
  );
}
