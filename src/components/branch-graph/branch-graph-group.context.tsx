import * as React from "react";

import { BRANCH_GRAPH_GROUP_NAME } from "./branch-graph.constants";

type BranchGraphGroupContextValue = {
  ids: ReadonlyArray<string>;
  isOpen: boolean;
};

const BranchGraphGroupContext = React.createContext<BranchGraphGroupContextValue | null>(null);

type BranchGraphGroupProviderProps = BranchGraphGroupContextValue & { children: React.ReactNode };

export function BranchGraphGroupProvider({ ids, isOpen, children }: BranchGraphGroupProviderProps) {
  /** Context value: a new object on every render would re-render every consumer. */
  const value = React.useMemo<BranchGraphGroupContextValue>(() => ({ ids, isOpen }), [ids, isOpen]);

  return <BranchGraphGroupContext value={value}>{children}</BranchGraphGroupContext>;
}

export function useBranchGraphGroupContext(consumerName: string) {
  const context = React.useContext(BranchGraphGroupContext);

  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${BRANCH_GRAPH_GROUP_NAME}\``);
  }

  return context;
}
