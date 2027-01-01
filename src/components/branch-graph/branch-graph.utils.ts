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
  /**
   * Name of the branch the entry is on. Set it at least on the newest entry of the branch: the entries below it, along
   * their first parents, get the same name until one of them has another.
   */
  branch?: string;
};

/** A line between a row's node and a lane at the top or the bottom edge of the row. */
export type BranchGraphLink = { lane: number; tone: BranchGraphTone; branch?: string };

export type BranchGraphRow = {
  /** Position of the row in the graph. */
  index: number;
  lane: number;
  tone: BranchGraphTone;
  branch?: string;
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
  /** Names of the branches, each with the tone of its lines. */
  branches: Map<string, BranchGraphTone>;
  laneCount: number;
  duplicateIds: Array<string>;
  /** Entries listed below one of their parents. */
  misplacedIds: Array<string>;
};

type OpenLane = {
  /** The entry the line runs to. */
  target: string;
  tone: BranchGraphTone;
  branch?: string;
  /** False for the lane kept for the trunk, until the first line reaches it. */
  isDrawn: boolean;
};

/**
 * Assigns entries to branches. An entry that several branches lead to goes to the trunk, then to the first of them in
 * `branchOrder`, then to the one with the newest entry. The trunk is kept in the result also when it has no name, so that no other branch takes its entries.
 */
function getEntryBranches(
  nodes: ReadonlyArray<BranchGraphNode>,
  trunkId: string | undefined,
  branchOrder: ReadonlyArray<string>
) {
  const entryBranches = new Map<string, string | undefined>();
  const nodesById = new Map(nodes.map((node) => [node.id, node]));

  function followBranch(headId: string) {
    const branch = nodesById.get(headId)?.branch;
    let id: string | undefined = headId;

    while (id !== undefined && !entryBranches.has(id)) {
      const node = nodesById.get(id);
      if (node?.branch !== undefined && node.branch !== branch) return;
      entryBranches.set(id, branch);
      id = node?.parents[0];
    }
  }

  if (trunkId !== undefined) followBranch(trunkId);
  for (const branch of branchOrder) {
    for (const node of nodes) {
      if (node.branch === branch) followBranch(node.id);
    }
  }
  for (const node of nodes) {
    if (node.branch !== undefined) followBranch(node.id);
  }

  return entryBranches;
}

/**
 * Places every entry on a lane, in one pass from the newest entry to the oldest. A row depends only on the rows above
 * it, so adding older entries at the end leaves the existing rows as they are.
 */
