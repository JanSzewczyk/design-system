import { ChevronRightIcon } from "lucide-react";
import type * as React from "react";
import { CollapsibleTrigger } from "~/components/collapsible";
import { cn } from "~/utils";

import { BRANCH_GRAPH_GROUP_TRIGGER_NAME } from "./branch-graph.constants";
import { useBranchGraphContext } from "./branch-graph.context";
import { getGroupRow, getTopLinks, isOtherBranch } from "./branch-graph.utils";
import { useBranchGraphGroupContext } from "./branch-graph-group.context";
import { BranchGraphRail } from "./branch-graph-rail";

export type BranchGraphGroupTriggerProps = React.ComponentProps<"button">;

export function BranchGraphGroupTrigger({ className, children, ...props }: BranchGraphGroupTriggerProps) {
  const { layout, selectedBranch, selectedId } = useBranchGraphContext(BRANCH_GRAPH_GROUP_TRIGGER_NAME);
  const { ids, isOpen } = useBranchGraphGroupContext(BRANCH_GRAPH_GROUP_TRIGGER_NAME);
  const rows = ids.map((id) => layout.rows.get(id)).filter((row) => row !== undefined);
  const groupRow = getGroupRow(rows);
  // Above the entries of an open group the lines only run down to the first of them.
  const openRow = rows[0] ? { ...rows[0], incoming: [], outgoing: [], passing: getTopLinks(rows[0]) } : undefined;
  const hasSelection = !isOpen && selectedId !== undefined && ids.includes(selectedId);
  const isDimmed = !hasSelection && rows.every(({ branch }) => isOtherBranch(branch, selectedBranch));

  return (
    <div
      className={cn(
        "text-muted-foreground hover:bg-muted/50 relative flex min-h-9 gap-2 rounded pe-2 transition-colors",
        "data-selected:bg-accent data-selected:text-accent-foreground data-selected:hover:bg-accent"
      )}
      data-dimmed={isDimmed || undefined}
      data-selected={hasSelection || undefined}
      data-slot="branch-graph-group-row"
    >
      <BranchGraphRail marker={isOpen ? "none" : "group"} row={isOpen ? openRow : groupRow} />
      <CollapsibleTrigger
        aria-current={hasSelection ? "true" : undefined}
        className={cn(
          "flex min-w-0 flex-1 cursor-pointer items-center gap-1 py-2 text-start outline-none",
          // The button covers the whole row, like the title of a selectable entry.
          "after:absolute after:inset-0 after:rounded",
          "focus-visible:after:ring-ring/50 focus-visible:after:ring-3 focus-visible:after:ring-inset",
          className
        )}
        data-slot="branch-graph-group-trigger"
        {...props}
      >
        <ChevronRightIcon
          aria-hidden="true"
          className={cn("size-4 shrink-0 transition-transform", isOpen ? "rotate-90" : "rtl:rotate-180")}
        />
        {children}
      </CollapsibleTrigger>
    </div>
  );
}
