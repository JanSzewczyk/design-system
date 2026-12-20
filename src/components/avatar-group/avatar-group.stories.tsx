import { BellIcon, HeartIcon, MessageCircleIcon, SettingsIcon, StarIcon, UserIcon } from "lucide-react";
import { expect } from "storybook/test";
import preview from "~/.storybook/preview";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/avatar";

import { AvatarGroup } from "./index";

const avatars = [
  { fallback: "CN", name: "shadcn", src: "https://github.com/shadcn.png" },
  { fallback: "EN", name: "Ethan Niser", src: "https://github.com/ethanniser.png" },
  { fallback: "GR", name: "Guillermo Rauch", src: "https://github.com/rauchg.png" },
  { fallback: "LR", name: "Lee Robinson", src: "https://github.com/leerob.png" },
  { fallback: "ER", name: "Evil Rabbit", src: "https://github.com/evilrabbit.png" },
  { fallback: "TN", name: "Tim Neutkens", src: "https://github.com/timneutkens.png" },
  { fallback: "DO", name: "Delba de Oliveira", src: "https://github.com/delbaoliveira.png" },
  { fallback: "SD", name: "Shu Ding", src: "https://github.com/shuding.png" }
];

const iconData = [
  { color: "bg-primary text-primary-foreground", icon: UserIcon },
  { color: "bg-error text-error-foreground", icon: HeartIcon },
  { color: "bg-warning text-warning-foreground", icon: StarIcon },
  { color: "bg-success text-success-foreground", icon: MessageCircleIcon },
  { color: "bg-secondary text-secondary-foreground", icon: SettingsIcon },
  { color: "bg-accent text-accent-foreground", icon: BellIcon }
];

// Called as a function, not rendered as a component: AvatarGroup reads its direct children.
function avatarItems(count = avatars.length) {
  return avatars.slice(0, count).map((avatar) => (
    <Avatar key={avatar.name}>
      <AvatarImage alt={avatar.name} src={avatar.src} />
      <AvatarFallback>{avatar.fallback}</AvatarFallback>
    </Avatar>
  ));
}

const meta = preview.meta({
  argTypes: {
    dir: { control: "inline-radio", options: ["ltr", "rtl"] },
    max: { control: "number" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    reverse: { control: "boolean" },
    size: { control: "number" }
  },
  component: AvatarGroup,
  tags: ["new", "!autodocs"],
  title: "Components/Avatar Group"
});

export const Playground = meta.story({
  render(args) {
    return (
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Avatar Group</h3>
          <AvatarGroup {...args}>{avatarItems(4)}</AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Avatar Group with overflow (max 4)</h3>
          <AvatarGroup {...args} max={4}>
            {avatarItems(6)}
          </AvatarGroup>
        </div>
      </div>
    );
  }
});

Playground.test("Marks the root with its data-slot and orientation", async ({ canvasElement }) => {
  const groups = canvasElement.querySelectorAll('[data-slot="avatar-group"]');
  await expect(groups).toHaveLength(2);
  await expect(groups[0]).toHaveAttribute("data-orientation", "horizontal");
});

Playground.test("Shows every avatar when max is not set", async ({ canvasElement }) => {
  const group = canvasElement.querySelectorAll('[data-slot="avatar-group"]')[0];
  await expect(group?.querySelectorAll('[data-slot="avatar-group-item"]')).toHaveLength(4);
  await expect(group).not.toHaveTextContent("+");
});

Playground.test("Renders max items, the last one being the overflow count", async ({ canvas, canvasElement }) => {
  const group = canvasElement.querySelectorAll('[data-slot="avatar-group"]')[1];
  await expect(group?.querySelectorAll('[data-slot="avatar-group-item"]')).toHaveLength(4);
  await expect(canvas.getByText("+3")).toBeVisible();
});

Playground.test("Sizes every item from the size prop", async ({ canvasElement }) => {
  const item = canvasElement.querySelector('[data-slot="avatar-group"] [data-slot="avatar-group-item"]');
  await expect(item).toHaveStyle({ height: "40px", width: "40px" });
});

export const Truncation = meta.story({
  render() {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Max 3 items</h3>
          <AvatarGroup max={3}>{avatarItems()}</AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Max 5 items</h3>
          <AvatarGroup max={5}>{avatarItems()}</AvatarGroup>
        </div>
      </div>
    );
  }
});

Truncation.test("Counts the hidden items for each max", async ({ canvas }) => {
  await expect(canvas.getByText("+6")).toBeVisible();
  await expect(canvas.getByText("+4")).toBeVisible();
});

