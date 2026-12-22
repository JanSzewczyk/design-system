import { expect } from "storybook/test";
import preview from "~/.storybook/preview";
import { Separator } from "./index";

const meta = preview.meta({
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] } },
  component: Separator,
  tags: ["new", "!autodocs"],
  title: "Components/Separator"
});

export const Playground = meta.story({
  args: {
    decorative: false,
    orientation: "horizontal"
  },
  render(args) {
    return (
      <div className="flex max-w-sm flex-col gap-4 text-sm">
        <div className="flex flex-col gap-1.5">
          <div className="leading-none font-medium">shadcn/ui</div>
          <div className="text-muted-foreground">The Foundation for your Design System</div>
        </div>
        <Separator {...args} />
        <div>A set of beautifully designed components that you can customize, extend, and build on.</div>
      </div>
    );
  }
});

Playground.test("The line is a one pixel high separator across the full width", async ({ canvas }) => {
  const separator = canvas.getByRole("separator");
  await expect(separator).toHaveAttribute("data-slot", "separator");
  await expect(separator).toHaveAttribute("data-orientation", "horizontal");
  await expect(separator).not.toHaveAttribute("aria-orientation");
  await expect(separator.offsetHeight).toBe(1);
  await expect(separator.offsetWidth).toBe(separator.parentElement?.clientWidth);
});

export const Vertical = meta.story({
  args: { orientation: "vertical" },
  render(args) {
    return (
      <div className="flex h-5 items-center gap-4 text-sm">
        <div>Blog</div>
        <Separator {...args} />
        <div>Docs</div>
        <Separator {...args} />
        <div>Source</div>
      </div>
    );
  }
});

Vertical.test("Each line is a one pixel wide separator as high as its row", async ({ canvas }) => {
  const separators = canvas.getAllByRole("separator");
  await expect(separators).toHaveLength(2);
  for (const separator of separators) {
    await expect(separator).toHaveAttribute("aria-orientation", "vertical");
    await expect(separator).toHaveAttribute("data-orientation", "vertical");
    await expect(separator.offsetWidth).toBe(1);
    await expect(separator.offsetHeight).toBe(separator.parentElement?.clientHeight);
  }
});

export const Menu = meta.story({
  render() {
    return (
      <div className="flex items-center gap-2 text-sm md:gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-medium">Settings</span>
          <span className="text-muted-foreground text-xs">Manage preferences</span>
        </div>
        <Separator orientation="vertical" />
        <div className="flex flex-col gap-1">
          <span className="font-medium">Account</span>
          <span className="text-muted-foreground text-xs">Profile & security</span>
        </div>
        <Separator className="hidden md:block" orientation="vertical" />
        <div className="hidden flex-col gap-1 md:flex">
          <span className="font-medium">Help</span>
          <span className="text-muted-foreground text-xs">Support & docs</span>
        </div>
      </div>
    );
  }
});

export const List = meta.story({
  render() {
    return (
      <div className="flex w-full max-w-sm flex-col gap-2 text-sm">
        <dl className="flex items-center justify-between">
          <dt>Item 1</dt>
          <dd className="text-muted-foreground">Value 1</dd>
        </dl>
        <Separator />
        <dl className="flex items-center justify-between">
          <dt>Item 2</dt>
          <dd className="text-muted-foreground">Value 2</dd>
        </dl>
        <Separator />
        <dl className="flex items-center justify-between">
          <dt>Item 3</dt>
          <dd className="text-muted-foreground">Value 3</dd>
        </dl>
      </div>
    );
  }
});

export const Decorative = meta.story({
  args: { decorative: true },
  render(args) {
    return (
      <div className="flex max-w-sm flex-col gap-4 text-sm">
        <h3 className="font-medium">Billing address</h3>
        <Separator {...args} />
        <p className="text-muted-foreground">100 Market St, San Francisco</p>
      </div>
    );
  }
});

Decorative.test("The line is visible but hidden from assistive technology", async ({ canvas }) => {
  await expect(canvas.queryByRole("separator")).not.toBeInTheDocument();
  await expect(canvas.getByRole("none")).toBeVisible();
});

export const RightToLeft = meta.story({
  render() {
    return (
      <div className="flex max-w-sm flex-col gap-4 text-sm" dir="rtl">
        <div className="flex flex-col gap-1.5">
          <div className="leading-none font-medium">shadcn/ui</div>
          <div className="text-muted-foreground">الأساس لنظام التصميم الخاص بك</div>
        </div>
        <Separator />
        <div>مجموعة من المكونات المصممة بشكل جميل يمكنك تخصيصها وتوسيعها والبناء عليها.</div>
      </div>
    );
  }
});
