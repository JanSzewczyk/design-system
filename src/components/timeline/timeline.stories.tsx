import { Code, Layers, Rocket } from "lucide-react";
import { expect } from "storybook/test";

import preview from "~/.storybook/preview";

import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineHeader,
  TimelineItem,
  TimelineTime,
  TimelineTitle
} from "./index";

const meta = preview.meta({
  argTypes: {
    activeIndex: { control: { min: 0, type: "number" } },
    dir: { control: "inline-radio", options: ["ltr", "rtl"] },
    orientation: { control: "inline-radio", options: ["vertical", "horizontal"] },
    variant: { control: "inline-radio", options: ["default", "alternate"] }
  },
  component: Timeline,
  subcomponents: {
    TimelineConnector,
    TimelineContent,
    TimelineDescription,
    TimelineDot,
    TimelineHeader,
    TimelineItem,
    TimelineTime,
    TimelineTitle
  },
  tags: ["new", "!autodocs"],
  title: "Components/Timeline"
});

function getParts(canvasElement: HTMLElement, slot: string) {
  return Array.from(canvasElement.querySelectorAll<HTMLElement>(`[data-slot='${slot}']`));
}

const timelineItems = [
  {
    date: "January 15, 2025",
    dateTime: "2025-01-15",
    description: "Initial meeting to define scope.",
    id: "project-kickoff",
    title: "Project Kickoff"
  },
  {
    date: "February 1, 2025",
    dateTime: "2025-02-01",
    description: "Created wireframes and mockups.",
    id: "design-phase",
    title: "Design Phase"
  },
  {
    date: "March 1, 2025",
    dateTime: "2025-03-01",
    description: "Building core features.",
    id: "development",
    title: "Development"
  }
];

