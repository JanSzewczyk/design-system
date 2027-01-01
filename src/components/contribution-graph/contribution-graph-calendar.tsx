import * as React from "react";
import { cn } from "~/utils";

import { CONTRIBUTION_GRAPH_CALENDAR_NAME } from "./contribution-graph.constants";
import { useContributionGraphContext } from "./contribution-graph.context";
import { type ContributionGraphActivity } from "./contribution-graph.types";
import { getMonthLabels } from "./contribution-graph.utils";

export type ContributionGraphCalendarProps = Omit<React.ComponentProps<"div">, "children"> & {
  /**
   * Hides the month names above the blocks.
   * @default false
   */
  hideMonthLabels?: boolean;
  /**
   * Renders the block of one day. Called for every day of the calendar.
   */
  children(props: { activity: ContributionGraphActivity; dayIndex: number; weekIndex: number }): React.ReactNode;
};

export function ContributionGraphCalendar({
  hideMonthLabels = false,
  className,
  children,
  ...props
}: ContributionGraphCalendarProps) {
  const { weeks, width, height, blockSize, blockMargin, labels } = useContributionGraphContext(
    CONTRIBUTION_GRAPH_CALENDAR_NAME
  );

  const monthLabels = React.useMemo(() => getMonthLabels(weeks, labels.months), [weeks, labels.months]);

  return (
    <div
      className={cn("max-w-full overflow-x-auto overflow-y-hidden", className)}
      data-slot="contribution-graph-calendar"
      {...props}
    >
      <svg className="block overflow-visible" height={height} viewBox={`0 0 ${width} ${height}`} width={width}>
        <title>Contribution Graph</title>
        {hideMonthLabels ? null : (
          <g className="fill-muted-foreground">
            {monthLabels.map(({ label, weekIndex }) => (
              <text dominantBaseline="hanging" key={weekIndex} x={(blockSize + blockMargin) * weekIndex}>
                {label}
              </text>
            ))}
          </g>
        )}
        {weeks.map((week, weekIndex) =>
          week.map((activity, dayIndex) => {
            if (!activity) {
              return null;
            }

            return <React.Fragment key={activity.date}>{children({ activity, dayIndex, weekIndex })}</React.Fragment>;
          })
        )}
      </svg>
    </div>
  );
}
