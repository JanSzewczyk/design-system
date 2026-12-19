import {
  ArchiveIcon,
  ArrowDownSquare,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  CalendarPlusIcon,
  CircleFadingArrowUpIcon,
  ClockIcon,
  GitBranchIcon,
  ListFilterIcon,
  MailCheckIcon,
  MoreHorizontalIcon,
  PlusIcon,
  TagIcon,
  Trash2Icon
} from "lucide-react";
import * as React from "react";
import { expect, fn } from "storybook/test";

import preview from "~/.storybook/preview";
import {
  ButtonGroup,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Spinner
} from "~/components";
import { Button } from "./button";

const meta = preview.meta({
  argTypes: {
    children: { control: "text" },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean" },
    loading: { control: "boolean" },
    loadingPosition: { control: "inline-radio", options: ["start", "end", "center"] },
    size: { control: "select", options: ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"] },
    type: { control: "select", options: ["button", "submit", "reset"] },
    variant: { control: "select", options: ["default", "outline", "secondary", "ghost", "error", "link"] }
  },
  component: Button,
  tags: ["beta", "!autodocs"],
  title: "Components/Button"
});

export const Playground = meta.story({
  args: {
    children: "Button",
    disabled: false,
    fullWidth: false,
    loading: false,
    onClick: fn(),
    size: "default",
    variant: "outline"
  },
  render(args) {
    return (
      <div className="flex flex-wrap items-center gap-2 md:flex-row">
        <Button {...args} />
        <Button aria-label="Submit" disabled={args.disabled} loading={args.loading} size="icon" variant={args.variant}>
          <ArrowUpIcon />
        </Button>
      </div>
    );
  }
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-col items-start gap-8 sm:flex-row">
      <div className="flex items-start gap-2">
        <Button size="xs" variant="outline">
          Extra Small
        </Button>
        <Button aria-label="Submit" size="icon-xs" variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div className="flex items-start gap-2">
        <Button size="sm" variant="outline">
          Small
        </Button>
        <Button aria-label="Submit" size="icon-sm" variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div className="flex items-start gap-2">
        <Button variant="outline">Default</Button>
        <Button aria-label="Submit" size="icon" variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
      <div className="flex items-start gap-2">
        <Button size="lg" variant="outline">
          Large
        </Button>
        <Button aria-label="Submit" size="icon-lg" variant="outline">
          <ArrowUpRightIcon />
        </Button>
      </div>
    </div>
  )
});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-col items-start gap-8 sm:flex-row">
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="error">Error</Button>
    </div>
  )
});

export const DefaultVariant = meta.story({
  render: () => <Button>Button</Button>
});

export const OutlineVariant = meta.story({
  render: () => <Button variant="outline">Outline</Button>
});

export const SecondaryVariant = meta.story({
  render: () => <Button variant="secondary">Secondary</Button>
});

export const GhostVariant = meta.story({
  render: () => <Button variant="ghost">Ghost</Button>
});

export const ErrorVariant = meta.story({
  render: () => <Button variant="error">Error</Button>
});

export const LinkVariant = meta.story({
  render: () => <Button variant="link">Link</Button>
});

export const IconOnly = meta.story({
  render: () => (
    <Button aria-label="Upgrade" size="icon" variant="outline">
      <CircleFadingArrowUpIcon />
    </Button>
  )
});

export const WithIcon = meta.story({
  render: () => (
    <Button size="sm" variant="outline">
      <GitBranchIcon /> New Branch
    </Button>
  )
});

export const StartAndEndIcon = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button startIcon={<ArrowDownSquare />}>LEFT ICON</Button>
      <Button endIcon={<ArrowDownSquare />}>RIGHT ICON</Button>
    </div>
  )
});

export const Rounded = meta.story({
  render: () => (
    <div className="flex flex-col gap-8">
      <Button aria-label="Scroll up" className="rounded-full" size="icon" variant="outline">
        <ArrowUpIcon />
      </Button>
    </div>
  )
});

export const WithSpinner = meta.story({
  render: () => (
    <div className="flex gap-2">
      <Button disabled variant="outline">
        <Spinner data-icon="inline-start" />
        Generating
      </Button>
      <Button disabled variant="secondary">
        Downloading
        <Spinner data-icon="inline-start" />
      </Button>
    </div>
  )
});

function MessageActions() {
  const [label, setLabel] = React.useState("personal");

  return (
    <ButtonGroup>
      <ButtonGroup className="hidden sm:flex">
        <Button aria-label="Go Back" size="icon" variant="outline">
          <ArrowLeftIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Archive</Button>
        <Button variant="outline">Report</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Snooze</Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button aria-label="More Options" size="icon" variant="outline">
              <MoreHorizontalIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <MailCheckIcon />
                Mark as Read
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ArchiveIcon />
                Archive
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <ClockIcon />
                Snooze
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CalendarPlusIcon />
                Add to Calendar
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ListFilterIcon />
                Add to List
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <TagIcon />
                  Label As...
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuRadioGroup onValueChange={setLabel} value={label}>
                    <DropdownMenuRadioItem value="personal">Personal</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="work">Work</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="other">Other</DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem variant="error">
                <Trash2Icon />
                Trash
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
    </ButtonGroup>
  );
}

export const InButtonGroup = meta.story({
  render: () => <MessageActions />
});

const onLinkClick = fn((event: React.MouseEvent) => event.preventDefault());

