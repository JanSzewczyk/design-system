import { render, screen } from "@testing-library/react";

import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  type ContributionGraphProps,
  ContributionGraphTotalCount
} from "./index";

function renderGraph(props: Omit<ContributionGraphProps, "children">) {
  return render(
    <ContributionGraph {...props}>
      <ContributionGraphCalendar>{(block) => <ContributionGraphBlock {...block} />}</ContributionGraphCalendar>
      <ContributionGraphTotalCount />
    </ContributionGraph>
  );
}

describe("ContributionGraph", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("renders nothing without data", () => {
    const { container } = renderGraph({ data: [] });

    expect(container.innerHTML).toBe("");
  });

  test("shows the given total instead of the sum", () => {
    renderGraph({ data: [{ count: 2, date: "2026-01-01", level: 1 }], totalCount: 99 });

    expect(screen.getByText(/activities in/).textContent).toBe("99 activities in 2026");
  });

  test("throws for a level above maxLevel", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);

    expect(() => renderGraph({ data: [{ count: 9, date: "2026-01-01", level: 3 }], maxLevel: 2 })).toThrow(
      "Provided activity level 3 for 2026-01-01 is out of range. It must be between 0 and 2."
    );
  });

  test("names the part used outside the graph", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);

    expect(() => render(<ContributionGraphTotalCount />)).toThrow(
      "`ContributionGraphTotalCount` must be used within `ContributionGraph`"
    );
  });
});
