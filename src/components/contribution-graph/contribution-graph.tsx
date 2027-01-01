import { getYear, parseISO, type Day as WeekDay } from "date-fns";
import * as React from "react";
import { cn } from "~/utils";

import { DEFAULT_LABELS } from "./contribution-graph.constants";
import { ContributionGraphContext } from "./contribution-graph.context";
import { type ContributionGraphActivity, type ContributionGraphLabels } from "./contribution-graph.types";
import { groupByWeeks } from "./contribution-graph.utils";

export type ContributionGraphProps = React.ComponentProps<"div"> & {
  /**
   * The days to show. Days missing between the first and the last date count as days without activity. With an empty
   * array nothing renders.
   */
  data: Array<ContributionGraphActivity>;
  /**
   * Space between blocks, in pixels.
   * @default 4
   */
  blockMargin?: number;
  /**
   * Corner radius of a block, in pixels.
   * @default 2
   */
  blockRadius?: number;
  /**
   * Width and height of a block, in pixels.
   * @default 12
   */
  blockSize?: number;
  /**
   * Font size of the labels, in pixels.
   * @default 14
   */
  fontSize?: number;
  /**
   * Texts of the graph, for a translation. Texts you leave out keep their English default.
   */
  labels?: ContributionGraphLabels;
  /**
   * The highest activity level. Levels above 4 have no color of their own, so set it on the blocks.
   * @default 4
   */
  maxLevel?: number;
  /**
   * Total shown in the footer. Defaults to the sum of `count` in `data`.
   */
  totalCount?: number;
  /**
   * First day of the week, from `0` (Sunday) to `6` (Saturday).
   * @default 0
   */
  weekStart?: WeekDay;
  /**
   * The calendar and, below it, the footer.
   */
  children: React.ReactNode;
};

/**
 * A calendar of small blocks, one per day, where a stronger color means more activity.
 *
 * @summary Shows how much activity there was on each day over months or a year.
 */
export function ContributionGraph({
  data,
  blockMargin = 4,
  blockRadius = 2,
  blockSize = 12,
  fontSize = 14,
  labels: labelsProp = undefined,
  maxLevel: maxLevelProp = 4,
  style = {},
  totalCount: totalCountProp = undefined,
  weekStart = 0,
  className,
  ...props
}: ContributionGraphProps) {
  const maxLevel = Math.max(1, maxLevelProp);
  const weeks = React.useMemo(() => groupByWeeks(data, weekStart), [data, weekStart]);
  const LABEL_MARGIN = 8;

  const labels = { ...DEFAULT_LABELS, ...labelsProp };
  const labelHeight = fontSize + LABEL_MARGIN;

  const year = data.length > 0 ? getYear(parseISO(data[0].date)) : new Date().getFullYear();

  const totalCount =
    typeof totalCountProp === "number" ? totalCountProp : data.reduce((sum, activity) => sum + activity.count, 0);

  const width = weeks.length * (blockSize + blockMargin) - blockMargin;
  const height = labelHeight + (blockSize + blockMargin) * 7 - blockMargin;

  if (data.length === 0) {
    return null;
  }

  return (
    <ContributionGraphContext.Provider
      value={{
        blockMargin,
        blockRadius,
        blockSize,
        data,
        fontSize,
        height,
        labelHeight,
        labels,
        maxLevel,
        totalCount,
        weekStart,
        weeks,
        width,
        year
      }}
    >
      <div
        className={cn("flex w-max max-w-full flex-col gap-2", className)}
        data-slot="contribution-graph"
        style={{ fontSize, ...style }}
        {...props}
      />
    </ContributionGraphContext.Provider>
  );
}
