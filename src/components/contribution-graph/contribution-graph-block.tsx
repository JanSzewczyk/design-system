import * as React from "react";
import { cn } from "~/utils";

import { CONTRIBUTION_GRAPH_BLOCK_NAME } from "./contribution-graph.constants";
import { useContributionGraphContext } from "./contribution-graph.context";
import { type ContributionGraphActivity } from "./contribution-graph.types";

export type ContributionGraphBlockProps = React.ComponentProps<"rect"> & {
  /**
   * The day the block shows. Pass it on from the calendar.
   */
  activity: ContributionGraphActivity;
  /**
   * Row of the block. Pass it on from the calendar.
   */
  dayIndex: number;
  /**
   * Column of the block. Pass it on from the calendar.
   */
  weekIndex: number;
  /**
   * Text that screen readers read for the block. Defaults to the count and the date in English, such as
   * `3 activities on 2026-01-15`.
   */
  "aria-label"?: string;
};

export function ContributionGraphBlock({
  activity,
  dayIndex,
  weekIndex,
  className,
  ...props
}: ContributionGraphBlockProps) {
  const { blockSize, blockMargin, blockRadius, labelHeight, maxLevel } =
    useContributionGraphContext(CONTRIBUTION_GRAPH_BLOCK_NAME);

  if (activity.level < 0 || activity.level > maxLevel) {
    throw new RangeError(
      `Provided activity level ${activity.level} for ${activity.date} is out of range. It must be between 0 and ${maxLevel}.`
    );
  }

  return (
    <rect
      aria-label={`${activity.count} activities on ${activity.date}`}
      className={cn(
        'data-[level="0"]:fill-muted',
        'data-[level="1"]:fill-primary-text/30',
        'data-[level="2"]:fill-primary-text/50',
        'data-[level="3"]:fill-primary-text/70',
        'data-[level="4"]:fill-primary-text',
        className
      )}
      data-count={activity.count}
      data-date={activity.date}
      data-level={activity.level}
      data-slot="contribution-graph-block"
      height={blockSize}
      role="img"
      rx={blockRadius}
      ry={blockRadius}
      width={blockSize}
      x={(blockSize + blockMargin) * weekIndex}
      y={labelHeight + (blockSize + blockMargin) * dayIndex}
      {...props}
    />
  );
}
