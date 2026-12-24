import {
  BadgeCheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  InboxIcon,
  Plus,
  PlusIcon,
  ShieldAlertIcon
} from "lucide-react";
import * as React from "react";

import { expect, screen } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "~/components";

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle
} from "./index";

const meta = preview.meta({
  argTypes: {
    asChild: { control: false },
    size: {
      control: "select",
      options: ["default", "sm", "xs"]
    },
    variant: {
      control: "select",
      options: ["default", "outline", "muted"]
    }
  },
  component: Item,
  subcomponents: {
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemFooter,
    ItemGroup,
    ItemHeader,
    ItemMedia,
    ItemSeparator,
    ItemTitle
  },
  tags: ["new", "!autodocs"],
  title: "Components/Item"
});

export const Playground = meta.story({
  args: {
    size: "default",
    variant: "outline"
  },
  render(args) {
    return (
      <div className="flex w-full max-w-md flex-col gap-6">
        <Item {...args}>
          <ItemContent>
            <ItemTitle>Basic Item</ItemTitle>
            <ItemDescription>A simple item with title and description.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="outline">
              Action
            </Button>
          </ItemActions>
        </Item>
        <Item asChild size="sm" variant="outline">
          <a href="#">
            <ItemMedia>
              <BadgeCheckIcon className="size-5" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Your profile has been verified.</ItemTitle>
            </ItemContent>
            <ItemActions>
              <ChevronRightIcon className="size-4" />
            </ItemActions>
          </a>
        </Item>
      </div>
    );
  }
});

Playground.test("Exposes the slot, variant and size of every part as data attributes", async ({ canvas }) => {
  const title = canvas.getByText("Basic Item");
  const item = title.closest('[data-slot="item"]');

  await expect(title).toHaveAttribute("data-slot", "item-title");
  await expect(item).toHaveAttribute("data-variant", "outline");
  await expect(item).toHaveAttribute("data-size", "default");
  await expect(canvas.getByText(/A simple item/)).toHaveAttribute("data-slot", "item-description");
  await expect(canvas.getByRole("button", { name: "Action" }).parentElement).toHaveAttribute(
    "data-slot",
    "item-actions"
  );
});

Playground.test("asChild renders the item as the link itself", async ({ canvas }) => {
  const link = canvas.getByRole("link", { name: "Your profile has been verified." });

  await expect(link).toHaveAttribute("data-slot", "item");
  await expect(link).toHaveAttribute("data-size", "sm");
});

Playground.test("Tab moves focus through the action and the linked item", async ({ canvas, userEvent }) => {
  await userEvent.tab();
  await expect(canvas.getByRole("button", { name: "Action" })).toHaveFocus();
  await userEvent.tab();
  await expect(canvas.getByRole("link")).toHaveFocus();
});

export const Variants = meta.story({
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item>
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Default Variant</ItemTitle>
          <ItemDescription>Transparent background with no border.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Outline Variant</ItemTitle>
          <ItemDescription>Outlined style with a visible border.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Muted Variant</ItemTitle>
          <ItemDescription>Muted background for secondary content.</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  )
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Default Size</ItemTitle>
          <ItemDescription>The standard size for most use cases.</ItemDescription>
        </ItemContent>
      </Item>
      <Item size="sm" variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Small Size</ItemTitle>
          <ItemDescription>A compact size for dense layouts.</ItemDescription>
        </ItemContent>
      </Item>
      <Item size="xs" variant="outline">
        <ItemMedia variant="icon">
          <InboxIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Extra Small Size</ItemTitle>
          <ItemDescription>The most compact size available.</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  )
});

export const WithIcon = meta.story({
  render: () => (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <ShieldAlertIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Security Alert</ItemTitle>
          <ItemDescription>New login detected from unknown device.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Review
          </Button>
        </ItemActions>
      </Item>
    </div>
  )
});

