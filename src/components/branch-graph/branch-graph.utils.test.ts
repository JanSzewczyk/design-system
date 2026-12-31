import { type BranchGraphNode, getBranchGraphLayout } from "./branch-graph.utils";
import { BranchGraphTone } from "./branch-graph-rail.types";

/** `"m: a b"` is the entry `m` with the parents `a` and `b`. */
function createNodes(...lines: Array<string>): Array<BranchGraphNode> {
  return lines.map((line) => {
    const [id, parents] = line.split(":");
    return { id, parents: parents.trim().split(" ").filter(Boolean) };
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
