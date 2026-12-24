import { type TimelineItemElement } from "./timeline.types";
import { getItemStatus, getSortedEntries } from "./timeline.utils";

describe("getItemStatus", () => {
  test("is pending for every item when there is no active index", () => {
    expect(getItemStatus(0)).toBe("pending");
    expect(getItemStatus(3)).toBe("pending");
  });

  test("compares the item with the active index", () => {
    expect(getItemStatus(0, 1)).toBe("completed");
    expect(getItemStatus(1, 1)).toBe("active");
    expect(getItemStatus(2, 1)).toBe("pending");
  });
});

describe("getSortedEntries", () => {
  function createEntry(
    id: string,
    element: TimelineItemElement | null
  ): Parameters<typeof getSortedEntries>[0][number] {
    return [id, { current: element }];
  }

  test("orders entries by their position in the document", () => {
    const parent = document.createElement("div");
    const first = parent.appendChild(document.createElement("div"));
    const second = parent.appendChild(document.createElement("div"));
    const third = parent.appendChild(document.createElement("div"));

    const entries = [createEntry("third", third), createEntry("first", first), createEntry("second", second)];

    expect(getSortedEntries(entries).map(([id]) => id)).toEqual(["first", "second", "third"]);
  });

  test("keeps the order of entries that have no element yet", () => {
    const entries = [createEntry("b", null), createEntry("a", null)];

    expect(getSortedEntries(entries).map(([id]) => id)).toEqual(["b", "a"]);
  });
});
