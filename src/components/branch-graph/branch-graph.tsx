import * as React from "react";
import { useValidationLog } from "~/hooks";
import { cn } from "~/utils";

import { BRANCH_GRAPH_NAME } from "./branch-graph.constants";
import { BranchGraphContext, type BranchGraphContextValue } from "./branch-graph.context";
import { type BranchGraphNode } from "./branch-graph.types";
import { getBranchGraphLayout } from "./branch-graph.utils";

export type BranchGraphProps = Omit<React.ComponentProps<"ol">, "onSelect"> & {
  /**
   * Entries of the history with the identifiers of their parents, newest first. List every entry above its parents,
   * as `git log --topo-order` does. Render one `BranchGraphItem` per entry, in the same order.
   */
  nodes: readonly BranchGraphNode[];
  /**
   * Identifier of the newest entry of the main branch. Keeps that branch on the first line, also when another branch
   * has newer entries.
   */
  trunkId?: string;
  /**
   * Identifier of the selected entry. The matching `BranchGraphItem` is highlighted and its title gets
   * `aria-current="true"`.
   */
  selectedId?: string;
  /**
   * Called with the identifier of an entry when the user selects it. Turns every `BranchGraphTitle` into a button.
   */
  onSelect?: (id: string) => void;
  /**
   * Text that tells screen reader users that an entry joins several branches.
   * @default "Merge"
   */
  mergeLabel?: string;
};

/**
 * A vertical list of entries with a graph of their branches and merges next to it, like the commit graph of git.
 *
 * @summary Shows a history with branches and merges, such as git commits.
 */
export function BranchGraph({
  nodes,
  trunkId,
  selectedId,
  onSelect,
  mergeLabel = "Merge",
  className,
  ...props
}: BranchGraphProps) {
  const layout = React.useMemo(() => getBranchGraphLayout(nodes, trunkId), [nodes, trunkId]);

  useValidationLog({
    check: layout.duplicateIds.length === 0,
    message: `Every node needs a unique \`id\`. Repeated: ${layout.duplicateIds.join(", ")}.`,
    scope: BRANCH_GRAPH_NAME
  });
  useValidationLog({
    check: layout.misplacedIds.length === 0,
    message: `List every node above its parents. Listed below a parent: ${layout.misplacedIds.join(", ")}.`,
    scope: BRANCH_GRAPH_NAME
  });

  const contextValue = React.useMemo<BranchGraphContextValue>(
    () => ({ layout, mergeLabel, onSelect, selectedId }),
    [layout, mergeLabel, onSelect, selectedId]
  );

  return (
    <BranchGraphContext.Provider value={contextValue}>
      {/* Safari drops the list semantics of a list without markers unless the role is set. */}
      <ol className={cn("flex w-full flex-col text-sm", className)} data-slot="branch-graph" role="list" {...props} />
    </BranchGraphContext.Provider>
  );
}
