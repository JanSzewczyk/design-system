import * as React from "react";

import { type CHART_THEMES } from "./chart.constants";

/**
 * Describes each data key of a chart: how it is labelled and coloured.
 * Set either `color` (one colour) or `theme` (a colour per light/dark theme), never both.
 */
export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode;
    icon?: React.ComponentType;
  } & ({ color?: string; theme?: never } | { color?: never; theme: Record<keyof typeof CHART_THEMES, string> })
>;
