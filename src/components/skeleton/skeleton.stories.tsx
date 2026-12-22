import { expect } from "storybook/test";
import preview from "~/.storybook/preview";
import { Card, CardContent, CardHeader } from "~/components/card";
import { Skeleton } from "./index";

const meta = preview.meta({
  argTypes: {
    className: {
      control: "text"
    }
  },
  component: Skeleton,
  tags: ["new", "!autodocs"],
  title: "Components/Skeleton"
});

export const Playground = meta.story({
  args: {
    "aria-hidden": true,
    className: "h-12 w-12 rounded-full"
  },
  render(args) {
    return (
      <div className="flex items-center gap-4">
        <Skeleton {...args} />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
        </div>
      </div>
    );
  }
});

Playground.test("Every block has the data-slot", async ({ canvasElement }) => {
  await expect(canvasElement.querySelectorAll("[data-slot=skeleton]")).toHaveLength(3);
});

Playground.test("A radius in className replaces the default one", async ({ canvasElement }) => {
  const [circle, line] = canvasElement.querySelectorAll("[data-slot=skeleton]");
  await expect(circle).toHaveClass("rounded-full");
  await expect(circle).not.toHaveClass("rounded");
  await expect(line).toHaveClass("rounded");
});

Playground.test("HTML props reach the element", async ({ canvasElement }) => {
  await expect(canvasElement.querySelector("[data-slot=skeleton]")).toHaveAttribute("aria-hidden", "true");
});

export const AvatarWithText = meta.story({
  render() {
    return (
      <div className="flex w-fit items-center gap-4">
        <Skeleton className="size-10 shrink-0 rounded-full" />
        <div className="grid gap-2">
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-4 w-[100px]" />
        </div>
      </div>
    );
  }
});

AvatarWithText.test("Shows a block for the avatar and each line", async ({ canvasElement }) => {
  await expect(canvasElement.querySelectorAll("[data-slot=skeleton]")).toHaveLength(3);
});

export const InCard = meta.story({
  render() {
    return (
      <Card className="w-full max-w-xs">
        <CardHeader>
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent>
          <Skeleton className="aspect-video w-full" />
        </CardContent>
      </Card>
    );
  }
});

InCard.test("Shows blocks in the card's header and content", async ({ canvasElement }) => {
  await expect(canvasElement.querySelectorAll("[data-slot=card-header] [data-slot=skeleton]")).toHaveLength(2);
  await expect(canvasElement.querySelectorAll("[data-slot=card-content] [data-slot=skeleton]")).toHaveLength(1);
});

export const Text = meta.story({
  render() {
    return (
      <div className="flex w-full max-w-xs flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    );
  }
});

Text.test("Shows a block for each line", async ({ canvasElement }) => {
  await expect(canvasElement.querySelectorAll("[data-slot=skeleton]")).toHaveLength(3);
});

export const Form = meta.story({
  render() {
    return (
      <div className="flex w-full max-w-xs flex-col gap-7">
        <div className="flex flex-col gap-3">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-8 w-full" />
        </div>
        <div className="flex flex-col gap-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-full" />
        </div>
        <Skeleton className="h-8 w-24" />
      </div>
    );
  }
});

Form.test("Shows blocks for two labelled fields and a button", async ({ canvasElement }) => {
  await expect(canvasElement.querySelectorAll("[data-slot=skeleton]")).toHaveLength(5);
});

export const Table = meta.story({
  render() {
    return (
      <div className="flex w-full max-w-sm flex-col gap-2">
        {[1, 2, 3, 4, 5].map((row) => (
          <div className="flex gap-4" key={row}>
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20" />
          </div>
        ))}
      </div>
    );
  }
});

Table.test("Shows five rows of three cells", async ({ canvasElement }) => {
  await expect(canvasElement.querySelectorAll("[data-slot=skeleton]")).toHaveLength(15);
});

export const RightToLeft = meta.story({
  render() {
    return (
      <div className="flex items-center gap-4" dir="rtl">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
        </div>
      </div>
    );
  }
});

RightToLeft.test("The circle is on the right of the lines", async ({ canvasElement }) => {
  const [circle, line] = canvasElement.querySelectorAll("[data-slot=skeleton]");
  await expect(circle.getBoundingClientRect().left).toBeGreaterThan(line.getBoundingClientRect().right);
});
