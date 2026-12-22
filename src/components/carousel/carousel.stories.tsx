import Autoplay from "embla-carousel-autoplay";
import * as React from "react";
import { expect, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Card, CardContent } from "~/components/card";

import { Carousel, type CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./index";

const SLIDE_NUMBERS = [1, 2, 3, 4, 5];

const meta = preview.meta({
  argTypes: {
    opts: { control: "object" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    plugins: { control: false },
    setApi: { control: false }
  },
  component: Carousel,
  subcomponents: { CarouselContent, CarouselItem, CarouselNext, CarouselPrevious },
  tags: ["new", "!autodocs"],
  title: "Components/Carousel"
});

/** Waits until the slide with the given text fills the viewport, so the scroll animation has ended. */
async function expectSlideInView(canvasElement: HTMLElement, text: string) {
  const viewport = canvasElement.querySelector('[data-slot="carousel-content"]') as HTMLElement;
  const slide = Array.from(canvasElement.querySelectorAll<HTMLElement>('[data-slot="carousel-item"]')).find(
    (item) => item.textContent === text
  ) as HTMLElement;

  await waitFor(
    async () => {
      const view = viewport.getBoundingClientRect();
      const box = slide.getBoundingClientRect();
      await expect(Math.abs((box.left + box.right - view.left - view.right) / 2)).toBeLessThan(20);
    },
    { timeout: 4000 }
  );
}

export const Playground = meta.story({
  args: {
    orientation: "horizontal"
  },
  render: (args) => (
    <div className="flex justify-center px-12">
      <Carousel {...args} className="w-full max-w-48 sm:max-w-xs">
        <CarouselContent>
          {SLIDE_NUMBERS.map((slideNumber) => (
            <CarouselItem key={slideNumber}>
              <div className="p-1">
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-4xl font-semibold">{slideNumber}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
});

Playground.test("Exposes the carousel and slide roles", async ({ canvas, canvasElement }) => {
  const root = canvasElement.querySelector('[data-slot="carousel"]');
  await expect(root).toHaveAttribute("role", "region");
  await expect(root).toHaveAttribute("aria-roledescription", "carousel");
  const slides = canvas.getAllByRole("group");
  await expect(slides).toHaveLength(SLIDE_NUMBERS.length);
  await expect(slides[0]).toHaveAttribute("aria-roledescription", "slide");
});

Playground.test("Next and Previous scroll by one slide", async ({ canvas, canvasElement, userEvent }) => {
  await waitFor(() => expect(canvas.getByRole("button", { name: "Next slide" })).toBeEnabled());
  await userEvent.click(canvas.getByRole("button", { name: "Next slide" }));
  await expectSlideInView(canvasElement, "2");
  await userEvent.click(canvas.getByRole("button", { name: "Previous slide" }));
  await expectSlideInView(canvasElement, "1");
});

Playground.test("Arrow keys scroll between slides", async ({ canvas, canvasElement, userEvent }) => {
  const next = canvas.getByRole("button", { name: "Next slide" });
  await waitFor(() => expect(next).toBeEnabled());
  next.focus();
  await userEvent.keyboard("{ArrowRight}");
  await expectSlideInView(canvasElement, "2");
  await userEvent.keyboard("{ArrowLeft}");
  await expectSlideInView(canvasElement, "1");
});

Playground.test("Disables each button at its end", async ({ canvas, userEvent }) => {
  const previous = canvas.getByRole("button", { name: "Previous slide" });
  const next = canvas.getByRole("button", { name: "Next slide" });
  await waitFor(() => expect(next).toBeEnabled());
  await expect(previous).toBeDisabled();
  for (const _ of SLIDE_NUMBERS.slice(1)) {
    await userEvent.click(next);
  }
  await expect(next).toBeDisabled();
  await expect(previous).toBeEnabled();
});

// A pressed Button sets its own `translate`, so a button centred with one would jump.
Playground.test("Centres the buttons without a translate", async ({ canvas, canvasElement }) => {
  const root = canvasElement.querySelector('[data-slot="carousel"]') as HTMLElement;
  const button = canvas.getByRole("button", { name: "Next slide" });
  const rootBox = root.getBoundingClientRect();
  const box = button.getBoundingClientRect();
  await expect(getComputedStyle(button).translate).toBe("none");
  await expect(Math.abs(box.top + box.bottom - rootBox.top - rootBox.bottom)).toBeLessThan(2);
});

export const Sizes = meta.story({
  args: {
    opts: {
      align: "start"
    }
  },
  render: (args) => (
    <div className="flex justify-center px-12">
      <Carousel {...args} className="w-full max-w-48 sm:max-w-xs md:max-w-sm">
        <CarouselContent>
          {SLIDE_NUMBERS.map((slideNumber) => (
            <CarouselItem className="basis-1/2 lg:basis-1/3" key={slideNumber}>
              <div className="p-1">
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-3xl font-semibold">{slideNumber}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
});

export const Spacing = meta.story({
  render: (args) => (
    <div className="flex justify-center px-12">
      <Carousel {...args} className="w-full max-w-48 sm:max-w-xs md:max-w-sm">
        <CarouselContent className="-ml-1">
          {SLIDE_NUMBERS.map((slideNumber) => (
            <CarouselItem className="basis-1/2 pl-1 lg:basis-1/3" key={slideNumber}>
              <div className="p-1">
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-2xl font-semibold">{slideNumber}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
});

Spacing.test("Classes on the parts replace the default spacing", async ({ canvas, canvasElement }) => {
  const track = canvasElement.querySelector('[data-slot="carousel-content"] > div');
  await expect(track).toHaveStyle({ marginLeft: "-4px" });
  await expect(canvas.getAllByRole("group")[0]).toHaveStyle({ paddingLeft: "4px" });
});

export const Vertical = meta.story({
  args: {
    opts: {
      align: "start"
    },
    orientation: "vertical"
  },
  render: (args) => (
    <div className="flex justify-center py-12">
      <Carousel {...args} className="w-full max-w-xs">
        <CarouselContent className="-mt-1 h-[270px]">
          {SLIDE_NUMBERS.map((slideNumber) => (
            <CarouselItem className="basis-1/2 pt-1" key={slideNumber}>
              <div className="p-1">
                <Card>
                  <CardContent className="flex items-center justify-center p-6">
                    <span className="text-3xl font-semibold">{slideNumber}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
});

Vertical.test("Stacks the slides and scrolls them vertically", async ({ canvas, userEvent }) => {
  const [first, second] = canvas.getAllByRole("group") as [HTMLElement, HTMLElement];
  const start = first.getBoundingClientRect();
  await expect(second.getBoundingClientRect().top).toBeGreaterThanOrEqual(start.bottom - 1);
  await waitFor(() => expect(canvas.getByRole("button", { name: "Next slide" })).toBeEnabled());
  await userEvent.click(canvas.getByRole("button", { name: "Next slide" }));
  await waitFor(() => expect(first.getBoundingClientRect().top).toBeLessThan(start.top - 50));
  await expect(first.getBoundingClientRect().left).toBeCloseTo(start.left, 0);
});

export const Loop = meta.story({
  args: {
    opts: {
      align: "start",
      loop: true
    }
  },
  render: (args) => (
    <div className="flex justify-center px-12">
      <Carousel {...args} className="w-full max-w-48 sm:max-w-xs">
        <CarouselContent>
          {SLIDE_NUMBERS.map((slideNumber) => (
            <CarouselItem key={slideNumber}>
              <div className="p-1">
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-4xl font-semibold">{slideNumber}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
});

Loop.test("Previous on the first slide goes to the last one", async ({ canvas, canvasElement, userEvent }) => {
  const previous = canvas.getByRole("button", { name: "Previous slide" });
  await waitFor(() => expect(previous).toBeEnabled());
  await userEvent.click(previous);
  await expectSlideInView(canvasElement, "5");
});

export const Multiple = meta.story({
  args: {
    opts: {
      align: "start"
    }
  },
  render: (args) => (
    <div className="flex justify-center px-12">
      <Carousel {...args} className="mx-auto max-w-xs sm:max-w-sm">
        <CarouselContent>
          {SLIDE_NUMBERS.map((slideNumber) => (
            <CarouselItem className="sm:basis-1/2 lg:basis-1/3" key={slideNumber}>
              <div className="p-1">
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-3xl font-semibold">{slideNumber}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:inline-flex" />
        <CarouselNext className="hidden sm:inline-flex" />
      </Carousel>
    </div>
  )
});

export const CustomButtons = meta.story({
  render: (args) => (
    <div className="flex justify-center">
      <Carousel {...args} className="w-full max-w-48 sm:max-w-xs">
        <CarouselContent>
          {SLIDE_NUMBERS.map((slideNumber) => (
            <CarouselItem key={slideNumber}>
              <div className="p-1">
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-4xl font-semibold">{slideNumber}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-3" size="icon-sm" variant="secondary" />
        <CarouselNext className="right-3" size="icon-sm" variant="secondary" />
      </Carousel>
    </div>
  )
});

CustomButtons.test("Applies the size and position set on a button", async ({ canvas }) => {
  await expect(canvas.getByRole("button", { name: "Next slide" })).toHaveStyle({
    height: "28px",
    right: "12px",
    width: "28px"
  });
});

export const Api = meta.story({
  render: (args) => {
    const [api, setApi] = React.useState<CarouselApi>();
    const [current, setCurrent] = React.useState(0);
    const [count, setCount] = React.useState(0);

    React.useEffect(() => {
      if (!api) {
        return;
      }

      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap() + 1);

      api.on("select", () => {
        setCurrent(api.selectedScrollSnap() + 1);
      });
    }, [api]);

    return (
      <div className="mx-auto max-w-40 sm:max-w-xs">
        <Carousel {...args} className="w-full max-w-xs" setApi={setApi}>
          <CarouselContent>
            {SLIDE_NUMBERS.map((slideNumber) => (
              <CarouselItem key={slideNumber}>
                <Card className="m-px">
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-4xl font-semibold">{slideNumber}</span>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <div className="text-muted-foreground py-2 text-center text-sm">
          Slide {current} of {count}
        </div>
      </div>
    );
  }
});

Api.test("The counter follows the selected slide", async ({ canvas, userEvent }) => {
  await expect(await canvas.findByText(`Slide 1 of ${SLIDE_NUMBERS.length}`)).toBeVisible();
  await userEvent.click(canvas.getByRole("button", { name: "Next slide" }));
  await expect(await canvas.findByText(`Slide 2 of ${SLIDE_NUMBERS.length}`)).toBeVisible();
});

export const Plugin = meta.story({
  render: (args) => {
    const plugin = React.useRef(Autoplay({ delay: 2000, stopOnInteraction: true }));

    return (
      <div className="flex justify-center px-12">
        <Carousel
          {...args}
          className="w-full max-w-40 sm:max-w-xs"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={() => plugin.current.reset()}
          plugins={[plugin.current]}
        >
          <CarouselContent>
            {SLIDE_NUMBERS.map((slideNumber) => (
              <CarouselItem key={slideNumber}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex aspect-square items-center justify-center p-6">
                      <span className="text-4xl font-semibold">{slideNumber}</span>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    );
  }
});

Plugin.test("Autoplay moves to the next slide on its own", async ({ canvasElement }) => {
  await expectSlideInView(canvasElement, "2");
});

function toArabicNumerals(num: number): string {
  const arabicNumerals = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return num
    .toString()
    .split("")
    .map((digit) => arabicNumerals[parseInt(digit, 10)])
    .join("");
}

export const RightToLeft = meta.story({
  args: {
    dir: "rtl",
    opts: {
      direction: "rtl"
    }
  },
  render: (args) => (
    <div className="flex justify-center px-12">
      <Carousel {...args} className="w-full max-w-48 sm:max-w-xs">
        <CarouselContent>
          {SLIDE_NUMBERS.map((slideNumber) => (
            <CarouselItem key={slideNumber}>
              <div className="p-1">
                <Card dir="rtl">
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-4xl font-semibold">{toArabicNumerals(slideNumber)}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="rtl:-right-12 rtl:left-auto rtl:rotate-180" />
        <CarouselNext className="rtl:right-auto rtl:-left-12 rtl:rotate-180" />
      </Carousel>
    </div>
  )
});

RightToLeft.test(
  "Next is on the left and brings in the slide from that side",
  async ({ canvas, canvasElement, userEvent }) => {
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    const next = canvas.getByRole("button", { name: "Next slide" });
    const [first, second] = canvas.getAllByRole("group") as [HTMLElement, HTMLElement];
    await expect(next.getBoundingClientRect().left).toBeLessThan(previous.getBoundingClientRect().left);
    await expect(second.getBoundingClientRect().left).toBeLessThan(first.getBoundingClientRect().left);
    await waitFor(() => expect(next).toBeEnabled());
    await userEvent.click(next);
    await expectSlideInView(canvasElement, toArabicNumerals(2));
  }
);
