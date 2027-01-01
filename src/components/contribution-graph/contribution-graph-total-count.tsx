import * as React from "react";
import { cn } from "~/utils";

import { CONTRIBUTION_GRAPH_TOTAL_COUNT_NAME } from "./contribution-graph.constants";
import { useContributionGraphContext } from "./contribution-graph.context";

export type ContributionGraphTotalCountProps = Omit<React.ComponentProps<"div">, "children"> & {
  /**
   * Renders your own total instead of the default text. `year` is the year of the first entry in `data`.
   */
  children?(props: { totalCount: number; year: number }): React.ReactNode;
};

export function ContributionGraphTotalCount({ className, children, ...props }: ContributionGraphTotalCountProps) {
  const { totalCount, year, labels } = useContributionGraphContext(CONTRIBUTION_GRAPH_TOTAL_COUNT_NAME);

  if (children) {
    return <>{children({ totalCount, year })}</>;
  }

  return (
    <div className={cn("text-muted-foreground", className)} data-slot="contribution-graph-total-count" {...props}>
      {labels.totalCount
        ? labels.totalCount.replace("{{count}}", String(totalCount)).replace("{{year}}", String(year))
        : `${totalCount} activities in ${year}`}
    </div>
  );
}
