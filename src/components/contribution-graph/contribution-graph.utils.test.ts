import { type ContributionGraphActivity } from "./contribution-graph.types";
import { fillHoles, getMonthLabels, groupByWeeks } from "./contribution-graph.utils";

function createActivity(date: string, count = 1): ContributionGraphActivity {
  return { count, date, level: count > 0 ? 1 : 0 };
}

describe("fillHoles", () => {
  test("returns nothing for no activities", () => {
    expect(fillHoles([])).toEqual([]);
  });

  test("adds days without activity between the first and the last date", () => {
    const first = createActivity("2026-01-30", 3);
    const last = createActivity("2026-02-02", 5);

    expect(fillHoles([first, last])).toEqual([
      first,
      { count: 0, date: "2026-01-31", level: 0 },
      { count: 0, date: "2026-02-01", level: 0 },
      last
    ]);
  });

  test("orders activities by date", () => {
    const first = createActivity("2026-01-01");
    const second = createActivity("2026-01-02");

    expect(fillHoles([second, first])).toEqual([first, second]);
  });

  test("keeps one entry per day across a clock change", () => {
    const dates = fillHoles([createActivity("2026-03-27"), createActivity("2026-03-31")]).map(({ date }) => date);

    expect(dates).toEqual(["2026-03-27", "2026-03-28", "2026-03-29", "2026-03-30", "2026-03-31"]);
  });
});

describe("groupByWeeks", () => {
  test("returns no weeks for no activities", () => {
    expect(groupByWeeks([])).toEqual([]);
  });

  test("pads the first week up to the first day", () => {
    // 2026-01-01 is a Thursday.
    const activity = createActivity("2026-01-01");

    expect(groupByWeeks([activity])).toEqual([[undefined, undefined, undefined, undefined, activity]]);
    expect(groupByWeeks([activity], 1)).toEqual([[undefined, undefined, undefined, activity]]);
    expect(groupByWeeks([activity], 4)).toEqual([[activity]]);
  });

  test("starts a new week on the chosen day", () => {
    const weeks = groupByWeeks([createActivity("2026-01-01"), createActivity("2026-01-05")], 1);

    expect(weeks).toHaveLength(2);
    expect(weeks[1]?.[0]?.date).toBe("2026-01-05");
  });
});

describe("getMonthLabels", () => {
  function getLabels(start: string, end: string) {
    return getMonthLabels(groupByWeeks([createActivity(start), createActivity(end)])).map(({ label }) => label);
  }

  test("labels every month of a year once", () => {
    expect(getLabels("2026-01-01", "2026-12-31")).toEqual([
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
    ]);
  });

  test("leaves out a first or last month with fewer than three weeks", () => {
    expect(getLabels("2026-01-25", "2026-04-08")).toEqual(["Feb", "Mar"]);
  });

  test("keeps the label of a single month with at least three weeks", () => {
    expect(getLabels("2026-01-01", "2026-01-31")).toEqual(["Jan"]);
    expect(getLabels("2026-01-01", "2026-01-08")).toEqual([]);
  });

  test("labels neighbouring months that share a name", () => {
    const weeks = groupByWeeks([createActivity("2026-06-01"), createActivity("2026-08-31")]);
    const names = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

    expect(getMonthLabels(weeks, names).map(({ label }) => label)).toEqual(["J", "J", "A"]);
  });

  test("uses the given month names and throws when one is missing", () => {
    const weeks = groupByWeeks([createActivity("2026-01-01"), createActivity("2026-02-28")]);

    expect(getMonthLabels(weeks, ["sty", "lut"]).map(({ label }) => label)).toEqual(["sty", "lut"]);
    expect(() => getMonthLabels(weeks, ["sty"])).toThrow("undefined month label for Feb");
  });
});
