import * as React from "react";
import { expect } from "storybook/test";
import preview from "~/.storybook/preview";
import { Field, FieldDescription, FieldTitle } from "~/components/field";
import { Label } from "~/components/label";

import { Slider } from "./index";

const meta = preview.meta({
  argTypes: {
    dir: { control: "inline-radio", options: ["ltr", "rtl"] },
    disabled: { control: "boolean" },
    inverted: { control: "boolean" },
    max: { control: "number" },
    min: { control: "number" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    step: { control: "number" }
  },
  component: Slider,
  tags: ["new", "!autodocs"],
  title: "Components/Slider"
});

export const Playground = meta.story({
  args: {
    className: "w-72",
    defaultValue: [50],
    max: 100,
    step: 1,
    thumbLabels: ["Volume"]
  },
  render(args) {
    return <Slider {...args} />;
  }
});

Playground.test("Names the thumb from thumbLabels and starts at the default value", async ({ canvas }) => {
  await expect(canvas.getByRole("slider", { name: "Volume" })).toHaveAttribute("aria-valuenow", "50");
});

Playground.test("Arrow Right increases the value by one step", async ({ canvas, userEvent }) => {
  const thumb = canvas.getByRole("slider", { name: "Volume" });
  thumb.focus();
  await userEvent.keyboard("{ArrowRight}");
  await expect(thumb).toHaveAttribute("aria-valuenow", "51");
});

Playground.test("Page Up increases the value by ten steps", async ({ canvas, userEvent }) => {
  const thumb = canvas.getByRole("slider", { name: "Volume" });
  thumb.focus();
  await userEvent.keyboard("{PageUp}");
  await expect(thumb).toHaveAttribute("aria-valuenow", "60");
});

Playground.test("Home and End jump to the minimum and the maximum", async ({ canvas, userEvent, step }) => {
  const thumb = canvas.getByRole("slider", { name: "Volume" });
  thumb.focus();

  await step("Home sets the minimum", async () => {
    await userEvent.keyboard("{Home}");
    await expect(thumb).toHaveAttribute("aria-valuenow", "0");
  });

  await step("End sets the maximum", async () => {
    await userEvent.keyboard("{End}");
    await expect(thumb).toHaveAttribute("aria-valuenow", "100");
  });
});

Playground.test("Marks each part with its data-slot", async ({ canvasElement }) => {
  const root = canvasElement.querySelector('[data-slot="slider"]');
  await expect(root).toHaveAttribute("data-orientation", "horizontal");
  await expect(root?.querySelector('[data-slot="slider-track"] [data-slot="slider-range"]')).not.toBeNull();
});

export const Range = meta.story({
  args: {
    className: "w-72",
    defaultValue: [25, 50],
    max: 100,
    step: 5,
    thumbLabels: ["Minimum", "Maximum"]
  },
  render(args) {
    return <Slider {...args} />;
  }
});

Range.test("Renders one thumb per value", async ({ canvas }) => {
  await expect(canvas.getByRole("slider", { name: "Minimum" })).toHaveAttribute("aria-valuenow", "25");
  await expect(canvas.getByRole("slider", { name: "Maximum" })).toHaveAttribute("aria-valuenow", "50");
});

export const MultipleThumbs = meta.story({
  args: {
    className: "w-72",
    defaultValue: [10, 20, 70],
    max: 100,
    step: 10,
    thumbLabels: ["First stop", "Second stop", "Third stop"]
  },
  render(args) {
    return <Slider {...args} />;
  }
});

MultipleThumbs.test("Renders three thumbs", async ({ canvas }) => {
  await expect(canvas.getAllByRole("slider")).toHaveLength(3);
});

export const Vertical = meta.story({
  render() {
    return (
      <div className="flex items-center justify-center gap-6">
        <Slider className="h-40" defaultValue={[50]} max={100} orientation="vertical" step={1} thumbLabels={["Bass"]} />
        <Slider
          className="h-40"
          defaultValue={[25]}
          max={100}
          orientation="vertical"
          step={1}
          thumbLabels={["Treble"]}
        />
      </div>
    );
  }
});

Vertical.test("Arrow Up increases a vertical slider", async ({ canvas, userEvent }) => {
  const thumb = canvas.getByRole("slider", { name: "Bass" });
  await expect(thumb).toHaveAttribute("aria-orientation", "vertical");
  thumb.focus();
  await userEvent.keyboard("{ArrowUp}");
  await expect(thumb).toHaveAttribute("aria-valuenow", "51");
});

export const Controlled = meta.story({
  render() {
    const [value, setValue] = React.useState([0.3, 0.7]);

    return (
      <div className="grid w-72 gap-3">
        <div className="flex items-center justify-between gap-2">
          <Label id="slider-temperature-label">Temperature</Label>
          <span className="text-muted-foreground text-sm" data-testid="temperature-value">
            {value.join(", ")}
          </span>
        </div>
        <Slider
          aria-labelledby="slider-temperature-label"
          max={1}
          min={0}
          onValueChange={setValue}
          step={0.1}
          thumbLabels={["Minimum temperature", "Maximum temperature"]}
          value={value}
        />
      </div>
    );
  }
});

Controlled.test("Moving a thumb updates the controlled value", async ({ canvas, userEvent }) => {
  canvas.getByRole("slider", { name: "Minimum temperature" }).focus();
  await userEvent.keyboard("{ArrowRight}");
  await expect(canvas.getByTestId("temperature-value")).toHaveTextContent("0.4, 0.7");
});

export const Disabled = meta.story({
  args: {
    className: "w-72",
    defaultValue: [50],
    disabled: true,
    max: 100,
    step: 1,
    thumbLabels: ["Volume"]
  },
  render(args) {
    return <Slider {...args} />;
  }
});

Disabled.test("Marks the slider and its thumb as disabled", async ({ canvas, canvasElement }) => {
  await expect(canvasElement.querySelector('[data-slot="slider"]')).toHaveAttribute("data-disabled");
  await expect(canvas.getByRole("slider", { name: "Volume" })).toHaveAttribute("data-disabled");
});

export const RightToLeft = meta.story({
  args: {
    className: "w-72",
    defaultValue: [75],
    dir: "rtl",
    max: 100,
    step: 1,
    thumbLabels: ["Volume"]
  },
  render(args) {
    return <Slider {...args} />;
  }
});

RightToLeft.test("Arrow Right decreases the value in right-to-left", async ({ canvas, userEvent }) => {
  const thumb = canvas.getByRole("slider", { name: "Volume" });
  thumb.focus();
  await userEvent.keyboard("{ArrowRight}");
  await expect(thumb).toHaveAttribute("aria-valuenow", "74");
});

export const Inverted = meta.story({
  args: {
    className: "w-72",
    defaultValue: [30],
    inverted: true,
    max: 100,
    step: 1,
    thumbLabels: ["Remaining storage"]
  },
  render(args) {
    return <Slider {...args} />;
  }
});

Inverted.test("Arrow Left increases the value when inverted", async ({ canvas, userEvent }) => {
  const thumb = canvas.getByRole("slider", { name: "Remaining storage" });
  thumb.focus();
  await userEvent.keyboard("{ArrowLeft}");
  await expect(thumb).toHaveAttribute("aria-valuenow", "31");
});

export const PriceRangeInForm = meta.story({
  render() {
    const [value, setValue] = React.useState([200, 800]);

    return (
      <form className="w-80">
        <Field>
          <FieldTitle>Price range</FieldTitle>
          <FieldDescription>
            Between <span data-testid="price-range">{`$${value[0]} and $${value[1]}`}</span>. Thumbs stay at least $100
            apart.
          </FieldDescription>
          <Slider
            max={1000}
            min={0}
            minStepsBetweenThumbs={2}
            name="price"
            onValueChange={setValue}
            step={50}
            thumbLabels={["Minimum price", "Maximum price"]}
            value={value}
          />
        </Field>
      </form>
    );
  }
});

PriceRangeInForm.test("Moving the maximum thumb updates the description", async ({ canvas, userEvent }) => {
  canvas.getByRole("slider", { name: "Maximum price" }).focus();
  await userEvent.keyboard("{ArrowRight}");
  await expect(canvas.getByTestId("price-range")).toHaveTextContent("$200 and $850");
});

PriceRangeInForm.test("The minimum thumb stops two steps before the maximum", async ({ canvas, userEvent }) => {
  const minimum = canvas.getByRole("slider", { name: "Minimum price" });
  minimum.focus();
  await userEvent.keyboard("{ArrowRight}".repeat(12));
  await expect(minimum).toHaveAttribute("aria-valuenow", "700");
});
