import * as React from "react";

import { CHART_ROOT_NAME } from "./chart.constants";
import { type ChartConfig } from "./chart.types";

export interface ChartContextValue {
  config: ChartConfig;
}

export const ChartContext = React.createContext<ChartContextValue | null>(null);

export function useChartContext(consumerName: string) {
  const context = React.useContext(ChartContext);

  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${CHART_ROOT_NAME}\``);
  }

  return context;
}