export const MaxEdgeCases = meta.story({
  render() {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Max 0 shows every item</h3>
          <AvatarGroup max={0}>{avatarItems(5)}</AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Negative max shows every item</h3>
          <AvatarGroup max={-1}>{avatarItems(5)}</AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Fractional max rounds down (2.5 → 2)</h3>
          <AvatarGroup max={2.5}>{avatarItems(5)}</AvatarGroup>
        </div>
      </div>
    );
  }
});

MaxEdgeCases.test("Shows every item for a max below 1 and no overflow text", async ({ canvasElement }) => {
  const groups = canvasElement.querySelectorAll('[data-slot="avatar-group"]');
  await expect(groups[0]?.querySelectorAll('[data-slot="avatar-group-item"]')).toHaveLength(5);
  await expect(groups[0]).not.toHaveTextContent("0");
  await expect(groups[1]?.querySelectorAll('[data-slot="avatar-group-item"]')).toHaveLength(5);
  await expect(groups[1]).not.toHaveTextContent("+");
});

MaxEdgeCases.test(
  "Rounds a fractional max down so the overflow count matches the hidden items",
  async ({ canvas, canvasElement }) => {
    const group = canvasElement.querySelectorAll('[data-slot="avatar-group"]')[2];
    await expect(group?.querySelectorAll('[data-slot="avatar-group-item"]')).toHaveLength(2);
    await expect(canvas.getByText("+4")).toBeVisible();
  }
);

export const Rtl = meta.story({
  render() {
    return (
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">RTL</h3>
          <AvatarGroup dir="rtl">{avatarItems(4)}</AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Reverse RTL</h3>
          <AvatarGroup dir="rtl" reverse>
            {avatarItems(4)}
          </AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Vertical RTL</h3>
          <div className="flex justify-center">
            <AvatarGroup dir="rtl" orientation="vertical">
              {avatarItems(4)}
            </AvatarGroup>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Vertical reverse RTL</h3>
          <div className="flex justify-center">
            <AvatarGroup dir="rtl" orientation="vertical" reverse>
              {avatarItems(4)}
            </AvatarGroup>
          </div>
        </div>
        <div className="flex flex-col gap-3" dir="rtl">
          <h3 className="text-sm font-medium">Inside a right-to-left page</h3>
          <AvatarGroup dir="rtl">{avatarItems(4)}</AvatarGroup>
        </div>
        <div className="flex flex-col gap-3" dir="rtl">
          <h3 className="text-sm font-medium">Inside a right-to-left page, ltr stacking</h3>
          <AvatarGroup>{avatarItems(4)}</AvatarGroup>
        </div>
      </div>
    );
  }
});

Rtl.test("Reverses the stacking order for rtl and keeps vertical groups vertical", async ({ canvasElement }) => {
  const groups = canvasElement.querySelectorAll('[data-slot="avatar-group"]');
  await expect(groups[0]).toHaveClass("flex-row-reverse");
  await expect(groups[2]).toHaveAttribute("data-orientation", "vertical");
  await expect(groups[2]).toHaveClass("flex-col-reverse");
});

Rtl.test("Stacking follows dir, not the surrounding text direction", async ({ canvasElement }) => {
  const groups = canvasElement.querySelectorAll('[data-slot="avatar-group"]');
  const firstLeft = (group?: Element) =>
    group?.querySelector('[data-slot="avatar-group-item"]')?.getBoundingClientRect().left ?? 0;
  const lastLeft = (group?: Element) => {
    const items = group?.querySelectorAll('[data-slot="avatar-group-item"]');
    return items?.[items.length - 1]?.getBoundingClientRect().left ?? 0;
  };
  // rtl inside an rtl page: the first item is the rightmost one
  await expect(firstLeft(groups[4])).toBeGreaterThan(lastLeft(groups[4]));
  // ltr inside an rtl page: the first item is the leftmost one
  await expect(firstLeft(groups[5])).toBeLessThan(lastLeft(groups[5]));
});

function iconTiles({ count = iconData.length, size = "size-10", iconSize = 16 } = {}) {
  return iconData.slice(0, count).map((item) => {
    const Icon = item.icon;
    return (
      <div className={`flex ${size} items-center justify-center rounded ${item.color}`} key={item.color}>
        <Icon size={iconSize} />
      </div>
    );
  });
}

