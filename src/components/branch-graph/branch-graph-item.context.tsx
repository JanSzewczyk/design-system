import * as React from "react";

import { BRANCH_GRAPH_ITEM_NAME } from "./branch-graph.constants";

export interface BranchGraphItemContextValue {
  id: string;
  isSelected: boolean;
}

export const BranchGraphItemContext = React.createContext<BranchGraphItemContextValue | null>(null);

export function useBranchGraphItemContext(consumerName: string) {
  const context = React.useContext(BranchGraphItemContext);

  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${BRANCH_GRAPH_ITEM_NAME}\``);
  }

  return context;
}
