import type * as React from "react";
import { cn } from "~/utils";

export type BranchGraphDescriptionProps = React.ComponentProps<"div">;

export function BranchGraphDescription({ className, ...props }: BranchGraphDescriptionProps) {
  return (
    <div
      className={cn("text-muted-foreground text-xs [&_:is(a,button)]:relative [&_:is(a,button)]:z-10", className)}
      data-slot="branch-graph-description"
      {...props}
    />
  );
}
