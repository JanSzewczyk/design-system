import * as React from "react";

import { BRANCH_GRAPH_ITEM_NAME } from "./branch-graph.constants";

type BranchGraphItemContextValue = {
  id: string;
  isSelected: boolean;
};

const BranchGraphItemContext = React.createContext<BranchGraphItemContextValue | null>(null);

type BranchGraphItemProviderProps = BranchGraphItemContextValue & { children: React.ReactNode };

export function BranchGraphItemProvider({ id, isSelected, children }: BranchGraphItemProviderProps) {
  /** Context value: a new object on every render would re-render every consumer. */
  const value = React.useMemo<BranchGraphItemContextValue>(() => ({ id, isSelected }), [id, isSelected]);

  return <BranchGraphItemContext value={value}>{children}</BranchGraphItemContext>;
}

export function useBranchGraphItemContext(consumerName: string) {
  const context = React.useContext(BranchGraphItemContext);

  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${BRANCH_GRAPH_ITEM_NAME}\``);
  }

  return context;
}
