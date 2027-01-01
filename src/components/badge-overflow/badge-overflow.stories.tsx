import { XIcon } from "lucide-react";
import * as React from "react";

import { expect, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Badge, type BadgeVariant } from "~/components/badge";
import { Button } from "~/components/button";
import { Input } from "~/components/input";
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "~/components/popover";

import { BadgeOverflow } from "./index";

const tags = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "Shadcn UI",
  "Radix UI",
  "Zustand",
  "React Query",
  "Prisma",
  "PostgreSQL"
];

const technologies = [...tags, "Docker", "Kubernetes", "AWS", "Vercel", "GitHub Actions"];

// The root is a plain container with no role, so it is found by its data-slot.
function getRoots(canvasElement: HTMLElement) {
  return Array.from(canvasElement.querySelectorAll('[data-slot="badge-overflow"]'));
}

// The badges a root shows, without the overflow badge, and the number of lines they take.
function readBadges(root: Element | undefined) {
  const children = Array.from(root?.children ?? []) as Array<HTMLElement>;
  const overflow = children.find((child) => child.textContent?.startsWith("+"));
  return {
    lines: new Set(children.map((child) => child.offsetTop)).size,
    overflow,
    visible: children.filter((child) => child !== overflow)
  };
}

const meta = preview.meta({
  args: {
    items: tags,
    lineCount: 1,
    renderBadge: (_item, label) => <Badge variant="secondary">{label}</Badge>
  },
  argTypes: {
    asChild: { control: false },
    lineCount: { control: { max: 5, min: 1, type: "number" } }
  },
  component: BadgeOverflow,
  title: "Components/Badge Overflow"
});

export const Playground = meta.story({
  render(args) {
    return (
      <div className="flex w-64 flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Badge Overflow</h3>
          <div className="w-64 rounded border p-3">
            <BadgeOverflow {...args} />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Badge Overflow with Custom Overflow</h3>
          <div className="w-64 rounded border p-3">
            <BadgeOverflow
              {...args}
              renderBadge={(_, label) => <Badge variant="primary">{label}</Badge>}
              renderOverflow={(count) => (
                <Badge className="bg-muted" variant="secondary">
                  +{count} more
                </Badge>
              )}
            />
          </div>
        </div>
      </div>
    );
  }
});

Playground.test("Shows the first badges in order and counts the rest", async ({ args, canvasElement }) => {
  const root = getRoots(canvasElement)[0];
  const { overflow, visible } = readBadges(root);
  await expect(visible.length).toBeGreaterThan(0);
  await expect(visible.map((badge) => badge.textContent)).toEqual(args.items.slice(0, visible.length));
  await expect(overflow).toHaveTextContent(`+${args.items.length - visible.length}`);
});

Playground.test("Uses renderOverflow for the count", async ({ args, canvasElement }) => {
  const root = getRoots(canvasElement)[1];
  const { overflow, visible } = readBadges(root);
  await expect(overflow).toHaveTextContent(`+${args.items.length - visible.length} more`);
});

Playground.test("Recounts the badges when the container is resized", async ({ args, canvasElement }) => {
  const root = getRoots(canvasElement)[0] as HTMLElement;
  const container = root.parentElement as HTMLElement;
  const before = readBadges(root).visible.length;

  container.style.width = "400px";
  await waitFor(() => expect(readBadges(root).visible.length).toBeGreaterThan(before));
  await expect(readBadges(root).overflow).toHaveTextContent(`+${args.items.length - readBadges(root).visible.length}`);

  container.style.width = "2000px";
  await waitFor(() => expect(readBadges(root).visible).toHaveLength(args.items.length));
  await expect(readBadges(root).overflow).toBeUndefined();
});

export const MultiLine = meta.story({
  render() {
    return (
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Single Line (default)</h3>
          <div className="w-64 rounded border p-3">
            <BadgeOverflow
              items={technologies}
              renderBadge={(_, label) => <Badge variant="secondary">{label}</Badge>}
            />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Two Lines</h3>
          <div className="w-64 rounded border p-3">
            <BadgeOverflow
              items={technologies}
              lineCount={2}
              renderBadge={(_, label) => <Badge variant="outline">{label}</Badge>}
            />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Three Lines</h3>
          <div className="w-64 rounded border p-3">
            <BadgeOverflow
              items={technologies}
              lineCount={3}
              renderBadge={(_, label) => <Badge variant="primary">{label}</Badge>}
            />
          </div>
        </div>
      </div>
    );
  }
});

MultiLine.test("Fills no more lines than lineCount and shows more badges with each line", async ({ canvasElement }) => {
  const results = getRoots(canvasElement).map(readBadges);
  await expect(results.map((result) => result.lines)).toEqual([1, 2, 3]);
  for (const { overflow, visible } of results) {
    await expect(overflow).toHaveTextContent(`+${technologies.length - visible.length}`);
  }
  const [one, two, three] = results.map((result) => result.visible.length);
  await expect(two).toBeGreaterThan(one as number);
  await expect(three).toBeGreaterThan(two as number);
});

type Tag = {
  label: string;
  value: string;
};