export const WithAvatar = meta.story({
  render: () => (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <Item variant="outline">
        <ItemMedia>
          <Avatar className="size-10">
            <AvatarImage alt="@evilrabbit" src="https://github.com/evilrabbit.png" />
            <AvatarFallback>ER</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Evil Rabbit</ItemTitle>
          <ItemDescription>Last seen 5 months ago</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button aria-label="Invite" className="rounded-full" size="icon-sm" variant="outline">
            <Plus />
          </Button>
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemMedia>
          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
            <Avatar className="hidden sm:flex">
              <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar className="hidden sm:flex">
              <AvatarImage alt="@maxleiter" src="https://github.com/maxleiter.png" />
              <AvatarFallback>LR</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage alt="@evilrabbit" src="https://github.com/evilrabbit.png" />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </div>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>No Team Members</ItemTitle>
          <ItemDescription>Invite your team to collaborate on this project.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Invite
          </Button>
        </ItemActions>
      </Item>
    </div>
  )
});

const music = [
  {
    album: "Electric Nights",
    artist: "Neon Dreams",
    duration: "3:45",
    title: "Midnight City Lights"
  },
  {
    album: "Urban Stories",
    artist: "The Morning Brew",
    duration: "4:05",
    title: "Coffee Shop Conversations"
  },
  {
    album: "Binary Beats",
    artist: "Cyber Symphony",
    duration: "3:30",
    title: "Digital Rain"
  }
];

export const WithImage = meta.story({
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <ItemGroup className="gap-4">
        {music.map((song) => (
          <div key={song.title} role="listitem">
            <Item asChild variant="outline">
              <a href="#">
                <ItemMedia variant="image">
                  <img
                    alt=""
                    className="object-cover grayscale"
                    height={32}
                    src={`https://avatar.vercel.sh/${song.title}`}
                    width={32}
                  />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle className="line-clamp-1">
                    {song.title} - <span className="text-muted-foreground">{song.album}</span>
                  </ItemTitle>
                  <ItemDescription>{song.artist}</ItemDescription>
                </ItemContent>
                <ItemContent className="flex-none text-center">
                  <ItemDescription>{song.duration}</ItemDescription>
                </ItemContent>
              </a>
            </Item>
          </div>
        ))}
      </ItemGroup>
    </div>
  )
});

WithImage.test("Every linked row is a list item that keeps its link", async ({ canvas }) => {
  await expect(canvas.getAllByRole("listitem")).toHaveLength(music.length);
  for (const song of music) {
    await expect(canvas.getByRole("link", { name: new RegExp(song.title) })).toBeVisible();
  }
});

const people = [
  {
    avatar: "https://github.com/shadcn.png",
    email: "shadcn@vercel.com",
    username: "shadcn"
  },
  {
    avatar: "https://github.com/maxleiter.png",
    email: "maxleiter@vercel.com",
    username: "maxleiter"
  },
  {
    avatar: "https://github.com/evilrabbit.png",
    email: "evilrabbit@vercel.com",
    username: "evilrabbit"
  }
];

