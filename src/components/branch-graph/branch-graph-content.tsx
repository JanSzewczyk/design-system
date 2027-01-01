import type * as React from "react";
import { cn } from "~/utils";

export type BranchGraphContentProps = React.ComponentProps<"div">;

export function BranchGraphContent({ className, ...props }: BranchGraphContentProps) {
  return (
    <div
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5 py-2", className)}
      data-slot="branch-graph-content"
      {...props}
    />
  );
}
