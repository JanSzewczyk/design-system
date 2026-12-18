import * as React from "react";
import { expect } from "storybook/test";
import preview from "~/.storybook/preview";
import { Separator } from "~/components/separator";

import { ScrollArea, ScrollBar } from "./index";

const RELEASE_TAGS = Array.from({ length: 50 }, (_, i) => `v1.2.0-beta.${50 - i}`);

const GALLERY = [
  { art: "Water Lilies", artist: "Claude Monet" },
  { art: "Starry Night", artist: "Vincent van Gogh" },
  { art: "Mona Lisa", artist: "Leonardo da Vinci" },
  { art: "Girl with a Pearl Earring", artist: "Johannes Vermeer" },
  { art: "The Scream", artist: "Edvard Munch" },
  { art: "The Kiss", artist: "Gustav Klimt" },
  { art: "The Birth of Venus", artist: "Sandro Botticelli" }
];

const GRID_ITEM_NUMBERS = Array.from({ length: 25 }, (_, i) => i + 1);

async function waitForSlot(root: HTMLElement, slot: string, extra = ""): Promise<Element> {
  const selector = `[data-slot=${slot}]${extra}`;
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const element = root.querySelector(selector);
    if (element) {
      return element;
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw new Error(`No element matches ${selector}`);
}

const meta = preview.meta({
  argTypes: {
    dir: { control: "inline-radio", options: ["ltr", "rtl"] },
    scrollHideDelay: { control: "number" },
    type: { control: "select", options: ["hover", "auto", "always", "scroll"] }
  },
  component: ScrollArea,
  subcomponents: { ScrollBar },
  tags: ["new", "!autodocs"],
  title: "Components/Scroll Area"
});

export const Playground = meta.story({
  args: {
    className: "border-border h-72 w-48 rounded-md border",
    scrollHideDelay: 600,
    type: "hover"
  },
  render(args) {
    return (
      <ScrollArea {...args}>
        <div className="p-4">
          <h4 className="mb-4 text-sm leading-none font-medium">Releases</h4>
          {RELEASE_TAGS.map((tag) => (
            <React.Fragment key={tag}>
              <div className="text-sm">{tag}</div>
              <Separator className="my-2" />
            </React.Fragment>
          ))}
        </div>
      </ScrollArea>
    );
  }
});

Playground.test("Renders the root and the viewport with their data-slot", async ({ canvasElement }) => {
  const root = canvasElement.querySelector("[data-slot=scroll-area]");
  await expect(root).toBeInTheDocument();
  await expect(root?.querySelector("[data-slot=scroll-area-viewport]")).toBeInTheDocument();
});

Playground.test(
  "Shows the scrollbar and thumb when the pointer enters (type hover)",
  async ({ canvasElement, userEvent }) => {
    const root = canvasElement.querySelector<HTMLElement>("[data-slot=scroll-area]");
    await expect(root).toBeInTheDocument();
    await userEvent.hover(root as HTMLElement);
    await expect(await waitForSlot(canvasElement, "scroll-area-scrollbar")).toHaveAttribute(
      "data-orientation",
      "vertical"
    );
    await expect(await waitForSlot(canvasElement, "scroll-area-thumb")).toBeInTheDocument();
  }
);

export const Horizontal = meta.story({
  render() {
    return (
      <ScrollArea className="border-border w-96 rounded-md border whitespace-nowrap">
        <div className="flex w-max gap-4 p-4">
          {GALLERY.map((work) => (
            <figure className="shrink-0" key={work.art}>
              <div className="bg-muted text-muted-foreground flex aspect-3/4 w-36 items-center justify-center rounded-md p-2 text-center text-xs">
                {work.art}
              </div>
              <figcaption className="text-muted-foreground pt-2 text-xs">
                <span className="text-foreground font-semibold">{work.artist}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    );
  }
});

Horizontal.test("Renders a horizontal scrollbar", async ({ canvasElement, userEvent }) => {
  await userEvent.hover(canvasElement.querySelector("[data-slot=scroll-area]") as HTMLElement);
  const scrollbar = await waitForSlot(canvasElement, "scroll-area-scrollbar", "[data-orientation=horizontal]");
  await expect(scrollbar).toHaveAttribute("data-orientation", "horizontal");
});

export const BothDirections = meta.story({
  render() {
    return (
      <ScrollArea className="border-border size-72 rounded-md border">
        <div className="w-125 p-4">
          <h4 className="mb-4 text-sm leading-none font-medium">Both directions</h4>
          <p className="text-muted-foreground text-sm">
            The content is wider and taller than the area, so it scrolls along both axes. Render a horizontal ScrollBar
            next to the default vertical one.
          </p>
          <div className="mt-4 grid grid-cols-5 gap-4">
            {GRID_ITEM_NUMBERS.map((itemNumber) => (
              <div className="bg-muted flex size-20 items-center justify-center rounded-md text-sm" key={itemNumber}>
                Item {itemNumber}
              </div>
            ))}
          </div>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    );
  }
});

export const ScrollbarTypes = meta.story({
  render() {
    return (
      <div className="flex flex-wrap gap-4">
        {(["hover", "auto", "always", "scroll"] as const).map((type) => (
          <ScrollArea className="border-border h-40 w-40 rounded-md border" key={type} type={type}>
            <div className="p-4">
              <h4 className="mb-4 text-sm leading-none font-medium">type=&quot;{type}&quot;</h4>
              {RELEASE_TAGS.slice(0, 12).map((tag) => (
                <div className="py-1 text-sm" key={tag}>
                  {tag}
                </div>
              ))}
            </div>
          </ScrollArea>
        ))}
      </div>
    );
  }
});

ScrollbarTypes.test("type always keeps the scrollbar mounted without interaction", async ({ canvasElement }) => {
  const areas = canvasElement.querySelectorAll("[data-slot=scroll-area]");
  await expect(areas).toHaveLength(4);
  // order follows ScrollbarTypes: hover, auto, always, scroll
  await expect(areas[2].querySelector("[data-slot=scroll-area-scrollbar]")).toBeInTheDocument();
  await expect(areas[0].querySelector("[data-slot=scroll-area-scrollbar]")).not.toBeInTheDocument();
});

export const LongArticle = meta.story({
  render() {
    return (
      <ScrollArea className="border-border h-72 w-full max-w-lg rounded-md border">
        <div
          aria-label="Release notes"
          className="focus-visible:ring-ring/50 p-4 outline-none focus-visible:ring-[3px]"
          role="region"
          tabIndex={0}
        >
          <h4 className="mb-4 text-sm leading-none font-medium">Release notes</h4>
          <div className="text-muted-foreground space-y-4 text-sm">
            <p>
              The scroll area replaces the native scrollbar with a styled one while keeping native scrolling, so wheel,
              touch, keyboard and assistive technology behave as usual.
            </p>
            <p>
              Tab onto the area to focus the viewport, then use the arrow keys, Page Up, Page Down, Home and End to move
              through the content.
            </p>
            <p>
              Scrollbars follow the theme: the thumb uses the border token, so it adapts to light and dark mode without
              extra classes.
            </p>
            <p>
              Set the type to auto when the bar should appear only for overflowing content, or always when it must stay
              visible, for example in a dense data panel.
            </p>
            <p>
              Give the area a fixed height or width through className; without one the area grows with its content and
              nothing scrolls.
            </p>
            <p>
              A horizontal ScrollBar is rendered by you inside the area, as in the horizontal and both-directions
              examples.
            </p>
          </div>
        </div>
      </ScrollArea>
    );
  }
});

LongArticle.test("Text-only content wrapped with tabIndex receives focus on Tab", async ({ canvas, userEvent }) => {
  await userEvent.tab();
  await expect(canvas.getByRole("region", { name: "Release notes" })).toHaveFocus();
});

export const RightToLeft = meta.story({
  render() {
    return (
      <ScrollArea className="border-border h-72 w-48 rounded-md border" dir="rtl">
        <div className="p-4" dir="rtl">
          <h4 className="mb-4 text-sm leading-none font-medium">العلامات</h4>
          {RELEASE_TAGS.map((tag) => (
            <React.Fragment key={tag}>
              <div className="text-sm">{tag}</div>
              <Separator className="my-2" />
            </React.Fragment>
          ))}
        </div>
      </ScrollArea>
    );
  }
});

RightToLeft.test("Applies the rtl direction to the root", async ({ canvasElement }) => {
  await expect(canvasElement.querySelector("[data-slot=scroll-area]")).toHaveAttribute("dir", "rtl");
});
