import { BoldIcon, BookmarkIcon, ItalicIcon, StarIcon, UnderlineIcon } from "lucide-react";
import * as React from "react";

import { expect, fn, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Toggle } from "./index";

const meta = preview.meta({
  args: {
    onPressedChange: fn()
  },
  argTypes: {
    pressed: { control: false },
    size: { control: "select", options: ["sm", "default", "lg"] },
    variant: { control: "select", options: ["default", "outline"] }
  },
  component: Toggle,
  tags: ["new", "!autodocs"],
  title: "Components/Toggle"
});

export const Playground = meta.story({
  args: {
    "aria-label": "Toggle bookmark",
    defaultPressed: false,
    disabled: false,
    size: "sm",
    variant: "outline"
  },
  render(args) {
    return (
      <Toggle {...args}>
        <BookmarkIcon className="group-data-[state=on]/toggle:fill-foreground" />
        Bookmark
      </Toggle>
    );
  }
});

Playground.test("Exposes its slot, variant and size as data attributes", async ({ canvas }) => {
  const toggle = canvas.getByRole("button", { name: "Toggle bookmark" });
  await expect(toggle).toHaveAttribute("data-slot", "toggle");
  await expect(toggle).toHaveAttribute("data-variant", "outline");
  await expect(toggle).toHaveAttribute("data-size", "sm");
});

Playground.test("Clicking toggles the state and reports it", async ({ args, canvas, userEvent }) => {
  const toggle = canvas.getByRole("button", { name: "Toggle bookmark" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(toggle).toHaveAttribute("data-state", "off");

  await userEvent.click(toggle);
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(toggle).toHaveAttribute("data-state", "on");
  await expect(args.onPressedChange).toHaveBeenLastCalledWith(true);

  await userEvent.click(toggle);
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(toggle).toHaveAttribute("data-state", "off");
  await expect(args.onPressedChange).toHaveBeenLastCalledWith(false);
});

Playground.test("Tab focuses the toggle, Space and Enter toggle it", async ({ canvas, userEvent }) => {
  const toggle = canvas.getByRole("button", { name: "Toggle bookmark" });
  await userEvent.tab();
  await expect(toggle).toHaveFocus();
  await userEvent.keyboard(" ");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await userEvent.keyboard("{Enter}");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
});

Playground.test("Keyboard focus shows a ring", async ({ canvas, userEvent }) => {
  const toggle = canvas.getByRole("button", { name: "Toggle bookmark" });
  await userEvent.tab();
  await waitFor(async () => {
    await expect(getComputedStyle(toggle).boxShadow).toContain("3px");
  });
});

Playground.test("The icon is filled while the toggle is on", async ({ canvas, userEvent }) => {
  const toggle = canvas.getByRole("button", { name: "Toggle bookmark" });
  const icon = toggle.querySelector("svg") as SVGSVGElement;
  await expect(getComputedStyle(icon).fill).toBe("none");
  await userEvent.click(toggle);
  await expect(getComputedStyle(icon).fill).toBe(getComputedStyle(toggle).color);
});

export const Outline = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle aria-label="Toggle italic" variant="outline">
        <ItalicIcon />
        Italic
      </Toggle>
      <Toggle aria-label="Toggle bold" variant="outline">
        <BoldIcon />
        Bold
      </Toggle>
    </div>
  )
});

Outline.test("Each toggle keeps its own state", async ({ canvas, userEvent }) => {
  const italic = canvas.getByRole("button", { name: "Toggle italic" });
  const bold = canvas.getByRole("button", { name: "Toggle bold" });
  await userEvent.click(italic);
  await expect(italic).toHaveAttribute("aria-pressed", "true");
  await expect(bold).toHaveAttribute("aria-pressed", "false");
});

export const WithText = meta.story({
  args: {
    "aria-label": "Toggle italic"
  },
  render(args) {
    return (
      <Toggle {...args}>
        <ItalicIcon />
        Italic
      </Toggle>
    );
  }
});

export const IconOnly = meta.story({
  args: {
    "aria-label": "Underline"
  },
  render(args) {
    return (
      <Toggle {...args}>
        <UnderlineIcon />
      </Toggle>
    );
  }
});

IconOnly.test("Takes its name from aria-label", async ({ canvas }) => {
  await expect(canvas.getByRole("button")).toHaveAccessibleName("Underline");
});

