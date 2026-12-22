import { BoldIcon, ItalicIcon, LayoutGridIcon, ListIcon, UnderlineIcon } from "lucide-react";
import * as React from "react";

import { expect, fn } from "storybook/test";
import preview from "~/.storybook/preview";
import { Field, FieldDescription, FieldLabel } from "~/components/field";
import { ToggleGroup, ToggleGroupItem } from "./index";

const meta = preview.meta({
  argTypes: {
    asChild: { control: false },
    defaultValue: { control: false },
    dir: { control: "inline-radio", options: ["ltr", "rtl"] },
    disabled: { control: "boolean" },
    loop: { control: "boolean" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    rovingFocus: { control: "boolean" },
    size: { control: "select", options: ["sm", "default", "lg"] },
    spacing: { control: "number" },
    type: { control: "inline-radio", options: ["single", "multiple"] },
    value: { control: false },
    variant: { control: "select", options: ["default", "outline"] }
  },
  component: ToggleGroup,
  subcomponents: { ToggleGroupItem },
  tags: ["new", "!autodocs"],
  title: "Components/Toggle Group"
});

export const Playground = meta.story({
  args: {
    disabled: false,
    loop: true,
    onValueChange: fn(),
    orientation: "horizontal",
    size: "default",
    spacing: 0,
    type: "multiple",
    variant: "outline"
  },
  render(args) {
    return (
      <ToggleGroup {...args} aria-label="Text formatting">
        <ToggleGroupItem aria-label="Toggle bold" value="bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle italic" value="italic">
          <ItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle underline" value="underline">
          <UnderlineIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    );
  }
});

Playground.test("Is a toolbar of toggle buttons with the group's variant and size", async ({ canvas }) => {
  const root = canvas.getByRole("toolbar", { name: "Text formatting" });
  await expect(root).toHaveAttribute("data-slot", "toggle-group");
  for (const item of canvas.getAllByRole("button")) {
    await expect(item).toHaveAttribute("data-slot", "toggle-group-item");
    await expect(item).toHaveAttribute("data-variant", "outline");
    await expect(item).toHaveAttribute("data-size", "default");
    await expect(item).toHaveAttribute("aria-pressed", "false");
  }
});

Playground.test("Several items can be on, and a click turns one off", async ({ args, canvas, userEvent }) => {
  const bold = canvas.getByRole("button", { name: "Toggle bold" });
  const italic = canvas.getByRole("button", { name: "Toggle italic" });

  await userEvent.click(bold);
  await expect(args.onValueChange).toHaveBeenLastCalledWith(["bold"]);

  await userEvent.click(italic);
  await expect(args.onValueChange).toHaveBeenLastCalledWith(["bold", "italic"]);
  await expect(bold).toHaveAttribute("data-state", "on");
  await expect(italic).toHaveAttribute("aria-pressed", "true");

  await userEvent.click(bold);
  await expect(args.onValueChange).toHaveBeenLastCalledWith(["italic"]);
  await expect(bold).toHaveAttribute("data-state", "off");
});

Playground.test("The group is one tab stop", async ({ canvas, userEvent }) => {
  await userEvent.tab();
  await expect(canvas.getByRole("button", { name: "Toggle bold" })).toHaveFocus();

  await userEvent.tab();
  for (const item of canvas.getAllByRole("button")) {
    await expect(item).not.toHaveFocus();
  }
});

Playground.test("Arrow keys move focus and wrap without changing the value", async ({ args, canvas, userEvent }) => {
  const [bold, italic, underline] = canvas.getAllByRole("button");
  await userEvent.tab();

  await userEvent.keyboard("{ArrowRight}");
  await expect(italic).toHaveFocus();
  await userEvent.keyboard("{ArrowDown}");
  await expect(underline).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  await expect(bold).toHaveFocus();
  await userEvent.keyboard("{ArrowLeft}");
  await expect(underline).toHaveFocus();
  await userEvent.keyboard("{ArrowUp}");
  await expect(italic).toHaveFocus();
  await expect(args.onValueChange).not.toHaveBeenCalled();
});

Playground.test("Home and End move focus to the first and last item", async ({ canvas, userEvent }) => {
  const [bold, , underline] = canvas.getAllByRole("button");
  await userEvent.tab();

  await userEvent.keyboard("{End}");
  await expect(underline).toHaveFocus();
  await userEvent.keyboard("{Home}");
  await expect(bold).toHaveFocus();
});

Playground.test("Space and Enter toggle the focused item", async ({ canvas, userEvent }) => {
  const bold = canvas.getByRole("button", { name: "Toggle bold" });
  await userEvent.tab();

  await userEvent.keyboard(" ");
  await expect(bold).toHaveAttribute("aria-pressed", "true");
  await userEvent.keyboard("{Enter}");
  await expect(bold).toHaveAttribute("aria-pressed", "false");
});

export const Outline = meta.story({
  args: {
    defaultValue: "all",
    onValueChange: fn(),
    type: "single",
    variant: "outline"
  },
  render(args) {
    return (
      <ToggleGroup {...args} aria-label="Calls">
        <ToggleGroupItem aria-label="Toggle all" value="all">
          All
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle missed" value="missed">
          Missed
        </ToggleGroupItem>
      </ToggleGroup>
    );
  }
});

Outline.test("Turning an item on turns the other one off", async ({ args, canvas, userEvent }) => {
  const all = canvas.getByRole("radio", { name: "Toggle all" });
  const missed = canvas.getByRole("radio", { name: "Toggle missed" });
  await expect(all).toBeChecked();

  await userEvent.click(missed);
  await expect(missed).toBeChecked();
  await expect(all).not.toBeChecked();
  await expect(args.onValueChange).toHaveBeenLastCalledWith("missed");
});

Outline.test("Clicking the item that is on clears the value", async ({ args, canvas, userEvent }) => {
  const all = canvas.getByRole("radio", { name: "Toggle all" });

  await userEvent.click(all);
  await expect(all).not.toBeChecked();
  await expect(args.onValueChange).toHaveBeenLastCalledWith("");
});

Outline.test("Joined items share one border and round only the outer corners", async ({ canvas }) => {
  const [first, last] = canvas.getAllByRole("radio");
  await expect(first.getBoundingClientRect().right).toBeCloseTo(last.getBoundingClientRect().left, 0);
  await expect(first).toHaveStyle({
    borderBottomLeftRadius: "4px",
    borderTopLeftRadius: "4px",
    borderTopRightRadius: "0px"
  });
  await expect(last).toHaveStyle({
    borderBottomRightRadius: "4px",
    borderLeftWidth: "0px",
    borderTopLeftRadius: "0px",
    borderTopRightRadius: "4px"
  });
});

export const Sizes = meta.story({
  render() {
    return (
      <div className="flex flex-col gap-4">
        {(["sm", "default", "lg"] as const).map((size) => (
          <ToggleGroup
            aria-label={`Position, ${size}`}
            defaultValue="top"
            key={size}
            size={size}
            type="single"
            variant="outline"
          >
            <ToggleGroupItem aria-label="Toggle top" value="top">
              Top
            </ToggleGroupItem>
            <ToggleGroupItem aria-label="Toggle bottom" value="bottom">
              Bottom
            </ToggleGroupItem>
            <ToggleGroupItem aria-label="Toggle left" value="left">
              Left
            </ToggleGroupItem>
            <ToggleGroupItem aria-label="Toggle right" value="right">
              Right
            </ToggleGroupItem>
          </ToggleGroup>
        ))}
      </div>
    );
  }
});

Sizes.test("Items take the size of their group", async ({ canvas }) => {
  const heights = canvas
    .getAllByRole("radio", { name: "Toggle top" })
    .map((item) => [item.dataset.size, item.getBoundingClientRect().height]);
  await expect(heights).toEqual([
    ["sm", 28],
    ["default", 32],
    ["lg", 36]
  ]);
});

export const Spacing = meta.story({
  args: {
    defaultValue: "top",
    size: "sm",
    spacing: 2,
    type: "single",
    variant: "outline"
  },
  render(args) {
    return (
      <ToggleGroup {...args} aria-label="Position">
        <ToggleGroupItem aria-label="Toggle top" value="top">
          Top
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle bottom" value="bottom">
          Bottom
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle left" value="left">
          Left
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle right" value="right">
          Right
        </ToggleGroupItem>
      </ToggleGroup>
    );
  }
});

Spacing.test("Items are separated and each keeps all its corners", async ({ canvas }) => {
  const [first, second] = canvas.getAllByRole("radio");
  await expect(second.getBoundingClientRect().left - first.getBoundingClientRect().right).toBeCloseTo(8, 0);
  await expect(first).toHaveAttribute("data-spacing", "2");
  await expect(first).toHaveStyle({ borderRadius: "4px" });
});

export const Vertical = meta.story({
  args: {
    defaultValue: ["bold", "italic"],
    orientation: "vertical",
    spacing: 1,
    type: "multiple"
  },
  render(args) {
    return (
      <ToggleGroup {...args} aria-label="Text formatting">
        <ToggleGroupItem aria-label="Toggle bold" value="bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle italic" value="italic">
          <ItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle underline" value="underline">
          <UnderlineIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    );
  }
});

Vertical.test("Items are stacked", async ({ canvas }) => {
  const [first, second] = canvas.getAllByRole("button");
  await expect(canvas.getByRole("toolbar")).toHaveAttribute("data-orientation", "vertical");
  await expect(second.getBoundingClientRect().top).toBeGreaterThanOrEqual(first.getBoundingClientRect().bottom);
});

Vertical.test("Default values are on at the first render", async ({ canvas }) => {
  await expect(canvas.getByRole("button", { name: "Toggle bold" })).toHaveAttribute("data-state", "on");
  await expect(canvas.getByRole("button", { name: "Toggle italic" })).toHaveAttribute("data-state", "on");
  await expect(canvas.getByRole("button", { name: "Toggle underline" })).toHaveAttribute("data-state", "off");
});

export const IconWithText = meta.story({
  args: {
    defaultValue: "list",
    type: "single",
    variant: "outline"
  },
  render(args) {
    return (
      <ToggleGroup {...args} aria-label="View">
        <ToggleGroupItem value="list">
          <ListIcon data-icon="inline-start" />
          List
        </ToggleGroupItem>
        <ToggleGroupItem value="grid">
          <LayoutGridIcon data-icon="inline-start" />
          Grid
        </ToggleGroupItem>
      </ToggleGroup>
    );
  }
});

IconWithText.test("The padding is smaller on the icon's side", async ({ canvas }) => {
  await expect(canvas.getByRole("radio", { name: "List" })).toHaveStyle({ paddingLeft: "6px", paddingRight: "8px" });
});

export const Disabled = meta.story({
  args: {
    disabled: true,
    type: "multiple"
  },
  render(args) {
    return (
      <ToggleGroup {...args} aria-label="Text formatting">
        <ToggleGroupItem aria-label="Toggle bold" value="bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle italic" value="italic">
          <ItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Toggle underline" value="underline">
          <UnderlineIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    );
  }
});

Disabled.test("Every item is disabled", async ({ canvas }) => {
  for (const item of canvas.getAllByRole("button")) {
    await expect(item).toBeDisabled();
    await expect(item).toHaveStyle({ opacity: "0.5", pointerEvents: "none" });
  }
});

export const DisabledItem = meta.story({
  args: {
    defaultValue: "day",
    type: "single",
    variant: "outline"
  },
  render(args) {
    return (
      <ToggleGroup {...args} aria-label="Time range">
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem disabled value="week">
          Week
        </ToggleGroupItem>
        <ToggleGroupItem value="month">Month</ToggleGroupItem>
      </ToggleGroup>
    );
  }
});

DisabledItem.test("Arrow keys skip the disabled item", async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("radio", { name: "Week" })).toBeDisabled();

  await userEvent.tab();
  await expect(canvas.getByRole("radio", { name: "Day" })).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  await expect(canvas.getByRole("radio", { name: "Month" })).toHaveFocus();
});

