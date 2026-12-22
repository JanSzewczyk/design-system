import { expect, fn } from "storybook/test";

import preview from "~/.storybook/preview";
import { Button } from "~/components/button";

import { ColorSwatch } from "./index";

const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6"];

const meta = preview.meta({
  argTypes: {
    asChild: { control: "boolean" },
    color: { control: "color" },
    disabled: { control: "boolean" },
    size: { control: "select", options: ["sm", "default", "lg"] },
    withoutTransparency: { control: "boolean" }
  },
  component: ColorSwatch,
  tags: ["new", "!autodocs"],
  title: "Components/Color Swatch"
});

export const Playground = meta.story({
  args: {
    color: "#3b82f6",
    disabled: false,
    size: "default",
    withoutTransparency: false
  },
  argTypes: {
    asChild: { control: false }
  },
  render(args) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <ColorSwatch {...args} />
          <span className="text-sm font-medium">Primary Blue</span>
        </div>
        <div className="flex items-center gap-3">
          <ColorSwatch color="#ef4444" size="sm" />
          <ColorSwatch color="#ef4444" size="default" />
          <ColorSwatch color="#ef4444" size="lg" />
          <span className="text-sm font-medium">Different Sizes</span>
        </div>
        <div className="flex items-center gap-3">
          <ColorSwatch color="rgba(59, 130, 246, 0.5)" />
          <span className="text-sm font-medium">Semi-transparent Blue</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium">Color Palette</span>
          <div className="flex gap-2">
            <ColorSwatch color="#ef4444" />
            <ColorSwatch color="#f97316" />
            <ColorSwatch color="#eab308" />
            <ColorSwatch color="#22c55e" />
            <ColorSwatch color="#3b82f6" />
            <ColorSwatch color="#8b5cf6" />
            <ColorSwatch color="#ec4899" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ColorSwatch color="#ef4444" disabled />
          <span className="text-sm font-medium">Disabled</span>
        </div>
      </div>
    );
  }
});

Playground.test("Is an image named after its colour", async ({ canvas }) => {
  // The first swatch is the one the controls drive; the palette below repeats its colour.
  const [swatch] = canvas.getAllByRole("img");
  await expect(swatch).toHaveAccessibleName("Color swatch: #3b82f6");
  await expect(swatch).toHaveAttribute("data-slot", "color-swatch");
  await expect(swatch).toHaveStyle({ backgroundColor: "rgb(59, 130, 246)" });
});

