import { type Day as WeekDay } from "date-fns";
import * as React from "react";

import { CONTRIBUTION_GRAPH_ROOT_NAME } from "./contribution-graph.constants";
import { type ContributionGraphActivity, type ContributionGraphLabels } from "./contribution-graph.types";
import { type Week } from "./contribution-graph.utils";

export type ContributionGraphContextValue = {
  data: Array<ContributionGraphActivity>;
  weeks: Array<Week>;
  blockMargin: number;
  blockRadius: number;
  blockSize: number;
  fontSize: number;
  labels: ContributionGraphLabels;
  labelHeight: number;
  maxLevel: number;
  totalCount: number;
  weekStart: WeekDay;
  year: number;
  width: number;
  height: number;
};

export const ContributionGraphContext = React.createContext<ContributionGraphContextValue | null>(null);

export function useContributionGraphContext(consumerName: string) {
  const context = React.useContext(ContributionGraphContext);

  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${CONTRIBUTION_GRAPH_ROOT_NAME}\``);
  }

  return context;
}
