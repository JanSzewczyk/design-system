import {
  type BranchGraphNode,
  type BranchGraphRow,
  getBranchGraphLayout,
  getGroupRow,
  getTopLinks
} from "./branch-graph.utils";
import { BranchGraphTone } from "./branch-graph-rail.types";

/** `"m: a b"` is the entry `m` with the parents `a` and `b`, `"m@main: a"` is on the branch `main`. */
function createNodes(...lines: Array<string>): Array<BranchGraphNode> {
  return lines.map((line) => {
    const [name, parents] = line.split(":");
    const [id, branch] = name.split("@");
    return { branch, id, parents: parents.trim().split(" ").filter(Boolean) };
  });
}

function getLanes(nodes: Array<BranchGraphNode>, trunkId?: string) {
  const { rows } = getBranchGraphLayout(nodes, trunkId);
  return Object.fromEntries([...rows].map(([id, row]) => [id, row.lane]));
}

describe("getBranchGraphLayout", () => {
  test("returns no rows and no lanes for an empty list", () => {
    const layout = getBranchGraphLayout([]);

    expect(layout.rows.size).toBe(0);
    expect(layout.laneCount).toBe(0);
  });

  test("keeps a linear history on one lane", () => {
    const { laneCount, rows } = getBranchGraphLayout(createNodes("c: b", "b: a", "a:"));

    expect(laneCount).toBe(1);
    expect(rows.get("c")).toMatchObject({ incoming: [], outgoing: [{ lane: 0, tone: BranchGraphTone.PRIMARY }] });
    expect(rows.get("b")).toMatchObject({ incoming: [{ lane: 0 }], outgoing: [{ lane: 0 }] });
    expect(rows.get("a")).toMatchObject({ incoming: [{ lane: 0 }], outgoing: [] });
  });

  test("opens a lane for a merged branch and closes it at the common parent", () => {
    const { laneCount, rows } = getBranchGraphLayout(createNodes("m: b f", "f: a", "b: a", "a:"));

    expect(laneCount).toBe(2);
    expect(rows.get("m")).toMatchObject({
      isMerge: true,
      lane: 0,
      outgoing: [
        { lane: 0, tone: BranchGraphTone.PRIMARY },
        { lane: 1, tone: BranchGraphTone.FOREGROUND }
      ]
    });
    expect(rows.get("f")).toMatchObject({
      isMerge: false,
      lane: 1,
      passing: [{ lane: 0, tone: BranchGraphTone.PRIMARY }]
    });
    expect(rows.get("b")).toMatchObject({ lane: 0, passing: [{ lane: 1, tone: BranchGraphTone.FOREGROUND }] });
    expect(rows.get("a")).toMatchObject({ incoming: [{ lane: 0 }, { lane: 1 }], lane: 0, passing: [] });
  });

  test("gives every parent of an octopus merge its own lane", () => {
    const { laneCount, rows } = getBranchGraphLayout(createNodes("m: a b c", "a: r", "b: r", "c: r", "r:"));

    expect(laneCount).toBe(3);
    expect(rows.get("m")?.outgoing.map(({ lane }) => lane)).toEqual([0, 1, 2]);
    expect(rows.get("r")?.incoming.map(({ lane }) => lane)).toEqual([0, 1, 2]);
  });

  test("joins the lane that already runs to a merged parent", () => {
    const { laneCount, rows } = getBranchGraphLayout(createNodes("f: a", "m: b a", "b: a", "a:"));

    expect(laneCount).toBe(2);
    expect(rows.get("m")).toMatchObject({ lane: 1, passing: [{ lane: 0 }] });
    expect(rows.get("m")?.outgoing).toEqual([
      { lane: 1, tone: BranchGraphTone.FOREGROUND },
      { lane: 0, tone: BranchGraphTone.PRIMARY }
    ]);
  });

  test("starts a lane for every branch head", () => {
    expect(getLanes(createNodes("x: a", "y: a", "z: a", "a:"))).toEqual({ a: 0, x: 0, y: 1, z: 2 });
  });

  test("places unrelated histories without lines between them", () => {
    const { rows } = getBranchGraphLayout(createNodes("b: a", "a:", "d: c", "c:"));

    expect(rows.get("a")?.outgoing).toEqual([]);
    expect(rows.get("d")).toMatchObject({ incoming: [], lane: 0, passing: [] });
  });

  test("reuses the lane of a finished branch with a new tone", () => {
    const { laneCount, rows } = getBranchGraphLayout(createNodes("m2: m1 g", "g: m1", "m1: b f", "f: b", "b: a", "a:"));

    expect(laneCount).toBe(2);
    expect(rows.get("g")).toMatchObject({ lane: 1, tone: BranchGraphTone.FOREGROUND });
    expect(rows.get("f")).toMatchObject({ lane: 1, tone: BranchGraphTone.MUTED });
  });

  test("runs a line to the end when a parent is not in the list", () => {
    const { misplacedIds, rows } = getBranchGraphLayout(createNodes("c: b", "b: missing"));

    expect(rows.get("b")?.outgoing).toEqual([{ lane: 0, tone: BranchGraphTone.PRIMARY }]);
    expect(misplacedIds).toEqual([]);
  });

  test("keeps the trunk on the first lane when another branch is newer", () => {
    const nodes = createNodes("f: b", "c: b", "b: a", "a:");

    expect(getLanes(nodes)).toEqual({ a: 0, b: 0, c: 1, f: 0 });
    expect(getLanes(nodes, "c")).toEqual({ a: 0, b: 0, c: 0, f: 1 });
  });

  test("draws no line on the trunk lane above the trunk", () => {
    const { rows } = getBranchGraphLayout(createNodes("f: b", "c: b", "b:"), "c");

    expect(rows.get("f")).toMatchObject({ passing: [], tone: BranchGraphTone.FOREGROUND });
    expect(rows.get("c")).toMatchObject({ incoming: [], tone: BranchGraphTone.PRIMARY });
  });

  test("leaves existing rows as they are when older entries are added", () => {
    const nodes = createNodes("m: b f", "f: e", "b: a", "e: a", "a: z y", "y: x", "z: x", "x:");
    const page = getBranchGraphLayout(nodes.slice(0, 4)).rows;
    const all = getBranchGraphLayout(nodes).rows;

    for (const [id, row] of page) {
      expect(all.get(id)).toEqual(row);
    }
  });

  test("reports a repeated id and keeps its first row", () => {
    const { duplicateIds, rows } = getBranchGraphLayout(createNodes("b: a", "a:", "b: c"));

    expect(duplicateIds).toEqual(["b"]);
    expect([...rows.keys()]).toEqual(["b", "a"]);
  });

  test("reports an entry listed below its parent and draws no line to it", () => {
    const { misplacedIds, rows } = getBranchGraphLayout(createNodes("a:", "b: a"));

    expect(misplacedIds).toEqual(["b"]);
    expect(rows.get("b")?.outgoing).toEqual([]);
  });

  test("ignores a parent that is listed twice", () => {
    const { rows } = getBranchGraphLayout(createNodes("b: a a", "a:"));

    expect(rows.get("b")).toMatchObject({ isMerge: false, outgoing: [{ lane: 0 }] });
  });
});

