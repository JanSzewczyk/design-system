import {
  ArrowUpRightIcon,
  BadgeCheckIcon,
  BellIcon,
  BookmarkIcon,
  InboxIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  XIcon
} from "lucide-react";
import * as React from "react";

import { expect, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import { Spinner } from "~/components/spinner";

import { Badge, BadgeButton, BadgeDot } from "./index";

const meta = preview.meta({
  argTypes: {
    asChild: { control: false },
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "success", "warning", "error", "ghost", "link"]
    }
  },
  component: Badge,
  subcomponents: { BadgeButton, BadgeDot },
  tags: ["new", "!autodocs"],
  title: "Components/Badge"
});

export const Playground = meta.story({
  args: {
    children: "Badge",
    variant: "primary"
  },
  render(args) {
    return <Badge {...args} />;
  }
});

Playground.test("Exposes its slot and variant as data attributes", async ({ canvas }) => {
  const badge = canvas.getByText("Badge");
  await expect(badge).toHaveAttribute("data-slot", "badge");
  await expect(badge).toHaveAttribute("data-variant", "primary");
});

export const Variants = meta.story({
  render() {
    return (
      <div className="flex flex-wrap gap-2">
        <Badge>Primary</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="error">Error</Badge>
        <Badge variant="ghost">Ghost</Badge>
        <Badge variant="link">Link</Badge>
      </div>
    );
  }
});

Variants.test("Every variant has the same height", async ({ canvas }) => {
  for (const name of ["Primary", "Secondary", "Outline", "Success", "Warning", "Error", "Ghost", "Link"]) {
    const badge = canvas.getByText(name);
    await expect(badge).toHaveAttribute("data-variant", name.toLowerCase());
    await expect(badge.offsetHeight).toBe(20);
  }
});

export const WithIcons = meta.story({
  render() {
    return (
      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">
          <BadgeCheckIcon data-icon="inline-start" />
          Verified
        </Badge>
        <Badge variant="outline">
          Bookmark
          <BookmarkIcon data-icon="inline-end" />
        </Badge>
        <Badge variant="success">
          <ShieldCheckIcon data-icon="inline-start" />
          Protected
        </Badge>
      </div>
    );
  }
});

WithIcons.test("An icon tightens the padding on its side", async ({ canvas }) => {
  const start = getComputedStyle(canvas.getByText("Verified"));
  await expect(start.paddingLeft).toBe("6px");
  await expect(start.paddingRight).toBe("8px");

  const end = getComputedStyle(canvas.getByText("Bookmark"));
  await expect(end.paddingLeft).toBe("8px");
  await expect(end.paddingRight).toBe("6px");
});

export const WithSpinner = meta.story({
  render() {
    return (
      <div className="flex flex-wrap gap-2">
        <Badge variant="error">
          <Spinner data-icon="inline-start" />
          Deleting
        </Badge>
        <Badge variant="secondary">
          Generating
          <Spinner data-icon="inline-end" />
        </Badge>
      </div>
    );
  }
});

WithSpinner.test("The spinner takes the badge's icon size", async ({ canvas }) => {
  for (const spinner of canvas.getAllByRole("status", { name: "Loading" })) {
    await expect(getComputedStyle(spinner).width).toBe("12px");
  }
});

export const WithDot = meta.story({
  render() {
    return (
      <div className="flex flex-wrap gap-2">
        <Badge>
          <BadgeDot />
          Primary
        </Badge>
        <Badge variant="secondary">
          <BadgeDot />
          Secondary
        </Badge>
        <Badge variant="outline">
          <BadgeDot />
          Outline
        </Badge>
        <Badge variant="success">
          <BadgeDot />
          Success
        </Badge>
        <Badge variant="warning">
          <BadgeDot />
          Warning
        </Badge>
        <Badge variant="error">
          <BadgeDot />
          Error
        </Badge>
      </div>
    );
  }
});

const technologies = [
  { name: "React", variant: "primary" },
  { name: "TypeScript", variant: "secondary" },
  { name: "Tailwind CSS", variant: "outline" },
  { name: "Storybook", variant: "success" },
  { name: "Vitest", variant: "warning" },
  { name: "Playwright", variant: "error" }
] as const;

export const RemoveButton = meta.story({
  render() {
    const [tags, setTags] = React.useState<readonly (typeof technologies)[number][]>(technologies);

    return (
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <Badge key={tag.name} variant={tag.variant}>
            {tag.name}
            <BadgeButton asChild>
              {/* szum-ds-ignore no-native-element: BadgeButton styles the native button */}
              <button
                aria-label={`Remove ${tag.name}`}
                onClick={() => setTags((current) => current.filter((item) => item !== tag))}
                type="button"
              >
                <XIcon />
              </button>
            </BadgeButton>
          </Badge>
        ))}
        <Button onClick={() => setTags(technologies)} size="xs" variant="ghost">
          <RefreshCwIcon data-icon="inline-start" />
          Reset
        </Button>
      </div>
    );
  }
});

