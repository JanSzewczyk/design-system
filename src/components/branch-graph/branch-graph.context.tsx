import * as React from "react";

import { BRANCH_GRAPH_NAME } from "./branch-graph.constants";
import { type BranchGraphLayout } from "./branch-graph.utils";
import { type BranchGraphColor } from "./branch-graph-rail.types";

type BranchGraphContextValue = {
  branchColors?: Readonly<Record<string, BranchGraphColor>>;
  layout: BranchGraphLayout;
  mergeLabel: string;
  selectedBranch?: string;
  selectedId?: string;
  onBranchSelect?(branch: string | undefined): void;
  onSelect?(id: string): void;
};

const BranchGraphContext = React.createContext<BranchGraphContextValue | null>(null);

type BranchGraphProviderProps = BranchGraphContextValue & { children: React.ReactNode };

export function BranchGraphProvider({
  branchColors,
  layout,
  mergeLabel,
  onBranchSelect,
  onSelect,
  selectedBranch,
  selectedId,
  children
}: BranchGraphProviderProps) {
  /** Context value: a new object on every render would re-render every consumer. */
  const value = React.useMemo<BranchGraphContextValue>(
    () => ({ branchColors, layout, mergeLabel, onBranchSelect, onSelect, selectedBranch, selectedId }),
    [branchColors, layout, mergeLabel, onBranchSelect, onSelect, selectedBranch, selectedId]
  );

  return <BranchGraphContext value={value}>{children}</BranchGraphContext>;
}

export function useBranchGraphContext(consumerName: string) {
  const context = React.useContext(BranchGraphContext);

  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${BRANCH_GRAPH_NAME}\``);
  }

  return context;
}
