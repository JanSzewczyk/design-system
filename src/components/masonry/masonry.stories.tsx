import * as React from "react";
import { expect, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "~/components/card";
import { Skeleton } from "~/components/skeleton";

import { Masonry, MasonryItem } from "./index";

const TRICKS = [
  {
    description: "The 900 is a trick where you spin 900 degrees in the air.",
    id: "1",
    title: "The 900"
  },
  {
    description:
      "The Indy Backflip is a trick where you backflip in the air while grabbing the board with your back hand.",
    id: "2",
    title: "Indy Backflip"
  },
  {
    description: "The Pizza Guy is a trick where you flip the board like a pizza.",
    id: "3",
    title: "Pizza Guy"
  },
  {
    description: "The Rocket Air is a trick where you grab the nose of your board and point it straight up to the sky.",
    id: "4",
    title: "Rocket Air"
  },
  {
    description: "The Kickflip Backflip is a trick where you perform a kickflip while doing a backflip simultaneously.",
    id: "5",
    title: "Kickflip Backflip"
  },
  {
    description: "The FS 540 is a trick where you spin frontside 540 degrees in the air.",
    id: "6",
    title: "FS 540"
  }
];

const NUMBERED_TILES = [
  { aspect: "aspect-square", id: "1", number: 1 },
  { aspect: "aspect-4/3", id: "2", number: 2 },
  { aspect: "aspect-3/4", id: "3", number: 3 },
  { aspect: "aspect-3/2", id: "4", number: 4 },
  { aspect: "aspect-square", id: "5", number: 5 },
  { aspect: "aspect-square", id: "6", number: 6 }
];

const SKELETON_IDS = Array.from({ length: 6 }, (_, i) => `skeleton-${i}`);

const REVIEWS = [
  { author: "Maya Chen", text: "Setup took five minutes." },
  {
    author: "Tom Alvarez",
    text: "We moved our whole support team over in a week. The import kept every conversation, tag and attachment."
  },
  { author: "Priya Nair", text: "The weekly summary replaced a report I used to write by hand every Friday." },
  { author: "Jonas Weber", text: "Fast, quiet and easy to explain to new people." },
  {
    author: "Amara Okafor",
    text: "Search finds the right thread even when I only remember half a sentence. That alone saves me an hour a day."
  },
  { author: "Lucia Romano", text: "I would like more keyboard shortcuts, but everything else is where I expect it." },
  { author: "Ben Carter", text: "Good value for a small team." },
  { author: "Sofia Lind", text: "The mobile app does everything the desktop one does, including the reports." }
];

const PHOTOS = [
  { alt: "Laptop on a wooden desk", src: "https://picsum.photos/id/0/400/500" },
  { alt: "Forest by a lake", src: "https://picsum.photos/id/10/400/300" },
  { alt: "Coast at low tide", src: "https://picsum.photos/id/12/400/400" },
  { alt: "Beach with rocks", src: "https://picsum.photos/id/13/400/560" },
  { alt: "Waterfall between cliffs", src: "https://picsum.photos/id/15/400/320" },
  { alt: "Sea cliff", src: "https://picsum.photos/id/16/400/460" },
  { alt: "Path through a meadow", src: "https://picsum.photos/id/17/400/280" },
  { alt: "Grass in the evening sun", src: "https://picsum.photos/id/18/400/520" }
];

const RELEASES = [
  {
    changes: ["Filter invoices by status", "Export the current view to CSV", "Remember the last used filters"],
    summary: "Filters and export for the invoice list.",
    version: "Version 2.4"
  },
  {
    changes: ["Invite people by link", "Set an expiry date for an invitation"],
    summary: "New ways to invite your team.",
    version: "Version 2.3"
  },
  {
    changes: ["Dark theme", "Higher contrast in charts", "Larger touch targets on mobile", "Reduced motion support"],
    summary: "A dark theme and better accessibility.",
    version: "Version 2.2"
  },
  {
    changes: ["Pay with a bank transfer", "Download receipts as PDF"],
    summary: "More payment options.",
    version: "Version 2.1"
  }
];

const LOG_ENTRIES = Array.from({ length: 500 }, (_, i) => ({
  ...REVIEWS[(i * 3) % REVIEWS.length],
  id: i + 1
}));

function getItem(element: HTMLElement) {
  return element.closest<HTMLElement>("[data-slot=masonry-item]") as HTMLElement;
}

async function findPlacedItem(text: Promise<HTMLElement>) {
  const item = getItem(await text);
  await waitFor(() => expect(item).toBeVisible());
  return item;
}

function getColumnCount(canvasElement: HTMLElement) {
  const items = canvasElement.querySelectorAll<HTMLElement>("[data-slot=masonry-item]");
  return new Set(Array.from(items, (item) => item.style.left)).size;
}

const meta = preview.meta({
  argTypes: {
    columnCount: { control: { max: 6, min: 1, step: 1, type: "number" } },
    columnWidth: { control: { max: 500, min: 100, step: 10, type: "number" } },
    fallback: { control: false },
    gap: { control: "number" },
    itemHeight: { control: "number" },
    linear: { control: "boolean" },
    maxColumnCount: { control: { max: 10, min: 1, step: 1, type: "number" } },
    overscan: { control: { max: 10, min: 1, step: 1, type: "number" } },
    scrollFps: { control: { max: 60, min: 1, step: 1, type: "number" } }
  },
  component: Masonry,
  subcomponents: { MasonryItem },
  tags: ["new", "!autodocs"],
  title: "Components/Masonry"
});

export const Playground = meta.story({
  args: {
    columnCount: 3,
    fallback: <Skeleton className="h-72 w-full" />,
    gap: 12,
    linear: false
  },
  render(args) {
    return (
      <Masonry {...args}>
        {TRICKS.map((trick) => (
          <MasonryItem asChild key={trick.id}>
            <div className="bg-card text-card-foreground flex flex-col gap-1 rounded border p-4 shadow-xs">
              <div className="text-sm leading-tight font-medium sm:text-base">{trick.title}</div>
              <span className="text-muted-foreground text-sm">{trick.description}</span>
            </div>
          </MasonryItem>
        ))}
      </Masonry>
    );
  }
});

Playground.test("Shows every item in three columns", async ({ canvas, canvasElement }) => {
  for (const trick of TRICKS) {
    await findPlacedItem(canvas.findByText(trick.title));
  }
  await expect(getColumnCount(canvasElement)).toBe(3);
});

Playground.test("Renders the root and the items with their data-slot", async ({ canvas, canvasElement }) => {
  await canvas.findByText(TRICKS[0].title);
  await expect(canvasElement.querySelector("[data-slot=masonry]")).toBeInTheDocument();
  await waitFor(() => expect(canvasElement.querySelectorAll("[data-slot=masonry-item]")).toHaveLength(TRICKS.length));
});

export const LinearLayout = meta.story({
  args: {
    columnWidth: 140,
    fallback: <Skeleton className="h-72 w-full" />,
    gap: 10,
    linear: true
  },
  render(args) {
    return (
      <Masonry {...args}>
        {NUMBERED_TILES.map((tile) => (
          <MasonryItem
            className={`bg-card text-card-foreground flex items-center justify-center rounded border shadow-xs ${tile.aspect}`}
            key={tile.id}
          >
            <span className="text-2xl font-medium">{tile.number}</span>
          </MasonryItem>
        ))}
      </Masonry>
    );
  }
});

LinearLayout.test("Places the items of the first row from left to right", async ({ canvas, canvasElement }) => {
  await findPlacedItem(canvas.findByText(String(NUMBERED_TILES.length)));
  const columnCount = getColumnCount(canvasElement);
  const firstRow = NUMBERED_TILES.slice(0, columnCount).map((tile) => getItem(canvas.getByText(tile.number)));
  const lefts = firstRow.map((item) => item.getBoundingClientRect().left);

  await expect(columnCount).toBeGreaterThan(1);
  await expect(firstRow.every((item) => item.style.top === "0px")).toBe(true);
  await expect(lefts).toEqual([...lefts].sort((a, b) => a - b));
});

export const ServerSideRendering = meta.story({
  args: {
    className: "w-full",
    columnCount: 3,
    fallback: (
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
        {SKELETON_IDS.map((id) => (
          <div className="bg-card flex flex-col gap-2 rounded border p-4" key={id}>
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ))}
      </div>
    ),
    gap: { column: 8, row: 8 }
  },
  render(args) {
    return (
      <Masonry {...args}>
        {TRICKS.map((trick) => (
          <MasonryItem
            className="relative overflow-hidden transition-all duration-300 hover:scale-[1.02]"
            key={trick.id}
          >
            <div className="bg-card text-card-foreground flex flex-col gap-2 rounded border p-4 shadow-xs">
              <div className="text-sm leading-tight font-medium sm:text-base">{trick.title}</div>
              <span className="text-muted-foreground text-sm">{trick.description}</span>
            </div>
          </MasonryItem>
        ))}
      </Masonry>
    );
  }
});

export const ResponsiveColumns = meta.story({
  args: { columnWidth: 180, gap: 16, maxColumnCount: 4 },
  render(args) {
    return (
      <Masonry {...args}>
        {REVIEWS.map((review) => (
          <MasonryItem key={review.author}>
            <Card size="sm">
              <CardHeader>
                <CardTitle>{review.author}</CardTitle>
              </CardHeader>
              <CardContent>{review.text}</CardContent>
            </Card>
          </MasonryItem>
        ))}
      </Masonry>
    );
  }
});

export const CustomGap = meta.story({
  args: { columnCount: 2, gap: { column: 8, row: 32 } },
  render(args) {
    return (
      <Masonry {...args}>
        {REVIEWS.slice(0, 6).map((review) => (
          <MasonryItem key={review.author}>
            <Card size="sm">
              <CardHeader>
                <CardTitle>{review.author}</CardTitle>
              </CardHeader>
              <CardContent>{review.text}</CardContent>
            </Card>
          </MasonryItem>
        ))}
      </Masonry>
    );
  }
});

CustomGap.test("Keeps the row gap between items of one column", async ({ canvas, canvasElement }) => {
  await findPlacedItem(canvas.findByText(REVIEWS[5].author));
  const firstColumn = Array.from(canvasElement.querySelectorAll<HTMLElement>("[data-slot=masonry-item]"))
    .filter((item) => item.style.left === "0px")
    .map((item) => item.getBoundingClientRect())
    .sort((a, b) => a.top - b.top);

  await expect(firstColumn.length).toBeGreaterThan(1);
  await expect(Math.round(firstColumn[1].top - firstColumn[0].bottom)).toBe(32);
});

export const ImageGallery = meta.story({
  args: { columnWidth: 180, gap: 12 },
  render(args) {
    return (
      <Masonry {...args}>
        {PHOTOS.map((photo) => (
          <MasonryItem key={photo.src}>
            <img alt={photo.alt} className="block w-full rounded" src={photo.src} />
          </MasonryItem>
        ))}
      </Masonry>
    );
  }
});

export const ResizingItems = meta.story({
  args: { columnCount: 2, gap: 16 },
  render(args) {
    const [openVersions, setOpenVersions] = React.useState<string[]>([]);

    function toggle(version: string) {
      setOpenVersions((open) => (open.includes(version) ? open.filter((v) => v !== version) : [...open, version]));
    }

    return (
      <Masonry {...args}>
        {RELEASES.map((release) => {
          const isOpen = openVersions.includes(release.version);

          return (
            <MasonryItem key={release.version}>
              <Card size="sm">
                <CardHeader>
                  <CardTitle>{release.version}</CardTitle>
                  <CardDescription>{release.summary}</CardDescription>
                </CardHeader>
                {isOpen ? (
                  <CardContent>
                    <ul className="flex list-disc flex-col gap-1 pl-4">
                      {release.changes.map((change) => (
                        <li key={change}>{change}</li>
                      ))}
                    </ul>
                  </CardContent>
                ) : null}
                <CardFooter>
                  <Button
                    aria-expanded={isOpen}
                    aria-label={`${isOpen ? "Hide" : "Show"} changes in ${release.version}`}
                    onClick={() => toggle(release.version)}
                    size="sm"
                    variant="outline"
                  >
                    {isOpen ? "Hide changes" : "Show changes"}
                  </Button>
                </CardFooter>
              </Card>
            </MasonryItem>
          );
        })}
      </Masonry>
    );
  }
});

ResizingItems.test("Opening a card moves the card below it down", async ({ canvas, userEvent }) => {
  const [first, , third] = RELEASES;
  const below = await findPlacedItem(canvas.findByText(third.version));
  const topBefore = below.getBoundingClientRect().top;

  await userEvent.click(await canvas.findByRole("button", { name: `Show changes in ${first.version}` }));

  await waitFor(() => expect(below.getBoundingClientRect().top).toBeGreaterThan(topBefore));
  const opened = getItem(canvas.getByText(first.version));
  await waitFor(() =>
    expect(below.getBoundingClientRect().top).toBeGreaterThanOrEqual(opened.getBoundingClientRect().bottom)
  );
});

export const LargeDataset = meta.story({
  args: { columnWidth: 180, gap: 12, itemHeight: 120, overscan: 1 },
  // An iframe on the docs page gives the story its own page scroll, which the component follows.
  parameters: { docs: { story: { height: "480px", inline: false } } },
  render(args) {
    return (
      <Masonry {...args}>
        {LOG_ENTRIES.map((entry) => (
          <MasonryItem key={entry.id}>
            <Card size="sm">
              <CardHeader>
                <CardTitle>Review {entry.id}</CardTitle>
                <CardDescription>{entry.author}</CardDescription>
              </CardHeader>
              <CardContent>{entry.text}</CardContent>
            </Card>
          </MasonryItem>
        ))}
      </Masonry>
    );
  }
});

LargeDataset.test("Renders only the items near the visible part of the page", async ({ canvas, canvasElement }) => {
  await findPlacedItem(canvas.findByText("Review 1"));
  const rendered = canvasElement.querySelectorAll("[data-slot=masonry-item]").length;

  await expect(rendered).toBeLessThan(LOG_ENTRIES.length / 2);
  await expect(canvas.queryByText(`Review ${LOG_ENTRIES.length}`)).not.toBeInTheDocument();
});

LargeDataset.test("Renders further items when the page scrolls", async ({ canvas }) => {
  const first = await findPlacedItem(canvas.findByText("Review 1"));

  window.scrollTo(0, window.innerHeight * 5);

  await waitFor(() => expect(first).not.toBeInTheDocument());
  await expect((await canvas.findAllByText(/^Review \d+$/)).length).toBeGreaterThan(0);
  window.scrollTo(0, 0);
});
