import type * as React from "react";
import { cn } from "~/utils";

export type BranchGraphActionsProps = React.ComponentProps<"div">;

export function BranchGraphActions({ className, ...props }: BranchGraphActionsProps) {
  return (
    <div
      className={cn("relative z-10 flex h-9 shrink-0 items-center gap-1", className)}
      data-slot="branch-graph-actions"
      {...props}
    />
  );
}
