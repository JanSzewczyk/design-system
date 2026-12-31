import * as React from "react";
import { useValidationLog } from "~/hooks";
import { cn } from "~/utils";

import { BRANCH_GRAPH_ITEM_NAME } from "./branch-graph.constants";
import { useBranchGraphContext } from "./branch-graph.context";
import { BranchGraphItemContext, type BranchGraphItemContextValue } from "./branch-graph-item.context";
import { BranchGraphRail } from "./branch-graph-rail";

export type BranchGraphItemProps = Omit<React.ComponentProps<"li">, "id"> & {
  /**
   * Identifier of the entry in the `nodes` of the `BranchGraph`. It is not set as the `id` attribute of the element.
   */
  id: string;
};

export function BranchGraphItem({ id, className, children, ...props }: BranchGraphItemProps) {
  const { layout, mergeLabel, selectedId } = useBranchGraphContext(BRANCH_GRAPH_ITEM_NAME);
  const row = layout.rows.get(id);
  const isSelected = selectedId === id;

  useValidationLog({
    check: row !== undefined,
    message: `\`${id}\` is not in the \`nodes\` of the graph, so its row has no lines.`,
    scope: BRANCH_GRAPH_ITEM_NAME
  });

  const contextValue = React.useMemo<BranchGraphItemContextValue>(() => ({ id, isSelected }), [id, isSelected]);

  return (
    <BranchGraphItemContext.Provider value={contextValue}>
      <li
        className={cn(
          "relative flex min-h-9 gap-2 rounded pe-2 transition-colors",
          "has-[[data-slot=branch-graph-title]:is(a,button)]:hover:bg-muted/50",
          "data-selected:bg-accent data-selected:text-accent-foreground data-selected:hover:bg-accent",
          className
        )}
        data-merge={row?.isMerge || undefined}
        data-selected={isSelected || undefined}
        data-slot="branch-graph-item"
        {...props}
      >
        <BranchGraphRail laneCount={layout.laneCount} row={row} />
        {row?.isMerge ? <span className="sr-only">{mergeLabel}</span> : null}
        {children}
      </li>
    </BranchGraphItemContext.Provider>
  );
}
