import * as React from "react";

import { BRANCH_GRAPH_NAME } from "./branch-graph.constants";
import { type BranchGraphLayout } from "./branch-graph.utils";

type BranchGraphContextValue = {
  layout: BranchGraphLayout;
  mergeLabel: string;
  selectedId?: string;
  onSelect?(id: string): void;
};

const BranchGraphContext = React.createContext<BranchGraphContextValue | null>(null);

type BranchGraphProviderProps = BranchGraphContextValue & { children: React.ReactNode };

export function BranchGraphProvider({ layout, mergeLabel, onSelect, selectedId, children }: BranchGraphProviderProps) {
  /** Context value: a new object on every render would re-render every consumer. */
  const value = React.useMemo<BranchGraphContextValue>(
    () => ({ layout, mergeLabel, onSelect, selectedId }),
    [layout, mergeLabel, onSelect, selectedId]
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
