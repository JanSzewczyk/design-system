import * as React from "react";
import { useValidationLog } from "~/hooks";
import { cn } from "~/utils";

import { BRANCH_GRAPH_NAME } from "./branch-graph.constants";
import { BranchGraphProvider } from "./branch-graph.context";
import { type BranchGraphNode, getBranchGraphLayout } from "./branch-graph.utils";
import { type BranchGraphColor } from "./branch-graph-rail.types";

export type BranchGraphProps = Omit<React.ComponentProps<"ol">, "onSelect"> & {
  /**
   * Entries of the history with the identifiers of their parents, newest first. List every entry above its parents,
   * as `git log --topo-order` does. Render one `BranchGraphItem` per entry, in the same order.
   */
  nodes: ReadonlyArray<BranchGraphNode>;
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
  onSelect?(id: string): void;
  /**
   * Names of the long-lived branches, the most important first, such as `["main", "develop"]`. An entry that several
   * branches lead to belongs to the first of them, or to the one with the newest entry when none is listed.
   */
  branchOrder?: ReadonlyArray<string>;
  /**
   * Colours of the branches, by the `branch` of their entries: a tone of the design system or a custom property, such as
   * `var(--brand)`. Branches without a colour here take turns with `primary`, `foreground` and `muted`.
   */
  branchColors?: Readonly<Record<string, BranchGraphColor>>;
  /**
   * Name of the selected branch. The lines and entries of the other branches are dimmed.
   */
  selectedBranch?: string;
  /**
   * Called with the name of a branch when the user selects it, and with `undefined` when the user clears the selection.
   * Turns every `BranchGraphBranch` into a toggle button.
   */
  onBranchSelect?(branch: string | undefined): void;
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
  branchOrder,
  branchColors,
  selectedBranch,
  onBranchSelect,
  mergeLabel = "Merge",
  className,
  ...props
}: BranchGraphProps) {
  /** Part of the context value: a new layout would re-render every row. */
  const layout = React.useMemo(() => getBranchGraphLayout(nodes, trunkId, branchOrder), [nodes, trunkId, branchOrder]);

  const isKnownBranch = selectedBranch === undefined || layout.branches.has(selectedBranch);

  useValidationLog({
    check: isKnownBranch,
    message: `\`${selectedBranch}\` is not the \`branch\` of any node, so no branch is selected.`,
    scope: BRANCH_GRAPH_NAME
  });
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

  return (
    <BranchGraphProvider
      branchColors={branchColors}
      layout={layout}
      mergeLabel={mergeLabel}
      onBranchSelect={onBranchSelect}
      onSelect={onSelect}
      selectedBranch={isKnownBranch ? selectedBranch : undefined}
      selectedId={selectedId}
    >
      {/* Safari drops the list semantics of a list without markers unless the role is set. */}
      <ol className={cn("flex w-full flex-col text-sm", className)} data-slot="branch-graph" role="list" {...props} />
    </BranchGraphProvider>
  );
}