export function getBranchGraphLayout(
  nodes: ReadonlyArray<BranchGraphNode>,
  trunkId?: string,
  branchOrder: ReadonlyArray<string> = []
): BranchGraphLayout {
  const rows = new Map<string, BranchGraphRow>();
  const lanes: Array<OpenLane | undefined> = [];
  const duplicateIds: Array<string> = [];
  const misplacedIds: Array<string> = [];
  const entryBranches = getEntryBranches(nodes, trunkId, branchOrder);
  const branches = new Map<string, BranchGraphTone>();
  let openedLanes = 0;
  let laneCount = 0;

  function getNextTone(): BranchGraphTone {
    const index = openedLanes++;
    if (index === 0) return BranchGraphTone.PRIMARY;
    return index % 2 === 1 ? BranchGraphTone.FOREGROUND : BranchGraphTone.MUTED;
  }

  /** Every line of a named branch has the same tone. */
  function getBranchTone(branch: string | undefined): BranchGraphTone {
    if (branch === undefined) return getNextTone();
    const tone = branches.get(branch) ?? getNextTone();
    branches.set(branch, tone);
    return tone;
  }

  function getFreeLane() {
    const index = lanes.findIndex((lane) => lane === undefined);
    return index === -1 ? lanes.length : index;
  }

  if (trunkId !== undefined) {
    const branch = entryBranches.get(trunkId);
    lanes[0] = { branch, isDrawn: false, target: trunkId, tone: getBranchTone(branch) };
  }

  for (const { id, parents } of nodes) {
    if (rows.has(id)) {
      duplicateIds.push(id);
      continue;
    }

    const incoming: Array<BranchGraphLink> = [];
    const passing: Array<BranchGraphLink> = [];
    const branch = entryBranches.get(id);
    let reachedLane: number | undefined;
    let ownLane: number | undefined;
    let ownTone: BranchGraphTone | undefined;

    lanes.forEach((openLane, lane) => {
      if (!openLane) return;
      const { isDrawn, target, tone } = openLane;

      if (target === id) {
        reachedLane ??= lane;
        if (openLane.branch === branch) {
          ownLane ??= lane;
          ownTone ??= tone;
        }
        lanes[lane] = undefined;
        if (isDrawn) incoming.push({ branch: openLane.branch, lane, tone });
      } else if (isDrawn) {
        passing.push({ branch: openLane.branch, lane, tone });
      }
    });

    const lane = ownLane ?? reachedLane ?? getFreeLane();
    const tone = ownTone ?? getBranchTone(branch);
    const uniqueParents = [...new Set(parents)];
    const row: BranchGraphRow = {
      branch,
      incoming,
      index: rows.size,
      isMerge: uniqueParents.length > 1,
      lane,
      outgoing: [],
      passing,
      tone
    };
    rows.set(id, row);

    const [firstParent] = uniqueParents;
    // A line only runs down, so a parent that is already placed above gets none.
    const parentsBelow = uniqueParents.filter((parent) => !rows.has(parent));
    if (parentsBelow.length < uniqueParents.length) misplacedIds.push(id);

    for (const parent of parentsBelow) {
      if (parent === firstParent) {
        lanes[lane] = { branch, isDrawn: true, target: parent, tone };
        row.outgoing.push({ branch, lane, tone });
        continue;
      }

      const parentBranch = entryBranches.get(parent);
      const existingLane = lanes.findIndex((open) => open?.target === parent && open.branch === parentBranch);
      const parentLane = existingLane === -1 ? getFreeLane() : existingLane;
      const parentTone = lanes[parentLane]?.tone ?? getBranchTone(parentBranch);
      lanes[parentLane] = { branch: parentBranch, isDrawn: true, target: parent, tone: parentTone };
      row.outgoing.push({ branch: parentBranch, lane: parentLane, tone: parentTone });
    }

    laneCount = Math.max(laneCount, lanes.length, lane + 1);
  }

  return { branches, duplicateIds, laneCount, misplacedIds, rows };
}

/** The lines at the top edge of a row, whether they end in its node or not. */
export function getTopLinks(row: BranchGraphRow): Array<BranchGraphLink> {
  return [...row.incoming, ...row.passing];
}

/**
 * Replaces consecutive rows with one. Its edges are the top edge of the first row and the bottom edge of the last one,
 * so the rows around it stay as they are.
 */
export function getGroupRow(rows: ReadonlyArray<BranchGraphRow>): BranchGraphRow | undefined {
  const first = rows[0];
  const last = rows[rows.length - 1];
  if (!first || !last) return undefined;

  const top = getTopLinks(first);
  const bottom = [...last.outgoing, ...last.passing];

  function isIn(links: Array<BranchGraphLink>, { branch, lane, tone }: BranchGraphLink) {
    return links.some((link) => link.lane === lane && link.tone === tone && link.branch === branch);
  }

  /** Whether a line runs past the marker. Two lines can use one lane in turn, so every row has to continue it. */
  function isPassing(link: BranchGraphLink) {
    return (
      link.lane !== first.lane &&
      rows.every((row) => isIn(row.passing, link) || (row.lane === link.lane && isIn(row.outgoing, link)))
    );
  }

  return {
    ...first,
    incoming: top.filter((link) => !isPassing(link)),
    isMerge: false,
    outgoing: bottom.filter((link) => !isPassing(link)),
    passing: top.filter(isPassing)
  };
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

/** Whether a branch is selected and it is not this one. */
export function isOtherBranch(branch: string | undefined, selectedBranch: string | undefined) {
  return selectedBranch !== undefined && branch !== selectedBranch;
}