export const Group = meta.story({
  render: () => (
    <ItemGroup className="max-w-sm">
      {people.map((person) => (
        <Item key={person.username} role="listitem" variant="outline">
          <ItemMedia>
            <Avatar>
              <AvatarImage alt="" className="grayscale" src={person.avatar} />
              <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
            </Avatar>
          </ItemMedia>
          <ItemContent className="gap-1">
            <ItemTitle>{person.username}</ItemTitle>
            <ItemDescription>{person.email}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button aria-label={`Add ${person.username}`} className="rounded-full" size="icon" variant="ghost">
              <PlusIcon />
            </Button>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  )
});

Group.test("Is a list with one list item per person", async ({ canvas }) => {
  await expect(canvas.getByRole("list")).toHaveAttribute("data-slot", "item-group");
  await expect(canvas.getAllByRole("listitem")).toHaveLength(people.length);
});

export const SeparatedGroup = meta.story({
  render: () => (
    <ItemGroup className="max-w-sm">
      {people.map((person, index) => (
        <React.Fragment key={person.username}>
          <Item role="listitem">
            <ItemMedia>
              <Avatar>
                <AvatarImage alt="" className="grayscale" src={person.avatar} />
                <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent className="gap-1">
              <ItemTitle>{person.username}</ItemTitle>
              <ItemDescription>{person.email}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button aria-label={`Add ${person.username}`} className="rounded-full" size="icon" variant="ghost">
                <PlusIcon />
              </Button>
            </ItemActions>
          </Item>
          {index !== people.length - 1 && <ItemSeparator decorative />}
        </React.Fragment>
      ))}
    </ItemGroup>
  )
});

const models = [
  {
    description: "Everyday tasks and UI generation.",
    image: "https://images.unsplash.com/photo-1650804068570-7fb2e3dbf888?q=80&w=640&auto=format&fit=crop",
    name: "v0-1.5-sm"
  },
  {
    description: "Advanced thinking or reasoning.",
    image: "https://images.unsplash.com/photo-1610280777472-54133d004c8c?q=80&w=640&auto=format&fit=crop",
    name: "v0-1.5-lg"
  },
  {
    description: "Open Source model for everyone.",
    image: "https://images.unsplash.com/photo-1602146057681-08560aee8cde?q=80&w=640&auto=format&fit=crop",
    name: "v0-2.0-mini"
  }
];

export const WithHeader = meta.story({
  render: () => (
    <div className="flex w-full max-w-xl flex-col gap-6">
      <ItemGroup className="grid grid-cols-3 gap-4">
        {models.map((model) => (
          <Item key={model.name} role="listitem" variant="outline">
            <ItemHeader>
              <img
                alt=""
                className="aspect-square w-full rounded object-cover"
                height={128}
                src={model.image}
                width={128}
              />
            </ItemHeader>
            <ItemContent>
              <ItemTitle>{model.name}</ItemTitle>
              <ItemDescription>{model.description}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </div>
  )
});

export const WithFooter = meta.story({
  render: () => (
    <Item className="max-w-md" variant="outline">
      <ItemContent>
        <ItemTitle>Quarterly report</ItemTitle>
        <ItemDescription>Revenue, costs and forecast for the third quarter.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline">
          Open
        </Button>
      </ItemActions>
      <ItemFooter>
        <span className="text-muted-foreground text-xs">Edited 2 days ago</span>
        <Badge variant="secondary">Draft</Badge>
      </ItemFooter>
    </Item>
  )
});

export const AsLink = meta.story({
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Item asChild>
        <a href="#">
          <ItemContent>
            <ItemTitle>Visit our documentation</ItemTitle>
            <ItemDescription>Learn how to get started with our components.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon className="size-4" />
          </ItemActions>
        </a>
      </Item>
      <Item asChild variant="outline">
        <a href="#" rel="noopener noreferrer" target="_blank">
          <ItemContent>
            <ItemTitle>External resource</ItemTitle>
            <ItemDescription>Opens in a new tab with security attributes.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <ExternalLinkIcon className="size-4" />
          </ItemActions>
        </a>
      </Item>
    </div>
  )
});

export const InDropdownMenu = meta.story({
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          Select <ChevronDownIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuGroup>
          {people.map((person) => (
            <DropdownMenuItem key={person.username}>
              <Item className="w-full p-2" size="xs">
                <ItemMedia>
                  <Avatar className="size-[--spacing(6.5)]">
                    <AvatarImage alt="" className="grayscale" src={person.avatar} />
                    <AvatarFallback>{person.username.charAt(0)}</AvatarFallback>
                  </Avatar>
                </ItemMedia>
                <ItemContent className="gap-0">
                  <ItemTitle>{person.username}</ItemTitle>
                  <ItemDescription className="leading-none">{person.email}</ItemDescription>
                </ItemContent>
              </Item>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
});

InDropdownMenu.test("An extra small item adds no padding to a menu item", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Select" }));
  const menuItem = await screen.findByRole("menuitem", { name: /maxleiter/ });

  await expect(menuItem.querySelector('[data-slot="item"]')).toHaveStyle({ padding: "0px" });
});

export const RightToLeft = meta.story({
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-6" dir="rtl">
      <Item dir="rtl" variant="outline">
        <ItemContent>
          <ItemTitle>عنصر أساسي</ItemTitle>
          <ItemDescription>عنصر بسيط يحتوي على عنوان ووصف.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            إجراء
          </Button>
        </ItemActions>
      </Item>
      <Item asChild dir="rtl" size="sm" variant="outline">
        <a href="#">
          <ItemMedia>
            <BadgeCheckIcon className="size-5" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>تم التحقق من ملفك الشخصي.</ItemTitle>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon className="size-4 rtl:rotate-180" />
          </ItemActions>
        </a>
      </Item>
    </div>
  )
});