export const InlineIcon = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline">
        <StarIcon data-icon="inline-start" />
        Favourite
      </Toggle>
      <Toggle variant="outline">
        Favourite
        <StarIcon data-icon="inline-end" />
      </Toggle>
    </div>
  )
});

InlineIcon.test("The padding is tighter on the side of the icon", async ({ canvas }) => {
  const [start, end] = canvas.getAllByRole("button") as [HTMLElement, HTMLElement];
  const startStyle = getComputedStyle(start);
  const endStyle = getComputedStyle(end);
  await expect(Number.parseFloat(startStyle.paddingLeft)).toBeLessThan(Number.parseFloat(startStyle.paddingRight));
  await expect(Number.parseFloat(endStyle.paddingRight)).toBeLessThan(Number.parseFloat(endStyle.paddingLeft));
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle aria-label="Toggle small" size="sm" variant="outline">
        Small
      </Toggle>
      <Toggle aria-label="Toggle default" size="default" variant="outline">
        Default
      </Toggle>
      <Toggle aria-label="Toggle large" size="lg" variant="outline">
        Large
      </Toggle>
    </div>
  )
});

Sizes.test("Each size is taller than the one before", async ({ canvas }) => {
  const [small, regular, large] = canvas.getAllByRole("button") as [HTMLElement, HTMLElement, HTMLElement];
  await expect(small.offsetHeight).toBeLessThan(regular.offsetHeight);
  await expect(regular.offsetHeight).toBeLessThan(large.offsetHeight);
});

export const DefaultPressed = meta.story({
  args: {
    "aria-label": "Toggle italic",
    defaultPressed: true
  },
  render(args) {
    return (
      <Toggle {...args}>
        <ItalicIcon />
        Italic
      </Toggle>
    );
  }
});

DefaultPressed.test("Starts on and can be turned off", async ({ canvas, userEvent }) => {
  const toggle = canvas.getByRole("button", { name: "Toggle italic" });
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await userEvent.click(toggle);
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
});

export const Controlled = meta.story({
  render: function ControlledToggle() {
    const [following, setFollowing] = React.useState(false);

    return (
      <div className="flex flex-wrap items-center gap-2">
        <Toggle onPressedChange={setFollowing} pressed={following} variant="outline">
          <StarIcon className="group-data-[state=on]/toggle:fill-foreground" />
          Follow project
        </Toggle>
        <p className="text-mute" role="status">
          {following ? "You get an email about every change." : "You get no emails about this project."}
        </p>
      </div>
    );
  }
});

Controlled.test("The text follows the state of the toggle", async ({ canvas, userEvent }) => {
  const toggle = canvas.getByRole("button", { name: "Follow project" });
  await expect(canvas.getByRole("status")).toHaveTextContent("You get no emails about this project.");
  await userEvent.click(toggle);
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(canvas.getByRole("status")).toHaveTextContent("You get an email about every change.");
  await userEvent.click(toggle);
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(canvas.getByRole("status")).toHaveTextContent("You get no emails about this project.");
});

export const Disabled = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle aria-label="Toggle disabled" disabled>
        Disabled
      </Toggle>
      <Toggle aria-label="Toggle disabled outline" disabled variant="outline">
        Disabled
      </Toggle>
    </div>
  )
});

Disabled.test("Is disabled and marked with data-disabled", async ({ canvas }) => {
  for (const toggle of canvas.getAllByRole("button")) {
    await expect(toggle).toBeDisabled();
    await expect(toggle).toHaveAttribute("data-disabled");
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
  }
});

export const RightToLeft = meta.story({
  render: () => (
    <Toggle dir="rtl" lang="ar" size="sm" variant="outline">
      <BookmarkIcon className="group-aria-pressed/toggle:fill-foreground" />
      إشارة مرجعية
    </Toggle>
  )
});

RightToLeft.test("The icon sits to the right of the label and fills when on", async ({ canvas, userEvent }) => {
  const toggle = canvas.getByRole("button", { name: "إشارة مرجعية" });
  const icon = toggle.querySelector("svg") as SVGSVGElement;
  const box = toggle.getBoundingClientRect();
  await expect(icon.getBoundingClientRect().left).toBeGreaterThan(box.left + box.width / 2);
  await userEvent.click(toggle);
  await expect(getComputedStyle(icon).fill).toBe(getComputedStyle(toggle).color);
});