export const FontWeightSelector = meta.story({
  render() {
    const [fontWeight, setFontWeight] = React.useState("normal");

    return (
      <Field className="max-w-xs">
        <FieldLabel id="font-weight-label">Font Weight</FieldLabel>
        <ToggleGroup
          aria-labelledby="font-weight-label"
          onValueChange={(value) => {
            if (value) setFontWeight(value);
          }}
          size="lg"
          spacing={2}
          type="single"
          value={fontWeight}
          variant="outline"
        >
          <ToggleGroupItem
            aria-label="Light"
            className="flex size-16 flex-col items-center justify-center"
            value="light"
          >
            <span className="text-body-xl leading-none font-light">Aa</span>
            <span className="text-small">Light</span>
          </ToggleGroupItem>
          <ToggleGroupItem
            aria-label="Normal"
            className="flex size-16 flex-col items-center justify-center"
            value="normal"
          >
            <span className="text-body-xl leading-none font-normal">Aa</span>
            <span className="text-small">Normal</span>
          </ToggleGroupItem>
          <ToggleGroupItem
            aria-label="Medium"
            className="flex size-16 flex-col items-center justify-center"
            value="medium"
          >
            <span className="text-body-xl leading-none font-medium">Aa</span>
            <span className="text-small">Medium</span>
          </ToggleGroupItem>
          <ToggleGroupItem aria-label="Bold" className="flex size-16 flex-col items-center justify-center" value="bold">
            <span className="text-body-xl leading-none font-bold">Aa</span>
            <span className="text-small">Bold</span>
          </ToggleGroupItem>
        </ToggleGroup>
        <FieldDescription>
          Use <code className="text-code">font-{fontWeight}</code> to set the font weight.
        </FieldDescription>
      </Field>
    );
  }
});