export const Playground = meta.story({
  args: { activeIndex: 1, orientation: "vertical", variant: "default" },
  render(args) {
    return (
      <Timeline {...args}>
        {timelineItems.map((item) => (
          <TimelineItem key={item.id}>
            <TimelineDot />
            <TimelineConnector />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTime dateTime={item.dateTime}>{item.date}</TimelineTime>
                <TimelineTitle>{item.title}</TimelineTitle>
              </TimelineHeader>
              <TimelineDescription>{item.description}</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    );
  }
});

Playground.test("Items before the active one are completed, items after it are pending", async ({ canvas }) => {
  const [first, second, third] = canvas.getAllByRole("listitem");

  await expect(first).toHaveAttribute("data-status", "completed");
  await expect(second).toHaveAttribute("data-status", "active");
  await expect(third).toHaveAttribute("data-status", "pending");
});

Playground.test("Only the active item is marked as the current step", async ({ canvas }) => {
  const [first, second, third] = canvas.getAllByRole("listitem");

  await expect(second).toHaveAttribute("aria-current", "step");
  await expect(first).not.toHaveAttribute("aria-current");
  await expect(third).not.toHaveAttribute("aria-current");
});

Playground.test(
  "Every item but the last has a connector hidden from screen readers",
  async ({ canvas, canvasElement }) => {
    const items = canvas.getAllByRole("listitem");
    const connectors = getParts(canvasElement, "timeline-connector");

    await expect(connectors).toHaveLength(items.length - 1);
    await expect(items[items.length - 1]).not.toContainElement(connectors[connectors.length - 1] ?? null);
    for (const connector of connectors) {
      await expect(connector).toHaveAttribute("aria-hidden", "true");
    }
  }
);

Playground.test("The connector is completed up to the active item", async ({ canvasElement }) => {
  const [toActive, toPending] = getParts(canvasElement, "timeline-connector");

  await expect(toActive).toHaveAttribute("data-completed");
  await expect(toPending).not.toHaveAttribute("data-completed");
});

const quarters = [
  { date: "Jan - Mar", dateTime: "2025-01", description: "Research and planning", id: "q1", title: "Q1" },
  { date: "Apr - Jun", dateTime: "2025-04", description: "Development sprint", id: "q2", title: "Q2" },
  { date: "Jul - Sep", dateTime: "2025-07", description: "Beta launch", id: "q3", title: "Q3" }
];

export const Horizontal = meta.story({
  args: { activeIndex: 1, orientation: "horizontal" },
  render(args) {
    return (
      <Timeline {...args}>
        {quarters.map((item) => (
          <TimelineItem key={item.id}>
            <TimelineDot />
            <TimelineConnector />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTime dateTime={item.dateTime}>{item.date}</TimelineTime>
                <TimelineTitle>{item.title}</TimelineTitle>
              </TimelineHeader>
              <TimelineDescription>{item.description}</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    );
  }
});

Horizontal.test("Items are laid out in a row", async ({ canvas }) => {
  const [first, second] = canvas.getAllByRole("listitem").map((item) => item.getBoundingClientRect());

  await expect(second?.top).toBe(first?.top);
  await expect(second?.left).toBeGreaterThan(first?.right ?? 0);
});

const eventDates = [
  {
    date: "January 1, 2025",
    dateTime: "2025-01-01",
    description: "Online registration portal opens.",
    id: "registration-opened",
    title: "Registration Opened"
  },
  {
    date: "February 15, 2025",
    dateTime: "2025-02-15",
    description: "Last day for early bird pricing.",
    id: "early-bird-deadline",
    title: "Early Bird Deadline"
  },
  {
    date: "March 1, 2025",
    dateTime: "2025-03-01",
    description: "Main event begins at 9:00 AM.",
    id: "event-day",
    title: "Event Day"
  }
];

export const RightToLeft = meta.story({
  args: { activeIndex: 1, dir: "rtl" },
  render(args) {
    return (
      <Timeline {...args}>
        {eventDates.map((item) => (
          <TimelineItem key={item.id}>
            <TimelineDot />
            <TimelineConnector />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTime dateTime={item.dateTime}>{item.date}</TimelineTime>
                <TimelineTitle>{item.title}</TimelineTitle>
              </TimelineHeader>
              <TimelineDescription>{item.description}</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    );
  }
});

RightToLeft.test("The dots sit to the right of the content", async ({ canvas, canvasElement }) => {
  const [dot] = getParts(canvasElement, "timeline-dot");
  const title = canvas.getByText("Registration Opened");

  await expect(dot?.getBoundingClientRect().left).toBeGreaterThanOrEqual(title.getBoundingClientRect().right);
});

export const Alternate = meta.story({
  args: { activeIndex: 1, variant: "alternate" },
  render(args) {
    return (
      <Timeline {...args}>
        {timelineItems.map((item) => (
          <TimelineItem key={item.id}>
            <TimelineDot />
            <TimelineConnector />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTime dateTime={item.dateTime}>{item.date}</TimelineTime>
                <TimelineTitle>{item.title}</TimelineTitle>
              </TimelineHeader>
              <TimelineDescription>{item.description}</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    );
  }
});

Alternate.test("Every second item is on the other side of the line", async ({ canvas }) => {
  const [first, second, third] = canvas.getAllByRole("listitem");

  await expect(first).not.toHaveAttribute("data-alternate-right");
  await expect(second).toHaveAttribute("data-alternate-right");
  await expect(third).not.toHaveAttribute("data-alternate-right");
  await expect(second?.getBoundingClientRect().left).toBeGreaterThanOrEqual(first?.getBoundingClientRect().right ?? 0);
});

const milestones = [
  {
    date: "June 2023",
    dateTime: "2023-06",
    description: "Started with a team of five.",
    id: "company-founded",
    title: "Company Founded"
  },
  {
    date: "March 2024",
    dateTime: "2024-03",
    description: "Raised $10M seed funding.",
    id: "series-a-funding",
    title: "Series A Funding"
  },
  {
    date: "January 2025",
    dateTime: "2025-01",
    description: "Released MVP to beta testers.",
    id: "product-launch",
    title: "Product Launch"
  }
];

export const HorizontalAlternate = meta.story({
  args: { activeIndex: 1, orientation: "horizontal", variant: "alternate" },
  render(args) {
    return (
      <Timeline {...args}>
        {milestones.map((item) => (
          <TimelineItem key={item.id}>
            <TimelineDot />
            <TimelineConnector />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTime dateTime={item.dateTime}>{item.date}</TimelineTime>
                <TimelineTitle>{item.title}</TimelineTitle>
              </TimelineHeader>
              <TimelineDescription>{item.description}</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    );
  }
});

HorizontalAlternate.test("Content alternates below and above the line", async ({ canvasElement }) => {
  const [firstDot, secondDot] = getParts(canvasElement, "timeline-dot").map((dot) => dot.getBoundingClientRect());
  const [below, above] = getParts(canvasElement, "timeline-content").map((content) => content.getBoundingClientRect());

  await expect(below?.top).toBeGreaterThan(firstDot?.bottom ?? 0);
  await expect(above?.bottom).toBeLessThan(secondDot?.top ?? 0);
});

const timelineItemsWithIcons = [
  {
    date: "January 15, 2025",
    dateTime: "2025-01-15",
    description: "Initial meeting to define scope.",
    icon: Rocket,
    id: "project-kickoff",
    title: "Project Kickoff"
  },
  {
    date: "February 1, 2025",
    dateTime: "2025-02-01",
    description: "Created wireframes and mockups.",
    icon: Layers,
    id: "design-phase",
    title: "Design Phase"
  },
  {
    date: "March 1, 2025",
    dateTime: "2025-03-01",
    description: "Building core features.",
    icon: Code,
    id: "development",
    title: "Development"
  }
];

export const WithCustomDots = meta.story({
  args: { activeIndex: 1, className: "[--timeline-dot-size:2rem]" },
  render(args) {
    return (
      <Timeline {...args}>
        {timelineItemsWithIcons.map((item) => (
          <TimelineItem key={item.id}>
            <TimelineDot>
              <item.icon className="size-3.5" />
            </TimelineDot>
            <TimelineConnector />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTime dateTime={item.dateTime}>{item.date}</TimelineTime>
                <TimelineTitle>{item.title}</TimelineTitle>
              </TimelineHeader>
              <TimelineDescription>{item.description}</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    );
  }
});

const releases = [
  {
    date: "March 10, 2025",
    dateTime: "2025-03-10",
    description: "New editor and faster search.",
    id: "v3",
    title: "Version 3.0"
  },
  {
    date: "November 4, 2024",
    dateTime: "2024-11-04",
    description: "Shared workspaces for teams.",
    id: "v2",
    title: "Version 2.0"
  },
  { date: "May 20, 2024", dateTime: "2024-05-20", description: "First public release.", id: "v1", title: "Version 1.0" }
];

export const WithoutActiveIndex = meta.story({
  render(args) {
    return (
      <Timeline {...args}>
        {releases.map((item) => (
          <TimelineItem key={item.id}>
            <TimelineDot />
            <TimelineConnector />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTime dateTime={item.dateTime}>{item.date}</TimelineTime>
                <TimelineTitle>{item.title}</TimelineTitle>
              </TimelineHeader>
              <TimelineDescription>{item.description}</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    );
  }
});

WithoutActiveIndex.test("No item is current and every item is pending", async ({ canvas }) => {
  for (const item of canvas.getAllByRole("listitem")) {
    await expect(item).toHaveAttribute("data-status", "pending");
    await expect(item).not.toHaveAttribute("aria-current");
  }
});

export const ForceMountedConnector = meta.story({
  args: { activeIndex: 1 },
  render(args) {
    return (
      <Timeline {...args}>
        {timelineItems.map((item) => (
          <TimelineItem key={item.id}>
            <TimelineDot />
            <TimelineConnector forceMount />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTime dateTime={item.dateTime}>{item.date}</TimelineTime>
                <TimelineTitle>{item.title}</TimelineTitle>
              </TimelineHeader>
              <TimelineDescription>{item.description}</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    );
  }
});

ForceMountedConnector.test("The last item has a connector too", async ({ canvas, canvasElement }) => {
  await expect(getParts(canvasElement, "timeline-connector")).toHaveLength(canvas.getAllByRole("listitem").length);
});

export const AsOrderedList = meta.story({
  args: { activeIndex: 1 },
  render(args) {
    return (
      <Timeline {...args} asChild>
        <ol>
          {timelineItems.map((item) => (
            <TimelineItem asChild key={item.id}>
              <li>
                <TimelineDot />
                <TimelineConnector />
                <TimelineContent>
                  <TimelineHeader>
                    <TimelineTime dateTime={item.dateTime}>{item.date}</TimelineTime>
                    <TimelineTitle asChild>
                      <h3>{item.title}</h3>
                    </TimelineTitle>
                  </TimelineHeader>
                  <TimelineDescription>{item.description}</TimelineDescription>
                </TimelineContent>
              </li>
            </TimelineItem>
          ))}
        </ol>
      </Timeline>
    );
  }
});

AsOrderedList.test("Renders ol, li and h3 elements that keep the timeline's state", async ({ canvas }) => {
  const [, second] = canvas.getAllByRole("listitem");

  await expect(canvas.getByRole("list").tagName).toBe("OL");
  await expect(second?.tagName).toBe("LI");
  await expect(second).toHaveAttribute("aria-current", "step");
  await expect(canvas.getAllByRole("heading", { level: 3 })).toHaveLength(timelineItems.length);
});
