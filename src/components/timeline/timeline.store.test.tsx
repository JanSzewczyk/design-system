import { renderToString } from "react-dom/server";

import { Timeline, TimelineItem } from "./index";
import { createStore, selectors } from "./timeline.store";

function createItems(...ids: Array<string>) {
  const parent = document.createElement("div");
  return ids.map((id) => ({ id, ref: { current: parent.appendChild(document.createElement("div")) } }));
}

describe("timeline store", () => {
  test("indexes items by document order, not by registration order", () => {
    const store = createStore();
    const [first, second] = createItems("first", "second");
    if (!first || !second) throw new Error("Missing items");

    store.registerItem(second.id, second.ref);
    store.registerItem(first.id, first.ref);

    expect(selectors.itemIndex(store.state, "first")).toBe(0);
    expect(selectors.itemIndex(store.state, "second")).toBe(1);
  });

  test("moves the last item when an item unregisters and notifies subscribers", () => {
    const store = createStore();
    for (const { id, ref } of createItems("first", "second")) store.registerItem(id, ref);
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);

    expect(selectors.nextItemStatus(store.state, "first", 1)).toBe("active");

    store.unregisterItem("second");

    expect(listener).toHaveBeenCalledOnce();
    expect(selectors.nextItemStatus(store.state, "first", 1)).toBeUndefined();

    unsubscribe();
    store.unregisterItem("first");
    expect(listener).toHaveBeenCalledOnce();
  });

  test("server-rendered items are pending until they register", () => {
    const html = renderToString(
      <Timeline activeIndex={1}>
        <TimelineItem>First</TimelineItem>
        <TimelineItem>Second</TimelineItem>
      </Timeline>
    );

    expect(html.match(/data-status="pending"/g)).toHaveLength(2);
    expect(html).not.toContain('data-status="completed"');
  });
});