export const Sizes = meta.story({
  render() {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Small (sm)</span>
          <div className="flex gap-2">
            {colors.map((color) => (
              <ColorSwatch color={color} key={color} size="sm" />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Default</span>
          <div className="flex gap-2">
            {colors.map((color) => (
              <ColorSwatch color={color} key={color} size="default" />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Large (lg)</span>
          <div className="flex gap-2">
            {colors.map((color) => (
              <ColorSwatch color={color} key={color} size="lg" />
            ))}
          </div>
        </div>
      </div>
    );
  }
});

Sizes.test("Renders each size at its own width and height", async ({ canvas }) => {
  const [small, medium, large] = canvas.getAllByRole("img", { name: "Color swatch: #ef4444" });
  await expect(small).toHaveAttribute("data-size", "sm");
  await expect(small).toHaveStyle({ height: "24px", width: "24px" });
  await expect(medium).toHaveAttribute("data-size", "default");
  await expect(medium).toHaveStyle({ height: "32px", width: "32px" });
  await expect(large).toHaveAttribute("data-size", "lg");
  await expect(large).toHaveStyle({ height: "48px", width: "48px" });
});

export const Transparency = meta.story({
  render() {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Alpha Transparency</span>
          <div className="flex gap-2">
            <ColorSwatch color="rgba(59, 130, 246, 1)" />
            <ColorSwatch color="rgba(59, 130, 246, 0.8)" />
            <ColorSwatch color="rgba(59, 130, 246, 0.6)" />
            <ColorSwatch color="rgba(59, 130, 246, 0.4)" />
            <ColorSwatch color="rgba(59, 130, 246, 0.2)" />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">HSLA Colors</span>
          <div className="flex gap-2">
            <ColorSwatch color="hsla(220, 91%, 60%, 1)" />
            <ColorSwatch color="hsla(220, 91%, 60%, 0.75)" />
            <ColorSwatch color="hsla(220, 91%, 60%, 0.5)" />
            <ColorSwatch color="hsla(220, 91%, 60%, 0.25)" />
            <ColorSwatch color="hsla(220, 91%, 60%, 0.1)" />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Without Transparency Pattern</span>
          <div className="flex gap-2">
            <ColorSwatch color="rgba(239, 68, 68, 0.8)" withoutTransparency />
            <ColorSwatch color="rgba(34, 197, 94, 0.6)" withoutTransparency />
            <ColorSwatch color="rgba(139, 92, 246, 0.4)" withoutTransparency />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">With Transparency Pattern (Default)</span>
          <div className="flex gap-2">
            <ColorSwatch color="rgba(239, 68, 68, 0.8)" />
            <ColorSwatch color="rgba(34, 197, 94, 0.6)" />
            <ColorSwatch color="rgba(139, 92, 246, 0.4)" />
          </div>
        </div>
      </div>
    );
  }
});

Transparency.test("withoutTransparency removes the checkerboard and keeps the alpha", async ({ canvas }) => {
  const [without, withPattern] = canvas.getAllByRole("img", { name: "Color swatch: rgba(239, 68, 68, 0.8)" });
  await expect(getComputedStyle(withPattern).backgroundImage).toContain("repeating-conic-gradient");
  await expect(without).toHaveStyle({ backgroundColor: "rgba(239, 68, 68, 0.8)", backgroundImage: "none" });
});

export const ColorFormats = meta.story({
  render() {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <ColorSwatch color="#ff5733" />
          <span className="text-muted-foreground text-sm">Hex: #ff5733</span>
        </div>
        <div className="flex items-center gap-4">
          <ColorSwatch color="rgb(59, 130, 246)" />
          <span className="text-muted-foreground text-sm">RGB: rgb(59, 130, 246)</span>
        </div>
        <div className="flex items-center gap-4">
          <ColorSwatch color="hsl(220, 90%, 56%)" />
          <span className="text-muted-foreground text-sm">HSL: hsl(220, 90%, 56%)</span>
        </div>
        <div className="flex items-center gap-4">
          <ColorSwatch color="oklch(0.637 0.237 25.331)" />
          <span className="text-muted-foreground text-sm">OKLCH: oklch(0.637 0.237 25.331)</span>
        </div>
        <div className="flex items-center gap-4">
          <ColorSwatch color="rebeccapurple" />
          <span className="text-muted-foreground text-sm">Named: rebeccapurple</span>
        </div>
      </div>
    );
  }
});

ColorFormats.test("Shows the colour of every format", async ({ canvas }) => {
  const shown = canvas.getAllByRole("img").map((swatch) => getComputedStyle(swatch).backgroundColor);
  await expect(shown).toEqual([
    "rgb(255, 87, 51)",
    "rgb(59, 130, 246)",
    "rgb(42, 109, 244)",
    "oklch(0.637 0.237 25.331)",
    "rgb(102, 51, 153)"
  ]);
});

export const NoColor = meta.story({
  render() {
    return (
      <div className="flex items-center gap-4">
        <ColorSwatch />
        <span className="text-muted-foreground text-sm">No color selected</span>
      </div>
    );
  }
});

NoColor.test("Says that no colour is selected", async ({ canvas }) => {
  await expect(canvas.getByRole("img", { name: "No color selected" })).toBeVisible();
});

NoColor.test("Draws the diagonal line in the light and the dark theme", async ({ canvas }) => {
  const swatch = canvas.getByRole("img");
  const root = document.documentElement;
  const wasDark = root.classList.contains("dark");
  try {
    root.classList.remove("dark");
    const light = getComputedStyle(swatch).backgroundImage;
    root.classList.add("dark");
    const dark = getComputedStyle(swatch).backgroundImage;
    await expect(light).toContain("linear-gradient");
    await expect(dark).toContain("linear-gradient");
    await expect(dark).not.toBe(light);
  } finally {
    root.classList.toggle("dark", wasDark);
  }
});

export const InvalidColor = meta.story({
  render() {
    return (
      <div className="flex items-center gap-4">
        <ColorSwatch color="not-a-color" />
        <span className="text-muted-foreground text-sm">Not a CSS color</span>
      </div>
    );
  }
});

InvalidColor.test("Has a transparent background", async ({ canvas }) => {
  await expect(canvas.getByRole("img", { name: "Color swatch: not-a-color" })).toHaveStyle({
    backgroundColor: "rgba(0, 0, 0, 0)",
    backgroundImage: "none"
  });
});

export const Disabled = meta.story({
  render() {
    return (
      <div className="flex items-center gap-4">
        <ColorSwatch color="#3b82f6" />
        <ColorSwatch color="#3b82f6" disabled />
      </div>
    );
  }
});

Disabled.test("Marks and dims only the disabled swatch", async ({ canvas }) => {
  const [enabled, disabled] = canvas.getAllByRole("img");
  await expect(enabled).not.toHaveAttribute("aria-disabled");
  await expect(enabled).not.toHaveAttribute("data-disabled");
  await expect(disabled).toHaveAttribute("aria-disabled", "true");
  await expect(disabled).toHaveAttribute("data-disabled", "");
  await expect(disabled).toHaveStyle({ opacity: "0.5", pointerEvents: "none" });
});

export const AsChild = meta.story({
  args: {
    onClick: fn()
  },
  render({ onClick }) {
    return (
      <ColorSwatch aria-label="Use blue" asChild color="#3b82f6" onClick={onClick} role="button">
        <Button size="icon" />
      </ColorSwatch>
    );
  }
});

AsChild.test("Styles the button and keeps it usable from the keyboard", async ({ args, canvas, userEvent }) => {
  const button = canvas.getByRole("button", { name: "Use blue" });
  await expect(button.tagName).toBe("BUTTON");
  await expect(button).toHaveAttribute("data-size", "icon");
  await expect(button).toHaveStyle({ backgroundColor: "rgb(59, 130, 246)" });
  await expect(getComputedStyle(button).borderTopColor).not.toBe("rgba(0, 0, 0, 0)");
  await userEvent.tab();
  await expect(button).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect(args.onClick).toHaveBeenCalledTimes(1);
});