function getBranches(nodes: Array<BranchGraphNode>, trunkId?: string, branchOrder?: Array<string>) {
  const { rows } = getBranchGraphLayout(nodes, trunkId, branchOrder);
  return Object.fromEntries([...rows].map(([id, row]) => [id, row.branch]));
}

describe("branches in getBranchGraphLayout", () => {
  test("gives the entries below a branch head its name until another branch starts", () => {
    expect(getBranches(createNodes("f@feature: e", "e: b", "b@main: a", "a:"))).toEqual({
      a: "main",
      b: "main",
      e: "feature",
      f: "feature"
    });
  });

  test("changes the colour of a line where another branch takes it over", () => {
    const { rows } = getBranchGraphLayout(createNodes("f@feature: b", "b@main: a", "a:"));

    expect(rows.get("f")).toMatchObject({ lane: 0, tone: BranchGraphTone.PRIMARY });
    expect(rows.get("b")).toMatchObject({
      incoming: [{ branch: "feature", lane: 0, tone: BranchGraphTone.PRIMARY }],
      lane: 0,
      outgoing: [{ branch: "main", lane: 0, tone: BranchGraphTone.FOREGROUND }]
    });
  });

  test("gives a shared entry to the trunk, then by branchOrder, then to the newest branch", () => {
    const nodes = createNodes("f@feature: b", "d@develop: b", "m@main: b", "b: a", "a:");

    expect(getBranches(nodes).b).toBe("feature");
    expect(getBranches(nodes, undefined, ["develop"]).b).toBe("develop");
    expect(getBranches(nodes, "m", ["develop"]).b).toBe("main");
  });

  test("keeps the entries of a trunk without a name away from the named branches", () => {
    expect(getBranches(createNodes("f@feature: b", "c: b", "b:"), "c")).toEqual({
      b: undefined,
      c: undefined,
      f: "feature"
    });
  });

  test("places a shared entry on the line of its own branch", () => {
    const nodes = createNodes("f@feature: b", "d@develop: b", "b: a", "a:");
    const { rows } = getBranchGraphLayout(nodes, undefined, ["develop"]);

    expect(rows.get("b")).toMatchObject({ incoming: [{ branch: "feature" }, { branch: "develop" }], lane: 1 });
  });

  test("names a merge line after the merged branch and keeps one tone per branch", () => {
    const { branches, rows } = getBranchGraphLayout(
      createNodes("n@main: m f2", "f2@feature: f1", "m: b f1", "f1: b", "b:")
    );

    expect(rows.get("n")?.outgoing).toMatchObject([{ branch: "main" }, { branch: "feature" }]);
    expect(rows.get("m")?.outgoing).toMatchObject([{ branch: "main" }, { branch: "feature" }]);
    expect(new Set([...rows.values()].map(({ tone }) => tone)).size).toBe(branches.size);
  });

  test("leaves existing rows as they are when older entries of named branches are added", () => {
    const nodes = createNodes("m@main: b f", "f@feature: e", "b: a", "e: a", "a: z y", "y@old: x", "z: x", "x:");
    const page = getBranchGraphLayout(nodes.slice(0, 4)).rows;
    const all = getBranchGraphLayout(nodes).rows;

    for (const [id, row] of page) {
      expect(all.get(id)).toEqual(row);
    }
  });

  test("moves a merge line to the branch of the merged entry once that entry is added", () => {
    const nodes = createNodes("f@feature: p", "m@main: b p", "b: p", "p@develop:");
    const page = getBranchGraphLayout(nodes.slice(0, 2)).rows;
    const all = getBranchGraphLayout(nodes).rows;

    expect(page.get("m")?.outgoing[1]).toMatchObject({ branch: "feature", lane: 0 });
    expect(all.get("m")?.outgoing[1]).toMatchObject({ branch: "develop", lane: 2 });
  });
});