export const AsLink = meta.story({
  args: { onClick: fn() },
  render: (args) => (
    <div className="flex flex-wrap gap-4">
      <Button asChild onClick={args.onClick}>
        <a className="tracking-wide" href="#login" onClick={onLinkClick}>
          Login
        </a>
      </Button>
      <Button asChild disabled>
        <a href="#disabled">Disabled link</a>
      </Button>
      <Button asChild size="icon">
        <a aria-label="Open" href="#open">
          <ArrowUpRightIcon />
        </a>
      </Button>
      <Button asChild disabled size="icon">
        <a aria-label="Disabled open" href="#disabled-open">
          <ArrowUpRightIcon />
        </a>
      </Button>
    </div>
  )
});

export const RightToLeft = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-2 md:flex-row" dir="rtl" lang="ar">
      <Button variant="outline">زر</Button>
      <Button variant="error">حذف</Button>
      <Button variant="outline">
        إرسال <ArrowRightIcon className="rtl:rotate-180" data-icon="inline-end" />
      </Button>
      <Button aria-label="Add" size="icon" variant="outline">
        <PlusIcon />
      </Button>
      <Button disabled variant="secondary">
        <Spinner data-icon="inline-start" /> جاري التحميل
      </Button>
    </div>
  )
});

export const Disabled = meta.story({
  render: () => (
    <div className="flex flex-col items-start gap-8 sm:flex-row">
      <Button disabled variant="default">
        Default
      </Button>
      <Button disabled variant="secondary">
        Secondary
      </Button>
      <Button disabled variant="outline">
        Outline
      </Button>
      <Button disabled variant="ghost">
        Ghost
      </Button>
      <Button disabled variant="link">
        Link
      </Button>
      <Button disabled variant="error">
        Error
      </Button>
    </div>
  )
});

export const FullWidth = meta.story({
  render: () => (
    <div className="w-52">
      <Button fullWidth>FULL WIDTH</Button>
    </div>
  )
});

export const Loading = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button loading variant="outline">
        LEFT LOADING
      </Button>
      <Button loading loadingPosition="end">
        RIGHT LOADING
      </Button>
      <Button aria-label="Refresh" loading size="icon">
        <ArrowUpRightIcon />
      </Button>
      <Button asChild loading loadingPosition="center">
        <a href="#report">Open report</a>
      </Button>
    </div>
  )
});

Playground.test("Click, Enter and Space call onClick", async ({ args, canvas, userEvent }) => {
  const button = canvas.getByRole("button", { name: "Button" });
  await userEvent.click(button);
  await userEvent.keyboard("{Enter}");
  await userEvent.keyboard(" ");
  await expect(args.onClick).toHaveBeenCalledTimes(3);
});

Disabled.test("Every variant is disabled", async ({ canvas }) => {
  for (const button of canvas.getAllByRole("button")) {
    await expect(button).toBeDisabled();
  }
});

Loading.test("A loading button is disabled and marked as loading", async ({ canvas }) => {
  const button = canvas.getByRole("button", { name: /left loading/i });
  await expect(button).toBeDisabled();
  await expect(button).toHaveAttribute("data-state", "loading");
});

Loading.test("The spinner sits at the start or the end with the matching data-icon", async ({ canvas }) => {
  const start = canvas.getByRole("button", { name: /left loading/i });
  const end = canvas.getByRole("button", { name: /right loading/i });
  await expect(start.firstElementChild).toHaveAttribute("data-icon", "inline-start");
  await expect(end.lastElementChild).toHaveAttribute("data-icon", "inline-end");
});

Loading.test("An icon button shows only the spinner", async ({ canvas }) => {
  const button = canvas.getByRole("button", { name: "Refresh" });
  await expect(button.children).toHaveLength(1);
  await expect(button.firstElementChild).toHaveAttribute("data-slot", "spinner");
});

Loading.test("With asChild the spinner replaces the content of the link", async ({ canvas }) => {
  const link = canvas.getByRole("link");
  await expect(link).toHaveAttribute("href", "#report");
  await expect(link).not.toHaveTextContent("Open report");
  await expect(link.firstElementChild).toHaveAttribute("data-slot", "spinner");
});

AsLink.test("asChild renders the link with the button styles and keeps its className", async ({ canvas }) => {
  const link = canvas.getByRole("link", { name: "Login" });
  await expect(link).toHaveAttribute("data-slot", "button");
  await expect(link).toHaveClass("tracking-wide", "bg-primary");
});

AsLink.test("Clicking the link runs both onClick handlers", async ({ args, canvas, userEvent }) => {
  onLinkClick.mockClear();
  await userEvent.click(canvas.getByRole("link", { name: "Login" }));
  await expect(onLinkClick).toHaveBeenCalledOnce();
  await expect(args.onClick).toHaveBeenCalledOnce();
});

AsLink.test("A disabled link is marked disabled and leaves the tab order", async ({ canvas }) => {
  const link = canvas.getByRole("link", { name: "Disabled link" });
  await expect(link).toHaveAttribute("aria-disabled", "true");
  await expect(link).toHaveAttribute("tabindex", "-1");
});

AsLink.test("A disabled link is dimmed and ignores the pointer", async ({ canvas }) => {
  for (const name of ["Disabled link", "Disabled open"]) {
    const link = canvas.getByRole("link", { name });
    await expect(link).toHaveStyle({ opacity: "0.5", pointerEvents: "none" });
  }
});
