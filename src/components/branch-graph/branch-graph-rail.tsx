import type * as React from "react";

import {
  BRANCH_GRAPH_NAME,
  CURVE_HEIGHT,
  GROUP_MARKER_HEIGHT,
  GROUP_MARKER_WIDTH,
  LANE_WIDTH,
  NODE_OFFSET,
  NODE_RADIUS
} from "./branch-graph.constants";
import { useBranchGraphContext } from "./branch-graph.context";
import {
  type BranchGraphLink,
  type BranchGraphRow,
  getIncomingPath,
  getLaneX,
  getOutgoingPath,
  isOtherBranch
} from "./branch-graph.utils";
import { branchGraphDotVariants, branchGraphStrokeVariants } from "./branch-graph-rail.styles";
import { getBranchColor, getColorProps } from "./branch-graph-rail.utils";

type BranchGraphStrokeProps = { children: React.ReactNode; link: Omit<BranchGraphLink, "lane"> };

/** Draws its content in the colour of a branch, dimmed when another branch is selected. */
function BranchGraphStroke({ children, link }: BranchGraphStrokeProps) {
  const { branchColors, selectedBranch } = useBranchGraphContext(BRANCH_GRAPH_NAME);

  return (
    <g {...getColorProps(getBranchColor(link, branchColors))}>
      <g className={branchGraphStrokeVariants({ isDimmed: isOtherBranch(link.branch, selectedBranch) })}>{children}</g>
    </g>
  );
}

const GROUP_DOT_OFFSETS = [-5, 0, 5];

/** A capsule with three dots: several entries in the place of one. */
function BranchGraphGroupMarker({ x }: { x: number }) {
  return (
    <>
      <rect
        className="fill-background"
        height={GROUP_MARKER_HEIGHT}
        rx={GROUP_MARKER_WIDTH / 2}
        width={GROUP_MARKER_WIDTH}
        x={x - GROUP_MARKER_WIDTH / 2}
        y={NODE_OFFSET - GROUP_MARKER_HEIGHT / 2}
      />
      {GROUP_DOT_OFFSETS.map((offset) => (
        <circle className="fill-current stroke-none" cx={x} cy={NODE_OFFSET + offset} key={offset} r={1.5} />
      ))}
    </>
  );
}

function getLines({ incoming, lane: nodeLane, outgoing, passing }: BranchGraphRow) {
  return [
    ...passing.map((link) => ({
      key: `passing-${link.lane}`,
      link,
      shape: <line x1={getLaneX(link.lane)} x2={getLaneX(link.lane)} y1={0} y2="100%" />
    })),
    // The line of the node's own branch comes first in both lists. Drawn last, it stays on top of the others.
    ...[...incoming].reverse().map((link) => ({
      key: `incoming-${link.lane}`,
      link,
      shape: <path className="fill-none" d={getIncomingPath(link.lane, nodeLane)} />
    })),
    ...[...outgoing].reverse().map((link) => ({
      key: `outgoing-${link.lane}`,
      link,
      shape: (
        <>
          <path className="fill-none" d={getOutgoingPath(nodeLane, link.lane)} />
          <line x1={getLaneX(link.lane)} x2={getLaneX(link.lane)} y1={CURVE_HEIGHT} y2="100%" />
        </>
      )
    }))
  ];
}

type BranchGraphRailProps = {
  /**
   * What stands for the row on its line: a dot for an entry, a capsule for a group, nothing for a row without an entry.
   */
  marker?: "dot" | "group" | "none";
  row?: BranchGraphRow;
};

export function BranchGraphRail({ marker = "dot", row }: BranchGraphRailProps) {
  const { layout, selectedBranch } = useBranchGraphContext(BRANCH_GRAPH_NAME);
  const lines = row ? getLines(row) : [];

  return (
    <div
      aria-hidden="true"
      className="relative shrink-0"
      data-slot="branch-graph-rail"
      style={{ width: layout.laneCount * LANE_WIDTH }}
    >
      {row ? (
        // Without a `viewBox` one unit is one pixel, and `100%` is the height of the row, whatever its content is.
        <svg className="absolute inset-0 size-full rtl:-scale-x-100" focusable="false">
          {/* The lines of the selected branch go last, on top of the dimmed ones. */}
          {[
            ...lines.filter(({ link }) => isOtherBranch(link.branch, selectedBranch)),
            ...lines.filter(({ link }) => !isOtherBranch(link.branch, selectedBranch))
          ].map(({ key, link, shape }) => (
            <BranchGraphStroke key={key} link={link}>
              {shape}
            </BranchGraphStroke>
          ))}
          <BranchGraphStroke link={row}>
            {marker === "group" ? <BranchGraphGroupMarker x={getLaneX(row.lane)} /> : null}
            {marker === "dot" ? (
              <circle
                className={branchGraphDotVariants({ isMerge: row.isMerge })}
                cx={getLaneX(row.lane)}
                cy={NODE_OFFSET}
                r={NODE_RADIUS}
              />
            ) : null}
          </BranchGraphStroke>
        </svg>
      ) : null}
    </div>
  );
}
