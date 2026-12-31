import { CURVE_HEIGHT, LANE_WIDTH, NODE_OFFSET, NODE_RADIUS } from "./branch-graph.constants";
import { type BranchGraphRow, getIncomingPath, getLaneX, getOutgoingPath } from "./branch-graph.utils";
import { branchGraphDotVariants, branchGraphLineVariants } from "./branch-graph-rail.styles";

type BranchGraphRailProps = {
  laneCount: number;
  row?: BranchGraphRow;
};

export function BranchGraphRail({ laneCount, row }: BranchGraphRailProps) {
  const width = laneCount * LANE_WIDTH;
  // The line of the node's own branch comes first in both lists. Drawn last, it stays on top of the others.
  const incoming = row ? [...row.incoming].reverse() : [];
  const outgoing = row ? [...row.outgoing].reverse() : [];

  return (
    <div aria-hidden="true" className="relative shrink-0" data-slot="branch-graph-rail" style={{ width }}>
      {row ? (
        // Without a `viewBox` one unit is one pixel, and `100%` is the height of the row, whatever its content is.
        <svg className="absolute inset-0 size-full rtl:-scale-x-100" focusable="false">
          {row.passing.map(({ lane, tone }) => (
            <line
              className={branchGraphLineVariants({ tone })}
              key={`passing-${lane}`}
              x1={getLaneX(lane)}
              x2={getLaneX(lane)}
              y1={0}
              y2="100%"
            />
          ))}
          {incoming.map(({ lane, tone }) => (
            <path
              className={branchGraphLineVariants({ tone })}
              d={getIncomingPath(lane, row.lane)}
              key={`incoming-${lane}`}
            />
          ))}
          {outgoing.map(({ lane, tone }) => (
            <g className={branchGraphLineVariants({ tone })} key={`outgoing-${lane}`}>
              <path d={getOutgoingPath(row.lane, lane)} />
              <line x1={getLaneX(lane)} x2={getLaneX(lane)} y1={CURVE_HEIGHT} y2="100%" />
            </g>
          ))}
          <circle
            className={branchGraphDotVariants({ isMerge: row.isMerge, tone: row.tone })}
            cx={getLaneX(row.lane)}
            cy={NODE_OFFSET}
            r={NODE_RADIUS}
          />
        </svg>
      ) : null}
    </div>
  );
}
