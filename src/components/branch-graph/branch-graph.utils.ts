import { CURVE_HEIGHT, LANE_WIDTH, NODE_OFFSET } from "./branch-graph.constants";
import { BranchGraphTone } from "./branch-graph-rail.types";

/** One entry of a branching history: a commit, a document version, a database branch point. */
export type BranchGraphNode = {
  /** Unique identifier of the entry, such as a commit hash. */
  id: string;
  /**
   * Identifiers of the entries this one was made from. The first one continues the branch, every further one is
   * merged into it. Empty for the first entry of a history.
   */
  parents: ReadonlyArray<string>;
};

/** A line between a row's node and a lane at the top or the bottom edge of the row. */
type BranchGraphLink = { lane: number; tone: BranchGraphTone };

export type BranchGraphRow = {
  lane: number;
  tone: BranchGraphTone;
  isMerge: boolean;
  /** Lines that come from the row above and end in the node. */
  incoming: Array<BranchGraphLink>;
  /** Lines that cross the row without touching the node. */
  passing: Array<BranchGraphLink>;
  /** Lines that leave the node towards its parents. */
  outgoing: Array<BranchGraphLink>;
};

export type BranchGraphLayout = {
  rows: Map<string, BranchGraphRow>;
  laneCount: number;
  duplicateIds: Array<string>;
  /** Entries listed below one of their parents. */
  misplacedIds: Array<string>;
};

type OpenLane = {
  /** The entry the line runs to. */
  target: string;
  tone: BranchGraphTone;
  /** False for the lane kept for the trunk, until the first line reaches it. */
  isDrawn: boolean;
};

/**
 * Places every entry on a lane, in one pass from the newest entry to the oldest. A row depends only on the rows above
 * it, so adding older entries at the end leaves the existing rows as they are.
 */
export function getBranchGraphLayout(nodes: ReadonlyArray<BranchGraphNode>, trunkId?: string): BranchGraphLayout {
  const rows = new Map<string, BranchGraphRow>();
  const lanes: Array<OpenLane | undefined> = [];
  const duplicateIds: Array<string> = [];
  const misplacedIds: Array<string> = [];
  let openedLanes = 0;
  let laneCount = 0;

  function getNextTone(): BranchGraphTone {
    const index = openedLanes++;
    if (index === 0) return BranchGraphTone.PRIMARY;
    return index % 2 === 1 ? BranchGraphTone.FOREGROUND : BranchGraphTone.MUTED;
  }

  function getFreeLane() {
    const index = lanes.findIndex((lane) => lane === undefined);
    return index === -1 ? lanes.length : index;
  }

  if (trunkId !== undefined) {
    lanes[0] = { isDrawn: false, target: trunkId, tone: getNextTone() };
  }

  for (const { id, parents } of nodes) {
    if (rows.has(id)) {
      duplicateIds.push(id);
      continue;
    }

    const incoming: Array<BranchGraphLink> = [];
    const passing: Array<BranchGraphLink> = [];
    let ownLane: number | undefined;
    let ownTone: BranchGraphTone | undefined;

    lanes.forEach((openLane, lane) => {
      if (!openLane) return;
      const { isDrawn, target, tone } = openLane;

      if (target === id) {
        ownLane ??= lane;
        ownTone ??= tone;
        lanes[lane] = undefined;
        if (isDrawn) incoming.push({ lane, tone });
      } else if (isDrawn) {
        passing.push({ lane, tone });
      }
    });

    const lane = ownLane ?? getFreeLane();
    const tone = ownTone ?? getNextTone();
    const uniqueParents = [...new Set(parents)];
    const row: BranchGraphRow = { incoming, isMerge: uniqueParents.length > 1, lane, outgoing: [], passing, tone };
    rows.set(id, row);

    const [firstParent] = uniqueParents;
    // A line only runs down, so a parent that is already placed above gets none.
    const parentsBelow = uniqueParents.filter((parent) => !rows.has(parent));
    if (parentsBelow.length < uniqueParents.length) misplacedIds.push(id);

    for (const parent of parentsBelow) {
      if (parent === firstParent) {
        lanes[lane] = { isDrawn: true, target: parent, tone };
        row.outgoing.push({ lane, tone });
        continue;
      }

      const existingLane = lanes.findIndex((openLane) => openLane?.target === parent);
      const parentLane = existingLane === -1 ? getFreeLane() : existingLane;
      const parentTone = lanes[parentLane]?.tone ?? getNextTone();
      lanes[parentLane] = { isDrawn: true, target: parent, tone: parentTone };
      row.outgoing.push({ lane: parentLane, tone: parentTone });
    }

    laneCount = Math.max(laneCount, lanes.length, lane + 1);
  }

  return { duplicateIds, laneCount, misplacedIds, rows };
}

export function getLaneX(lane: number) {
  return lane * LANE_WIDTH + LANE_WIDTH / 2;
}

/** A curve from a lane at the top edge of the row to the node. */
export function getIncomingPath(fromLane: number, nodeLane: number) {
  const from = getLaneX(fromLane);
  const to = getLaneX(nodeLane);
  const middle = NODE_OFFSET / 2;
  return `M ${from} 0 C ${from} ${middle} ${to} ${middle} ${to} ${NODE_OFFSET}`;
}

/** A curve from the node to a lane at the bottom of the curve area. */
export function getOutgoingPath(nodeLane: number, toLane: number) {
  const from = getLaneX(nodeLane);
  const to = getLaneX(toLane);
  const middle = (NODE_OFFSET + CURVE_HEIGHT) / 2;
  return `M ${from} ${NODE_OFFSET} C ${from} ${middle} ${to} ${middle} ${to} ${CURVE_HEIGHT}`;
}
