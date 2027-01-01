import { eachDayOfInterval, formatISO } from "date-fns";
import { expect, screen } from "storybook/test";
import preview from "~/.storybook/preview";
import { cn } from "~/utils";

import { Badge } from "../badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../tooltip";
import {
  ContributionGraph,
  type ContributionGraphActivity,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphFooter,
  ContributionGraphLegend,
  ContributionGraphTotalCount
} from "./index";

const maxCount = 20;
const maxLevel = 4;

// Repeatable numbers between 0 and 1, so the stories look the same on every render.
function createRandom(seed: number) {
  let state = seed;

  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const random = createRandom(2026);

const data: Array<ContributionGraphActivity> = eachDayOfInterval({
  end: new Date(2026, 11, 31),
  start: new Date(2026, 0, 1)
}).map((date) => {
  const count = Math.max(0, Math.round(random() * maxCount - random() * (0.8 * maxCount)));

  return {
    count,
    date: formatISO(date, { representation: "date" }),
    level: Math.ceil((count / maxCount) * maxLevel)
  };
});

const total = data.reduce((sum, activity) => sum + activity.count, 0);

const meta = preview.meta({
  args: { children: null, data },
  argTypes: {
    blockMargin: { control: { max: 12, min: 0, type: "range" } },
    blockRadius: { control: { max: 10, min: 0, type: "range" } },
    blockSize: { control: { max: 32, min: 8, type: "range" } },
    children: { control: false },
    data: { control: false },
    fontSize: { control: { max: 24, min: 10, type: "range" } },
    weekStart: { control: "select", options: [0, 1, 2, 3, 4, 5, 6] }
  },
  component: ContributionGraph,
  subcomponents: {
    ContributionGraphBlock,
    ContributionGraphCalendar,
    ContributionGraphFooter,
    ContributionGraphLegend,
    ContributionGraphTotalCount
  },
  tags: ["new"],
  title: "Components/Contribution Graph"
});

export const Playground = meta.story({
  args: { blockMargin: 4, blockRadius: 2, blockSize: 12, fontSize: 14, maxLevel, weekStart: 0 },
  render(args) {
    return (
      <ContributionGraph {...args}>
        <ContributionGraphCalendar>
          {({ activity, dayIndex, weekIndex }) => (
            <ContributionGraphBlock activity={activity} dayIndex={dayIndex} weekIndex={weekIndex} />
          )}
        </ContributionGraphCalendar>
        <ContributionGraphFooter>
          <ContributionGraphTotalCount />
          <ContributionGraphLegend />
        </ContributionGraphFooter>
      </ContributionGraph>
    );
  }
});

Playground.test("Shows one named block for every day", async ({ canvas }) => {
  const blocks = canvas.getAllByRole("img", { name: /activities on 2026-/ });

  await expect(blocks.map((block) => block.getAttribute("aria-label"))).toEqual(
    data.map(({ count, date }) => `${count} activities on ${date}`)
  );
});

Playground.test("Gives every activity level its own color, the same as in the legend", async ({ canvasElement }) => {
  function getFills(slot: string) {
    return Array.from({ length: maxLevel + 1 }, (_, level) => {
      const element = canvasElement.querySelector(`${slot}[data-level="${level}"]`);
      return element ? getComputedStyle(element).fill : null;
    });
  }

  const blockFills = getFills("[data-slot='contribution-graph-block']");

  await expect(blockFills).not.toContain(null);
  await expect(new Set(blockFills).size).toBe(maxLevel + 1);
  await expect(getFills("[data-slot='contribution-graph-legend'] rect")).toEqual(blockFills);
});

Playground.test("Sums the activities of the year and labels the months", async ({ canvas }) => {
  await expect(canvas.getByText(`${total} activities in 2026`)).toBeVisible();
  await expect(canvas.getByText("Jan")).toBeVisible();
  await expect(canvas.getByText("Dec")).toBeVisible();
});

export const SuccessTheme = meta.story({
  render(args) {
    return (
      <ContributionGraph {...args}>
        <ContributionGraphCalendar>
          {({ activity, dayIndex, weekIndex }) => (
            <ContributionGraphBlock
              activity={activity}
              className={cn(
                'data-[level="1"]:fill-success/30',
                'data-[level="2"]:fill-success/50',
                'data-[level="3"]:fill-success/70',
                'data-[level="4"]:fill-success'
              )}
              dayIndex={dayIndex}
              weekIndex={weekIndex}
            />
          )}
        </ContributionGraphCalendar>
        <ContributionGraphFooter />
      </ContributionGraph>
    );
  }
});

export const WithoutMonthLabels = meta.story({
  render(args) {
    return (
      <ContributionGraph {...args}>
        <ContributionGraphCalendar hideMonthLabels>
          {({ activity, dayIndex, weekIndex }) => (
            <ContributionGraphBlock activity={activity} dayIndex={dayIndex} weekIndex={weekIndex} />
          )}
        </ContributionGraphCalendar>
      </ContributionGraph>
    );
  }
});

WithoutMonthLabels.test("Hides the month names", async ({ canvas }) => {
  await expect(canvas.queryByText("Jan")).not.toBeInTheDocument();
});

export const WithTooltips = meta.story({
  render(args) {
    return (
      <TooltipProvider>
        <ContributionGraph {...args}>
          <ContributionGraphCalendar>
            {({ activity, dayIndex, weekIndex }) => (
              <Tooltip>
                <TooltipTrigger asChild>
                  <g>
                    <ContributionGraphBlock
                      activity={activity}
                      className="cursor-pointer"
                      dayIndex={dayIndex}
                      weekIndex={weekIndex}
                    />
                  </g>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-semibold">{activity.date}</p>
                  <p>{activity.count} contributions</p>
                </TooltipContent>
              </Tooltip>
            )}
          </ContributionGraphCalendar>
          <ContributionGraphFooter />
        </ContributionGraph>
      </TooltipProvider>
    );
  }
});

WithTooltips.test("Hovering a block shows its date and count", async ({ canvas, userEvent }) => {
  const [firstDay] = data;

  await userEvent.hover(canvas.getByRole("img", { name: `${firstDay.count} activities on ${firstDay.date}` }));

  const tooltip = await screen.findByRole("tooltip");
  await expect(tooltip).toHaveTextContent(firstDay.date);
  await expect(tooltip).toHaveTextContent(`${firstDay.count} contributions`);
});

export const LargeBlocks = meta.story({
  args: { blockMargin: 2, blockSize: 20, fontSize: 16 },
  render(args) {
    return (
      <ContributionGraph {...args}>
        <ContributionGraphCalendar>
          {({ activity, dayIndex, weekIndex }) => (
            <ContributionGraphBlock activity={activity} dayIndex={dayIndex} weekIndex={weekIndex} />
          )}
        </ContributionGraphCalendar>
        <ContributionGraphFooter>
          <ContributionGraphTotalCount />
          <ContributionGraphLegend />
        </ContributionGraphFooter>
      </ContributionGraph>
    );
  }
});

export const HighlightedBlocks = meta.story({
  render(args) {
    return (
      <ContributionGraph {...args}>
        <ContributionGraphCalendar>
          {({ activity, dayIndex, weekIndex }) => (
            <ContributionGraphBlock
              activity={activity}
              className={cn(
                activity.level > 3 ? "stroke-success animate-pulse stroke-2" : null,
                activity.level > 2 ? "brightness-120" : null,
                activity.level === 0 ? "opacity-50" : null
              )}
              dayIndex={dayIndex}
              weekIndex={weekIndex}
            />
          )}
        </ContributionGraphCalendar>
        <ContributionGraphFooter>
          <ContributionGraphTotalCount />
          <ContributionGraphLegend />
        </ContributionGraphFooter>
      </ContributionGraph>
    );
  }
});

export const CustomFooter = meta.story({
  render(args) {
    return (
      <ContributionGraph {...args}>
        <ContributionGraphCalendar>
          {({ activity, dayIndex, weekIndex }) => (
            <ContributionGraphBlock activity={activity} dayIndex={dayIndex} weekIndex={weekIndex} />
          )}
        </ContributionGraphCalendar>
        <ContributionGraphFooter>
          <ContributionGraphTotalCount>
            {({ totalCount, year }) => (
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground text-sm">Year {year}:</span>
                <Badge variant="secondary">{totalCount.toLocaleString("en-US")} contributions</Badge>
              </div>
            )}
          </ContributionGraphTotalCount>
          <ContributionGraphLegend>
            {({ level }) => (
              <div className="group relative flex h-3 w-3 items-center justify-center" data-level={level}>
                <div
                  className={cn(
                    "border-border h-full w-full rounded border",
                    level === 0 ? "bg-muted" : null,
                    level === 1 ? "bg-primary-text/30" : null,
                    level === 2 ? "bg-primary-text/50" : null,
                    level === 3 ? "bg-primary-text/70" : null,
                    level === 4 ? "bg-primary-text" : null
                  )}
                />
                <span className="bg-popover text-popover-foreground absolute -top-8 hidden rounded px-2 py-1 text-xs shadow-md group-hover:block">
                  Level {level}
                </span>
              </div>
            )}
          </ContributionGraphLegend>
        </ContributionGraphFooter>
      </ContributionGraph>
    );
  }
});

CustomFooter.test("Passes the total and the year to the custom footer", async ({ canvas }) => {
  await expect(canvas.getByText("Year 2026:")).toBeVisible();
  await expect(canvas.getByText(`${total.toLocaleString("en-US")} contributions`)).toBeVisible();
});

export const TranslatedLabels = meta.story({
  args: {
    data: data.slice(0, 181),
    labels: {
      legend: { less: "Mniej", more: "Więcej" },
      months: ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"],
      totalCount: "Aktywności w {{year}}: {{count}}"
    },
    weekStart: 1
  },
  render(args) {
    return (
      <ContributionGraph {...args}>
        <ContributionGraphCalendar>
          {({ activity, dayIndex, weekIndex }) => (
            <ContributionGraphBlock
              activity={activity}
              aria-label={`${activity.date}, liczba aktywności: ${activity.count}`}
              dayIndex={dayIndex}
              weekIndex={weekIndex}
            />
          )}
        </ContributionGraphCalendar>
        <ContributionGraphFooter>
          <ContributionGraphTotalCount />
          <ContributionGraphLegend />
        </ContributionGraphFooter>
      </ContributionGraph>
    );
  }
});

TranslatedLabels.test("Replaces every visible text and the block names", async ({ args, canvas }) => {
  const sum = args.data.reduce((result, activity) => result + activity.count, 0);

  await expect(canvas.getByText("sty")).toBeVisible();
  await expect(canvas.getByText(`Aktywności w 2026: ${sum}`)).toBeVisible();
  await expect(canvas.getByText("Mniej")).toBeVisible();
  await expect(canvas.getByText("Więcej")).toBeVisible();
  await expect(canvas.getAllByRole("img", { name: /liczba aktywności/ })).toHaveLength(args.data.length);
});
