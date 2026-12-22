import { PlusIcon } from "lucide-react";
import { expect, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  AvatarGroup,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "~/components";

import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "./index";

const meta = preview.meta({
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "default", "lg"] }
  },
  component: Avatar,
  subcomponents: { AvatarBadge, AvatarFallback, AvatarImage },
  tags: ["new", "!autodocs"],
  title: "Components/Avatar"
});

export const Playground = meta.story({
  args: {
    size: "default"
  },
  render(args) {
    return (
      <div className="flex flex-row flex-wrap items-center gap-6 md:gap-12">
        <Avatar {...args}>
          <AvatarImage alt="@shadcn" className="grayscale" src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar {...args}>
          <AvatarImage alt="@evilrabbit" src="https://github.com/evilrabbit.png" />
          <AvatarFallback>ER</AvatarFallback>
          <AvatarBadge className="bg-success" />
        </Avatar>
      </div>
    );
  }
});

Playground.test("Marks the root with its data-slot and size", async ({ canvasElement }) => {
  const avatar = canvasElement.querySelector('[data-slot="avatar"]');
  await expect(avatar).toHaveAttribute("data-size", "default");
});

Playground.test("Clips its content unless it holds a badge", async ({ canvasElement }) => {
  const [plain, withBadge] = canvasElement.querySelectorAll('[data-slot="avatar"]');
  await expect(plain).toHaveStyle({ overflow: "hidden" });
  await expect(withBadge).toHaveStyle({ overflow: "visible" });
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-2 grayscale">
      <Avatar size="sm">
        <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
    </div>
  )
});

Sizes.test("Renders each size at its own width and height", async ({ canvasElement }) => {
  const [sm, base, lg] = canvasElement.querySelectorAll('[data-slot="avatar"]');
  await expect(sm).toHaveStyle({ height: "24px", width: "24px" });
  await expect(base).toHaveStyle({ height: "32px", width: "32px" });
  await expect(lg).toHaveStyle({ height: "40px", width: "40px" });
});

export const CustomSize = meta.story({
  render: () => (
    <Avatar className="size-16">
      <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
      <AvatarFallback className="text-xl">CN</AvatarFallback>
    </Avatar>
  )
});

CustomSize.test("A size class in className wins over the size prop", async ({ canvasElement }) => {
  await expect(canvasElement.querySelector('[data-slot="avatar"]')).toHaveStyle({ height: "64px", width: "64px" });
});

export const Fallback = meta.story({
  render: () => (
    <Avatar>
      <AvatarImage alt="@shadcn" src="/missing-avatar.png" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  )
});

Fallback.test("Shows the fallback when the image cannot load", async ({ canvas }) => {
  await expect(await canvas.findByText("CN")).toBeVisible();
  await expect(canvas.queryByRole("img")).not.toBeInTheDocument();
});

export const Rounded = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Avatar className="rounded-full">
        <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar className="rounded-full">
        <AvatarFallback>ER</AvatarFallback>
        <AvatarBadge className="bg-success" />
      </Avatar>
    </div>
  )
});

Rounded.test("The fallback takes the corner radius of the avatar", async ({ canvas, canvasElement }) => {
  const avatar = canvasElement.querySelectorAll('[data-slot="avatar"]')[1] as HTMLElement;
  const radius = getComputedStyle(avatar).borderRadius;
  await expect(radius).not.toBe("4px");
  await expect(getComputedStyle(canvas.getByText("ER")).borderRadius).toBe(radius);
});

export const Badge = meta.story({
  render: () => (
    <Avatar>
      <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
      <AvatarFallback>CN</AvatarFallback>
      <AvatarBadge className="bg-success" />
    </Avatar>
  )
});

export const BadgeWithIcon = meta.story({
  render: () => (
    <Avatar className="grayscale">
      <AvatarImage alt="@pranathip" src="https://github.com/pranathip.png" />
      <AvatarFallback>PP</AvatarFallback>
      <AvatarBadge>
        <PlusIcon />
      </AvatarBadge>
    </Avatar>
  )
});

export const Dropdown = meta.story({
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button aria-label="Open account menu" size="icon" variant="ghost">
          <Avatar>
            <AvatarImage alt="shadcn" src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-32">
        <DropdownMenuGroup>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Billing</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem variant="error">Log out</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
});

Dropdown.test("Enter on the avatar button opens the menu", async ({ canvas, userEvent }) => {
  await userEvent.tab();
  await expect(canvas.getByRole("button", { name: "Open account menu" })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  const profile = await screen.findByRole("menuitem", { name: "Profile" });
  // The menu fades in, so it is not visible on the first frame.
  await waitFor(async () => {
    await expect(profile).toBeVisible();
  });
});

export const InAvatarGroup = meta.story({
  render: () => (
    <AvatarGroup max={3}>
      <Avatar>
        <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar size="sm">
        <AvatarImage alt="@maxleiter" src="https://github.com/maxleiter.png" />
        <AvatarFallback>LR</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage alt="@evilrabbit" src="https://github.com/evilrabbit.png" />
        <AvatarFallback>ER</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage alt="@leerob" src="https://github.com/leerob.png" />
        <AvatarFallback>LE</AvatarFallback>
      </Avatar>
    </AvatarGroup>
  )
});

InAvatarGroup.test("The group sets the size of every avatar", async ({ canvasElement }) => {
  const items = canvasElement.querySelectorAll('[data-slot="avatar-group-item"]');
  await expect(items).toHaveLength(3);
  for (const item of items) {
    await expect(item).toHaveStyle({ height: "40px", width: "40px" });
  }
});

export const RightToLeft = meta.story({
  render: () => (
    <div className="flex flex-row flex-wrap items-center gap-6 md:gap-12" dir="rtl" lang="ar">
      <Avatar>
        <AvatarImage alt="@shadcn" className="grayscale" src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage alt="@evilrabbit" src="https://github.com/evilrabbit.png" />
        <AvatarFallback>ER</AvatarFallback>
        <AvatarBadge className="bg-success" />
      </Avatar>
    </div>
  )
});