export const Icons = meta.story({
  render() {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Icon Group</h3>
          <AvatarGroup>{iconTiles({ count: 4 })}</AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Icon Group with Truncation</h3>
          <AvatarGroup max={3}>{iconTiles()}</AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Reverse Icon Group</h3>
          <AvatarGroup reverse>{iconTiles({ count: 4 })}</AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Reverse with Truncation</h3>
          <AvatarGroup max={3} reverse>
            {iconTiles()}
          </AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Vertical Icon Group</h3>
          <div className="flex justify-center">
            <AvatarGroup orientation="vertical" size={32}>
              {iconTiles({ count: 4, iconSize: 14, size: "size-8" })}
            </AvatarGroup>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Vertical Reverse Icon Group</h3>
          <div className="flex justify-center">
            <AvatarGroup orientation="vertical" reverse size={32}>
              {iconTiles({ count: 4, iconSize: 14, size: "size-8" })}
            </AvatarGroup>
          </div>
        </div>
      </div>
    );
  }
});

Icons.test("Masks every item but the first and sizes vertical groups from size", async ({ canvasElement }) => {
  const groups = canvasElement.querySelectorAll('[data-slot="avatar-group"]');
  const items = groups[0]?.querySelectorAll('[data-slot="avatar-group-item"]');
  await expect(items).toHaveLength(4);
  await expect((items?.[0] as HTMLElement).style.maskImage).toBe("");
  await expect((items?.[1] as HTMLElement).style.maskImage).toContain("linear-gradient(to right, transparent 6px");
  // The cut is the 4px overlap plus a 2px gap whatever the size, so small items keep a visible line.
  const verticalItem = groups[4]?.querySelectorAll('[data-slot="avatar-group-item"]')[1] as HTMLElement;
  await expect(verticalItem.style.maskImage).toContain("transparent 6px");
  await expect(groups[4]).toHaveAttribute("data-orientation", "vertical");
  await expect(groups[4]?.querySelector('[data-slot="avatar-group-item"]')).toHaveStyle({ width: "32px" });
});

Icons.test("Truncates plain elements with the overflow count", async ({ canvas }) => {
  await expect(canvas.getAllByText("+4")).toHaveLength(2);
});

export const CustomOverflow = meta.story({
  render() {
    return (
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Default Overflow</h3>
          <AvatarGroup max={4}>{avatarItems()}</AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Custom Overflow with Badge</h3>
          <AvatarGroup
            max={4}
            renderOverflow={(count) => (
              <div className="border-primary bg-primary/10 text-primary flex size-full items-center justify-center rounded border-2 border-dashed text-xs font-semibold">
                {count}+
              </div>
            )}
          >
            {avatarItems()}
          </AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Custom Overflow with Solid Fill</h3>
          <AvatarGroup
            max={3}
            renderOverflow={(count) => (
              <div className="bg-primary text-primary-foreground flex size-full items-center justify-center rounded text-xs font-bold">
                +{count}
              </div>
            )}
          >
            {avatarItems()}
          </AvatarGroup>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Custom Overflow with Text</h3>
          <AvatarGroup max={2} renderOverflow={(count) => `${count}+`}>
            {avatarItems()}
          </AvatarGroup>
        </div>
      </div>
    );
  }
});

CustomOverflow.test("Renders renderOverflow in place of the default count", async ({ canvas }) => {
  await expect(canvas.getByText("5+")).toBeVisible();
  await expect(canvas.getByText("+6")).toBeVisible();
  await expect(canvas.getByText("+5")).toBeVisible();
});

CustomOverflow.test("Wraps text returned by renderOverflow in the default overflow item", async ({ canvas }) => {
  const overflow = canvas.getByText("7+");
  await expect(overflow).toBeVisible();
  await expect(overflow).toHaveClass("bg-muted");
});

export const AsChild = meta.story({
  render() {
    return (
      <AvatarGroup asChild>
        <ul aria-label="Project members">
          {avatars.slice(0, 4).map((avatar) => (
            <li key={avatar.name}>
              <Avatar className="size-full">
                <AvatarImage alt={avatar.name} src={avatar.src} />
                <AvatarFallback>{avatar.fallback}</AvatarFallback>
              </Avatar>
            </li>
          ))}
        </ul>
      </AvatarGroup>
    );
  }
});

AsChild.test("Renders the group as the child element with the avatars inside", async ({ canvas, canvasElement }) => {
  const list = canvas.getByRole("list", { name: "Project members" });
  await expect(list).toHaveAttribute("data-slot", "avatar-group");
  await expect(list.tagName).toBe("UL");
  await expect(canvasElement.querySelectorAll('li[data-slot="avatar-group-item"]')).toHaveLength(4);
});
