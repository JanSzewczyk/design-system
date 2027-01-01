import { BranchGraphTone } from "./branch-graph-rail.types";
import { getBranchColor } from "./branch-graph-rail.utils";

describe("getBranchColor", () => {
  test("returns the colour of the branch", () => {
    const color = getBranchColor({ branch: "main", tone: BranchGraphTone.MUTED }, { main: "var(--brand)" });
    expect(color).toBe("var(--brand)");
  });

  test.each([undefined, "other"])("returns the tone of the line for the branch %s without a colour", (branch) => {
    expect(getBranchColor({ branch, tone: BranchGraphTone.MUTED }, { main: "success" })).toBe(BranchGraphTone.MUTED);
  });

  test.each(["constructor", "toString", "__proto__"])(
    "does not read the inherited property %s as a colour",
    (branch) => {
      expect(getBranchColor({ branch, tone: BranchGraphTone.MUTED }, {})).toBe(BranchGraphTone.MUTED);
    }
  );
});