RemoveButton.test("Clicking the button removes its tag", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Remove React" }));
  await expect(canvas.queryByText("React")).not.toBeInTheDocument();
  await expect(canvas.getByText("TypeScript")).toBeVisible();
});

RemoveButton.test("Tab reaches the button and Enter removes its tag", async ({ canvas, userEvent }) => {
  await userEvent.tab();
  await expect(canvas.getByRole("button", { name: "Remove React" })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect(canvas.queryByText("React")).not.toBeInTheDocument();
});

export const CustomStyles = meta.story({
  render() {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <Badge className="bg-primary/10 text-primary-text" variant="secondary">
          <BadgeCheckIcon data-icon="inline-start" />
          Verified
        </Badge>
        <Badge className="min-w-5 rounded-full px-1 font-mono tabular-nums">8</Badge>
        <Badge className="min-w-5 rounded-full px-1 font-mono tabular-nums" variant="error">
          99
        </Badge>
        <Badge className="min-w-5 rounded-full px-1 font-mono tabular-nums" variant="outline">
          20+
        </Badge>
        <Badge className="tracking-wider uppercase" variant="outline">
          New
        </Badge>
        <Badge className="h-7 px-3 text-sm" variant="secondary">
          Large
        </Badge>
      </div>
    );
  }
});

export const NotificationBadges = meta.story({
  render() {
    return (
      <div className="flex flex-wrap items-center gap-8">
        <div className="relative">
          <Button startIcon={<InboxIcon data-icon="inline-start" />} variant="outline">
            Messages
          </Button>
          <Badge className="absolute -top-2 -right-2 min-w-5 rounded-full px-1 font-mono tabular-nums">3</Badge>
        </div>
        <div className="relative">
          <Button startIcon={<BellIcon data-icon="inline-start" />} variant="outline">
            Notifications
          </Button>
          <Badge className="absolute -top-2 -right-2 min-w-5 rounded-full px-1 font-mono tabular-nums" variant="error">
            99+
          </Badge>
        </div>
        <div className="relative">
          <Button startIcon={<RefreshCwIcon data-icon="inline-start" />} variant="outline">
            Updates
          </Button>
          <Badge className="border-background absolute -top-1 -right-1 size-3 rounded-full border-2 p-0" />
        </div>
      </div>
    );
  }
});

export const AsLink = meta.story({
  render() {
    return (
      <div className="flex flex-wrap gap-2">
        <Badge asChild>
          <a href="#release">
            Release notes <ArrowUpRightIcon data-icon="inline-end" />
          </a>
        </Badge>
        <Badge asChild variant="secondary">
          <a href="#design">Design</a>
        </Badge>
        <Badge asChild variant="outline">
          <a href="#engineering">Engineering</a>
        </Badge>
        <Badge asChild variant="error">
          <a href="#incidents">Incidents</a>
        </Badge>
        <Badge asChild variant="ghost">
          <a href="#archive">Archive</a>
        </Badge>
        <Badge asChild variant="link">
          <a href="#all">All topics</a>
        </Badge>
      </div>
    );
  }
});

AsLink.test("Renders the child link with the badge's attributes", async ({ canvas }) => {
  const link = canvas.getByRole("link", { name: "Release notes" });
  await expect(link).toHaveAttribute("href", "#release");
  await expect(link).toHaveAttribute("data-slot", "badge");
  await expect(link).toHaveAttribute("data-variant", "primary");
});

AsLink.test("Keyboard focus shows a ring", async ({ canvas, userEvent }) => {
  const link = canvas.getByRole("link", { name: "Release notes" });
  await userEvent.tab();
  await expect(link).toHaveFocus();
  await waitFor(async () => {
    await expect(getComputedStyle(link).boxShadow).toContain("3px");
  });
});

export const RightToLeft = meta.story({
  render() {
    return (
      <div className="flex flex-wrap gap-2" dir="rtl">
        <Badge>شارة</Badge>
        <Badge variant="secondary">ثانوي</Badge>
        <Badge variant="error">مدمر</Badge>
        <Badge variant="outline">مخطط</Badge>
        <Badge variant="secondary">
          <BadgeCheckIcon data-icon="inline-start" />
          متحقق
        </Badge>
        <Badge variant="outline">
          إشارة مرجعية
          <BookmarkIcon data-icon="inline-end" />
        </Badge>
      </div>
    );
  }
});