export const InteractiveTags = meta.story({
  render() {
    const [tags, setTags] = React.useState<Array<Tag>>([
      { label: "React", value: "react" },
      { label: "TypeScript", value: "typescript" },
      { label: "Next.js", value: "nextjs" },
      { label: "Tailwind CSS", value: "tailwindcss" },
      { label: "Shadcn UI", value: "shadcn-ui" },
      { label: "Radix UI", value: "radix-ui" },
      { label: "Zustand", value: "zustand" },
      { label: "React Query", value: "react-query" },
      { label: "Prisma", value: "prisma" },
      { label: "PostgreSQL", value: "postgresql" },
      { label: "MySQL", value: "mysql" },
      { label: "MongoDB", value: "mongodb" }
    ]);
    const [input, setInput] = React.useState("");

    const onInputChange = React.useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
      setInput(event.target.value);
    }, []);

    const onTagAdd = React.useCallback(() => {
      if (input.trim()) {
        setTags([...tags, { label: input.trim(), value: input.trim() }]);
        setInput("");
      }
    }, [input, tags]);

    const onTagRemove = React.useCallback(
      (value: string) => {
        setTags(tags.filter((tag) => tag.value !== value));
      },
      [tags]
    );

    const onKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
          event.preventDefault();
          onTagAdd();
        }
      },
      [onTagAdd]
    );

    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-medium">Tags with Overflow</h3>
          <div className="w-full max-w-80 rounded border p-3">
            <BadgeOverflow
              getBadgeLabel={(tag) => tag.label}
              items={tags}
              lineCount={2}
              renderBadge={(tag, label) => (
                <Button
                  aria-label={`Remove ${label}`}
                  onClick={() => onTagRemove(tag.value)}
                  size="xs"
                  type="button"
                  variant="secondary"
                >
                  <span>{label}</span>
                  <XIcon />
                </Button>
              )}
              renderOverflow={(count) => (
                <Badge className="bg-muted h-6" variant="outline">
                  +{count} more
                </Badge>
              )}
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Input
            aria-label="New tag"
            className="max-w-64 flex-1"
            onChange={onInputChange}
            onKeyDown={onKeyDown}
            placeholder="Add a tag..."
            value={input}
          />
          <Button onClick={onTagAdd} type="button">
            Add
          </Button>
        </div>
        <div className="text-muted-foreground flex flex-col gap-px text-sm text-balance">
          <p>Click on a badge to remove it.</p>
          <p>Resize the container to see overflow behavior.</p>
        </div>
      </div>
    );
  }
});

InteractiveTags.test("Removing a badge shows the remaining tags", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Remove React" }));
  await expect(canvas.queryByRole("button", { name: "Remove React" })).not.toBeInTheDocument();
  await expect(canvas.getByRole("button", { name: "Remove TypeScript" })).toBeVisible();
});

InteractiveTags.test(
  "Adding a tag that does not fit raises the hidden count",
  async ({ canvas, canvasElement, userEvent }) => {
    function count() {
      return Number.parseInt(readBadges(getRoots(canvasElement)[0]).overflow?.textContent ?? "", 10);
    }
    const before = count();
    await userEvent.type(canvas.getByRole("textbox", { name: "New tag" }), "Redis{Enter}");
    await waitFor(() => expect(count()).toBe(before + 1));
  }
);

type Invoice = {
  id: string;
  name: string;
  variant: BadgeVariant;
};

const invoices: Array<Invoice> = [
  { id: "INV-1041", name: "INV-1041 paid", variant: "success" },
  { id: "INV-1042", name: "INV-1042 due", variant: "warning" },
  { id: "INV-1043", name: "INV-1043 overdue", variant: "error" },
  { id: "INV-1044", name: "INV-1044 draft", variant: "secondary" },
  { id: "INV-1045", name: "INV-1045 paid", variant: "success" }
];

export const ObjectItems = meta.story({
  render() {
    return (
      <div className="w-80 rounded border p-3">
        <BadgeOverflow
          getBadgeLabel={(invoice) => invoice.name}
          items={invoices}
          renderBadge={(invoice, label) => <Badge variant={invoice.variant}>{label}</Badge>}
        />
      </div>
    );
  }
});

ObjectItems.test("Labels each badge with getBadgeLabel", async ({ canvasElement }) => {
  const { overflow, visible } = readBadges(getRoots(canvasElement)[0]);
  await expect(visible.map((badge) => badge.textContent)).toEqual(
    invoices.slice(0, visible.length).map((invoice) => invoice.name)
  );
  await expect(overflow).toHaveTextContent(`+${invoices.length - visible.length}`);
});

export const HiddenTagsPopover = meta.story({
  render() {
    return (
      <div className="w-64 rounded border p-3">
        <BadgeOverflow
          items={tags}
          renderBadge={(_, label) => <Badge variant="secondary">{label}</Badge>}
          renderOverflow={(count) => (
            <Popover>
              <PopoverTrigger asChild>
                <Button aria-label={`Show ${count} more tags`} className="h-5.5" size="xs" variant="outline">
                  +{count}
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" aria-label="More tags" className="w-56">
                <PopoverHeader>
                  <PopoverTitle>More tags</PopoverTitle>
                </PopoverHeader>
                <ul className="flex flex-wrap gap-1">
                  {tags.slice(-count).map((tag) => (
                    <li key={tag}>
                      <Badge variant="secondary">{tag}</Badge>
                    </li>
                  ))}
                </ul>
              </PopoverContent>
            </Popover>
          )}
        />
      </div>
    );
  }
});

HiddenTagsPopover.test(
  "The overflow badge opens the tags that are hidden",
  async ({ canvas, canvasElement, userEvent }) => {
    const { visible } = readBadges(getRoots(canvasElement)[0]);
    await userEvent.click(canvas.getByRole("button", { name: /show \d+ more tags/i }));
    const dialog = await screen.findByRole("dialog", { name: "More tags" });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(tags.slice(visible.length));
  }
);
