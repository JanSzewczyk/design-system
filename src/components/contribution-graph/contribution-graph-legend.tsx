import * as React from "react";
import { cn } from "~/utils";

import { CONTRIBUTION_GRAPH_LEGEND_NAME } from "./contribution-graph.constants";
import { useContributionGraphContext } from "./contribution-graph.context";

export type ContributionGraphLegendProps = Omit<React.ComponentProps<"div">, "children"> & {
  /**
   * Renders your own swatch for each level, from `0` to `maxLevel`.
   */
  children?(props: { level: number }): React.ReactNode;
};

export function ContributionGraphLegend({ className, children, ...props }: ContributionGraphLegendProps) {
  const { labels, maxLevel, blockSize, blockRadius } = useContributionGraphContext(CONTRIBUTION_GRAPH_LEGEND_NAME);

  return (
    <div
      className={cn("ml-auto flex items-center gap-[3px]", className)}
      data-slot="contribution-graph-legend"
      {...props}
    >
      <span className="text-muted-foreground mr-1">{labels.legend?.less || "Less"}</span>
      {Array.from({ length: maxLevel + 1 }, (_, level) => level).map((level) =>
        children ? (
          <React.Fragment key={level}>{children({ level })}</React.Fragment>
        ) : (
          <svg height={blockSize} key={level} width={blockSize}>
            <title>{`${level} contributions`}</title>
            <rect
              className={cn(
                "stroke-border stroke-[1px]",
                'data-[level="0"]:fill-muted',
                'data-[level="1"]:fill-primary-text/30',
                'data-[level="2"]:fill-primary-text/50',
                'data-[level="3"]:fill-primary-text/70',
                'data-[level="4"]:fill-primary-text'
              )}
              data-level={level}
              height={blockSize}
              rx={blockRadius}
              ry={blockRadius}
              width={blockSize}
            />
          </svg>
        )
      )}
      <span className="text-muted-foreground ml-1">{labels.legend?.more || "More"}</span>
    </div>
  );
}