describe("getGroupRow", () => {
  function getRows(nodes: Array<BranchGraphNode>, ...ids: Array<string>) {
    const { rows } = getBranchGraphLayout(nodes);
    return ids.map((id) => rows.get(id)).filter((row) => row !== undefined);
  }

  function getLinkLanes(links: BranchGraphRow["incoming"]) {
    return links.map(({ lane }) => lane).sort();
  }

  test("returns nothing for a group without entries", () => {
    expect(getGroupRow([])).toBeUndefined();
  });

  test("replaces a run on a side branch and keeps the line next to it", () => {
    const nodes = createNodes("m: b f1", "f1: f2", "f2: f3", "f3: a", "b: a", "a:");

    expect(getGroupRow(getRows(nodes, "f1", "f2", "f3"))).toMatchObject({
      incoming: [{ lane: 1 }],
      lane: 1,
      outgoing: [{ lane: 1 }],
      passing: [{ lane: 0 }]
    });
  });

  test("starts no line above the newest entry and runs none below the oldest one", () => {
    const row = getGroupRow(getRows(createNodes("c: b", "b: a", "a:"), "c", "b", "a"));

    expect(row).toMatchObject({ incoming: [], outgoing: [], passing: [] });
  });

  test("ends a branch that starts inside the group in its marker", () => {
    const nodes = createNodes("m: c f", "f: b", "c: b", "b: a", "a: r", "r:");

    expect(getGroupRow(getRows(nodes, "c", "b", "a"))).toMatchObject({
      incoming: [{ lane: 0 }, { lane: 1 }],
      outgoing: [{ lane: 0 }],
      passing: []
    });
  });

  test("hides a branch that was merged inside the group", () => {
    const nodes = createNodes("n: m", "m: b f", "f: a", "b: a", "a: r", "r:");

    expect(getGroupRow(getRows(nodes, "m", "f", "b", "a"))).toMatchObject({
      incoming: [{ lane: 0 }],
      isMerge: false,
      outgoing: [{ lane: 0 }],
      passing: []
    });
  });

  test("does not join two lines that use the same lane one after the other", () => {
    const nodes = createNodes("n: m f1", "m: b", "f1: b", "b: c f2", "f2: c", "c: d f3", "f3: d", "d:");

    expect(getGroupRow(getRows(nodes, "m", "f1", "b", "f2", "c"))).toMatchObject({
      incoming: [{ lane: 0 }, { lane: 1 }],
      outgoing: [{ lane: 0 }, { lane: 1 }],
      passing: []
    });
  });

  test("keeps a line beside the marker when its own entries are in the group", () => {
    const nodes = createNodes("m: b f", "f: f2", "b: a", "f2: a", "a:");

    expect(getGroupRow(getRows(nodes, "f", "b"))).toMatchObject({
      incoming: [{ lane: 1 }],
      outgoing: [{ lane: 1 }],
      passing: [{ lane: 0 }]
    });
  });

  test("connects to the rows above and below any group of consecutive entries", () => {
    const nodes = createNodes("n: m x", "m: b f", "x: a", "f: e", "b: a", "e: a", "a: z y", "y: w", "z: w", "w:");
    const rows = [...getBranchGraphLayout(nodes).rows.values()];

    for (let start = 0; start < rows.length; start++) {
      for (let end = start + 1; end <= rows.length; end++) {
        const row = getGroupRow(rows.slice(start, end));
        if (!row) throw new Error("The group has entries, so it has a row.");

        const bottom = [...row.outgoing, ...row.passing];
        const nextRow = rows[end];
        expect(getLinkLanes(getTopLinks(row))).toEqual(getLinkLanes(getTopLinks(rows[start])));
        expect(getLinkLanes(bottom)).toEqual(nextRow ? getLinkLanes(getTopLinks(nextRow)) : []);
      }
    }
  });
});
