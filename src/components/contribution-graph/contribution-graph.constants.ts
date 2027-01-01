import { type ContributionGraphLabels } from "./contribution-graph.types";

export const CONTRIBUTION_GRAPH_ROOT_NAME = "ContributionGraph";
export const CONTRIBUTION_GRAPH_BLOCK_NAME = "ContributionGraphBlock";
export const CONTRIBUTION_GRAPH_CALENDAR_NAME = "ContributionGraphCalendar";
export const CONTRIBUTION_GRAPH_LEGEND_NAME = "ContributionGraphLegend";
export const CONTRIBUTION_GRAPH_TOTAL_COUNT_NAME = "ContributionGraphTotalCount";

export const DEFAULT_MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];

export const DEFAULT_LABELS: ContributionGraphLabels = {
  legend: {
    less: "Less",
    more: "More"
  },
  months: DEFAULT_MONTH_LABELS,
  totalCount: "{{count}} activities in {{year}}",
  weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
};
