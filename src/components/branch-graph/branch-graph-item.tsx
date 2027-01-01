import type * as React from "react";
import { useValidationLog } from "~/hooks";
import { cn } from "~/utils";

import { BRANCH_GRAPH_ITEM_NAME } from "./branch-graph.constants";
import { useBranchGraphContext } from "./branch-graph.context";
import { isOtherBranch } from "./branch-graph.utils";
import { BranchGraphItemProvider } from "./branch-graph-item.context";
import { BranchGraphRail } from "./branch-graph-rail";

export type BranchGraphItemProps = Omit<React.ComponentProps<"li">, "id"> & {
  /**
   * Identifier of the entry in the `nodes` of the `BranchGraph`. It is not set as the `id` attribute of the element.
   */
  id: string;
};

export function BranchGraphItem({ id, className, children, ...props }: BranchGraphItemProps) {
  const { layout, mergeLabel, selectedBranch, selectedId } = useBranchGraphContext(BRANCH_GRAPH_ITEM_NAME);
  const row = layout.rows.get(id);
  const isSelected = selectedId === id;

  useValidationLog({
    check: row !== undefined,
    message: `\`${id}\` is not in the \`nodes\` of the graph, so its row has no lines.`,
    scope: BRANCH_GRAPH_ITEM_NAME
  });

  return (
    <BranchGraphItemProvider id={id} isSelected={isSelected}>
      <li
        className={cn(
          "relative flex min-h-9 gap-2 rounded pe-2 transition-colors",
          "has-[[data-slot=branch-graph-title]:is(a,button)]:hover:bg-muted/50",
          "data-dimmed:text-muted-foreground",
          "data-selected:bg-accent data-selected:text-accent-foreground data-selected:hover:bg-accent",
          className
        )}
        data-branch={row?.branch}
        data-dimmed={(!isSelected && isOtherBranch(row?.branch, selectedBranch)) || undefined}
        data-merge={row?.isMerge || undefined}
        data-selected={isSelected || undefined}
        data-slot="branch-graph-item"
        {...props}
      >
        <BranchGraphRail row={row} />
        {row?.isMerge ? <span className="sr-only">{mergeLabel}</span> : null}
        {children}
      </li>
    </BranchGraphItemProvider>
  );
}