FontWeightSelector.test("The description follows the controlled value", async ({ canvas, userEvent }) => {
  await expect(canvas.getByText("font-normal")).toBeVisible();

  await userEvent.click(canvas.getByRole("radio", { name: "Bold" }));
  await expect(canvas.getByText("font-bold")).toBeVisible();
  await expect(canvas.getByRole("radio", { name: "Bold" })).toBeChecked();
});

FontWeightSelector.test("Clicking the item that is on keeps it on", async ({ canvas, userEvent }) => {
  const normal = canvas.getByRole("radio", { name: "Normal" });

  await userEvent.click(normal);
  await expect(normal).toBeChecked();
  await expect(canvas.getByText("font-normal")).toBeVisible();
});

FontWeightSelector.test("Each sample shows its weight", async ({ canvas }) => {
  const weights = canvas.getAllByText("Aa").map((sample) => getComputedStyle(sample).fontWeight);
  await expect(weights).toEqual(["300", "400", "500", "700"]);
});

export const RightToLeft = meta.story({
  args: {
    defaultValue: "list",
    dir: "rtl",
    type: "single",
    variant: "outline"
  },
  render(args) {
    return (
      <ToggleGroup {...args} aria-label="طريقة العرض" lang="ar">
        <ToggleGroupItem aria-label="قائمة" value="list">
          قائمة
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="شبكة" value="grid">
          شبكة
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="بطاقات" value="cards">
          بطاقات
        </ToggleGroupItem>
      </ToggleGroup>
    );
  }
});

RightToLeft.test("The first item is on the right with the outer corners and border", async ({ canvas }) => {
  const [first, second, third] = canvas.getAllByRole("radio");
  await expect(first.getBoundingClientRect().left).toBeGreaterThan(third.getBoundingClientRect().left);
  await expect(first).toHaveStyle({
    borderRightWidth: "1px",
    borderTopLeftRadius: "0px",
    borderTopRightRadius: "4px"
  });
  await expect(second).toHaveStyle({ borderLeftWidth: "1px", borderRightWidth: "0px" });
  await expect(third).toHaveStyle({ borderTopLeftRadius: "4px", borderTopRightRadius: "0px" });
});

RightToLeft.test("Arrow Left moves focus to the next item", async ({ canvas, userEvent }) => {
  const [first, second] = canvas.getAllByRole("radio");
  await userEvent.tab();
  await expect(first).toHaveFocus();

  await userEvent.keyboard("{ArrowLeft}");
  await expect(second).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  await expect(first).toHaveFocus();
});
