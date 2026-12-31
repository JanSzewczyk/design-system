import * as React from "react";

import { BRANCH_GRAPH_NAME } from "./branch-graph.constants";
import { type BranchGraphLayout } from "./branch-graph.utils";

export interface BranchGraphContextValue {
  layout: BranchGraphLayout;
  mergeLabel: string;
  selectedId?: string;
  onSelect?: (id: string) => void;
}

export const BranchGraphContext = React.createContext<BranchGraphContextValue | null>(null);

export function useBranchGraphContext(consumerName: string) {
  const context = React.useContext(BranchGraphContext);

  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${BRANCH_GRAPH_NAME}\``);
  }

  return context;
}
