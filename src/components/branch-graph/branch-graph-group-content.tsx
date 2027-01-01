import type * as React from "react";
import { CollapsibleContent } from "~/components/collapsible";
import { cn } from "~/utils";

export type BranchGraphGroupContentProps = React.ComponentProps<"ol">;

export function BranchGraphGroupContent({ className, children, ...props }: BranchGraphGroupContentProps) {
  return (
    <CollapsibleContent asChild>
      {/* Safari drops the list semantics of a list without markers unless the role is set. */}
      <ol className={cn("flex flex-col", className)} data-slot="branch-graph-group-content" role="list" {...props}>
        {children}
      </ol>
    </CollapsibleContent>
  );
}
