import { CopyIcon, TagIcon } from "lucide-react";
import * as React from "react";
import { expect, fn } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "~/components/button";

import {
  BranchGraph,
  BranchGraphActions,
  BranchGraphBranch,
  BranchGraphContent,
  BranchGraphDescription,
  BranchGraphGroup,
  BranchGraphGroupContent,
  BranchGraphGroupTrigger,
  BranchGraphHeader,
  BranchGraphItem,
  BranchGraphLabel,
  BranchGraphTitle
} from "./index";

type Commit = {
  id: string;
  parents: Array<string>;
  message: string;
  author: string;
  date: string;
  branch?: string;
  tag?: string;
};

const mergedHistory: Array<Commit> = [
  {
    author: "Anna Nowak",
    branch: "main",
    date: "2 hours ago",
    id: "9f2c1ab",
    message: "Merge branch 'feature/invoice-filters'",
    parents: ["4d8e0b7", "c37a915"]
  },
  {
    author: "Jan Kowalski",
    branch: "feature/invoice-filters",
    date: "3 hours ago",
    id: "c37a915",
    message: "Add a date range to the invoice filters",
    parents: ["7b10e42"]
  },
  {
    author: "Anna Nowak",
    date: "5 hours ago",
    id: "4d8e0b7",
    message: "Fix rounding in the invoice total",
    parents: ["e5a6d03"],
    tag: "v2.1.1"
  },
  {
    author: "Jan Kowalski",
    date: "Yesterday",
    id: "7b10e42",
    message: "Filter invoices by status",
    parents: ["e5a6d03"]
  },
  {
    author: "Maria Lis",
    date: "2 days ago",
    id: "e5a6d03",
    message: "Show the invoice list",
    parents: ["1c94f8e"],
    tag: "v2.1.0"
  },
  { author: "Maria Lis", date: "3 days ago", id: "1c94f8e", message: "Set up the project", parents: [] }
];

const linearHistory: Array<Commit> = [
  {
    author: "Maria Lis",
    branch: "main",
    date: "Today",
    id: "b81d3f0",
    message: "Send a reminder for overdue invoices",
    parents: ["52ce7a9"]
  },
  {
    author: "Anna Nowak",
    date: "Yesterday",
    id: "52ce7a9",
    message: "Store the due date of an invoice",
    parents: ["06fa2d1"]
  },
  { author: "Maria Lis", date: "2 days ago", id: "06fa2d1", message: "Create an invoice", parents: [] }
];

const parallelHistory: Array<Commit> = [
  {
    author: "Jan Kowalski",
    branch: "feature/export",
    date: "1 hour ago",
    id: "a40c7e2",
    message: "Export invoices to CSV",
    parents: ["d19b5f6"]
  },
  {
    author: "Maria Lis",
    branch: "fix/tax-rate",
    date: "2 hours ago",
    id: "3e7f90d",
    message: "Read the tax rate from the settings",
    parents: ["8ac2b14"]
  },
  {
    author: "Anna Nowak",
    branch: "main",
    date: "4 hours ago",
    id: "8ac2b14",
    message: "Add a settings page",
    parents: ["f05d6c3"]
  },
  {
    author: "Jan Kowalski",
    date: "Yesterday",
    id: "d19b5f6",
    message: "Add an export button",
    parents: ["f05d6c3"]
  },
  { author: "Anna Nowak", date: "2 days ago", id: "f05d6c3", message: "Show the invoice details", parents: [] }
];

const octopusHistory: Array<Commit> = [
  {
    author: "Anna Nowak",
    branch: "main",
    date: "Today",
    id: "77d0a5c",
    message: "Merge the translations",
    parents: ["2b6e8f1", "e93c4d7", "50af1b8"]
  },
  { author: "Jan Kowalski", date: "Today", id: "50af1b8", message: "Translate to German", parents: ["2b6e8f1"] },
  { author: "Maria Lis", date: "Today", id: "e93c4d7", message: "Translate to Polish", parents: ["2b6e8f1"] },
  { author: "Anna Nowak", date: "Yesterday", id: "2b6e8f1", message: "Extract the texts", parents: [] }
];

function createCommit(id: string, branch: string | undefined, message: string, parents: Array<string>, tag?: string) {
  return { author: "Anna Nowak", branch, date: "This week", id, message, parents, tag } satisfies Commit;
}

const tangledHistory: Array<Commit> = [
  createCommit("a1f09c3", "main", "Merge the login hotfix", ["c84d2e7", "b93e6a1"], "v2.0.1"),
  createCommit("5d27b8e", "feature/search", "Highlight the matches", ["e06c9f4"]),
  createCommit("b93e6a1", "hotfix/login", "Fix the redirect after login", ["c84d2e7"]),
  createCommit("7fa1d30", "feature/billing", "Charge a saved card", ["19be5c8"]),
  createCommit("d62f8b5", "develop", "Merge the release back", ["84c0e9a", "f3a7716"]),
  createCommit("c84d2e7", undefined, "Merge the release", ["2e9b04d", "f3a7716"], "v2.0.0"),
  createCommit("f3a7716", "release/2.0", "Update the changelog", ["60d8ac2"]),
  createCommit("e06c9f4", undefined, "Rank the results", ["97b3f1e"]),
  createCommit("38ce5d9", "feature/export", "Merge develop into the export", ["ad4170b", "84c0e9a"]),
  createCommit("84c0e9a", undefined, "Merge the cache fix", ["0b6e2f8", "4c95a7d"]),
  createCommit("19be5c8", undefined, "Store a payment method", ["0b6e2f8"]),
  createCommit("4c95a7d", "fix/cache", "Clear the stale cache", ["0b6e2f8"]),
  createCommit("60d8ac2", undefined, "Freeze the version", ["0b6e2f8"]),
  createCommit("97b3f1e", undefined, "Index the documents", ["f81a3c6"]),
  createCommit("ad4170b", undefined, "Export to CSV", ["f81a3c6"]),
  createCommit("0b6e2f8", undefined, "Refresh the navigation", ["f81a3c6"]),
  createCommit("f81a3c6", undefined, "Set up the API", ["753dbe0"]),
  createCommit("2e9b04d", undefined, "Release the first version", ["ce20f94"], "v1.0.0"),
  createCommit("753dbe0", undefined, "Start the next version", ["ce20f94"]),
  createCommit("ce20f94", undefined, "Set up the project", [])
];

const LONG_LIVED_BRANCHES = ["main", "develop"];

/** Commits that follow one another, newest first. The last one is made from `parent`. */
function createRun(prefix: string, count: number, parent?: string): Array<Commit> {
  return Array.from({ length: count }, (_, index) => {
    const isLast = index === count - 1;
    const parents = isLast ? [parent].filter((id) => id !== undefined) : [`${prefix}${index + 1}`];
    return createCommit(`${prefix}${index}`, undefined, `Change ${count - index}`, parents);
  });
}

const featureRun = createRun("f", 12, "b2");
const olderRun = createRun("a", 36);
const longHistory: Array<Commit> = [
  createCommit("b4", "main", "Merge branch 'feature/reports'", ["b3", "f-head"]),
  createCommit("f-head", "feature/reports", "Print a report", ["f0"]),
  ...featureRun,
  createCommit("b3", undefined, "Fix the page title", ["b2"]),
  createCommit("b2", undefined, "Add a dashboard", ["a0"]),
  ...olderRun
];

function CommitContent({ commit }: { commit: Commit }) {
  return (
    <BranchGraphContent>
      <BranchGraphHeader>
        <BranchGraphTitle>{commit.message}</BranchGraphTitle>
        {commit.branch ? <BranchGraphBranch name={commit.branch} /> : null}
        {commit.tag ? (
          <BranchGraphLabel>
            <TagIcon />
            {commit.tag}
          </BranchGraphLabel>
        ) : null}
      </BranchGraphHeader>
      <BranchGraphDescription>
        {commit.author} · {commit.date} · <code>{commit.id}</code>
      </BranchGraphDescription>
    </BranchGraphContent>
  );
}

const meta = preview.meta({
  args: { nodes: mergedHistory },
  argTypes: {
    nodes: { control: false },
    selectedBranch: {
      control: "select",
      options: mergedHistory.flatMap(({ branch }) => branch ?? [])
    },
    selectedId: { control: "select", options: mergedHistory.map(({ id }) => id) },
    trunkId: { control: "text" }
  },
  component: BranchGraph,
  subcomponents: {
    BranchGraphActions,
    BranchGraphBranch,
    BranchGraphContent,
    BranchGraphDescription,
    BranchGraphGroup,
    BranchGraphGroupContent,
    BranchGraphGroupTrigger,
    BranchGraphHeader,
    BranchGraphItem,
    BranchGraphLabel,
    BranchGraphTitle
  },
  tags: ["new"],
  title: "Components/Branch Graph"
});

export const Playground = meta.story({
  args: { mergeLabel: "Merge", selectedId: "4d8e0b7" },
  argTypes: { nodes: { control: "object" } },
  render(args) {
    // The entries of the control are commits, not only the `id` and `parents` the graph reads.
    const commits = args.nodes as Array<Commit>;
    const [selectedId, setSelectedId] = React.useState(args.selectedId);

    React.useEffect(() => {
      setSelectedId(args.selectedId);
    }, [args.selectedId]);

    return (
      <BranchGraph
        {...args}
        className="max-w-2xl"
        nodes={commits}
        onSelect={(id) => {
          setSelectedId(id);
          args.onSelect?.(id);
        }}
        selectedId={selectedId}
      >
        {commits.map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <CommitContent commit={commit} />
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});

export const LinearHistory = meta.story({
  args: { nodes: linearHistory },
  render(args) {
    return (
      <BranchGraph {...args} className="max-w-2xl">
        {linearHistory.map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <CommitContent commit={commit} />
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});

export const MergedBranch = meta.story({
  render(args) {
    return (
      <BranchGraph {...args} className="max-w-2xl">
        {mergedHistory.map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <CommitContent commit={commit} />
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});

MergedBranch.test("Only the merge entry says that it is a merge", async ({ canvas }) => {
  const merges = mergedHistory.filter(({ parents }) => parents.length > 1);
  await expect(canvas.getAllByText("Merge")).toHaveLength(merges.length);
});

MergedBranch.test("Titles are plain text without onSelect", async ({ canvas }) => {
  await expect(canvas.getByText(mergedHistory[0].message)).toBeVisible();
  await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
});

MergedBranch.test("Every entry is an item of a list", async ({ canvas }) => {
  await expect(canvas.getByRole("list")).toBeVisible();
  await expect(canvas.getAllByRole("listitem")).toHaveLength(mergedHistory.length);
});

export const ParallelBranches = meta.story({
  args: { nodes: parallelHistory },
  render(args) {
    return (
      <BranchGraph {...args} className="max-w-2xl">
        {parallelHistory.map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <CommitContent commit={commit} />
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});

export const TrunkFirst = meta.story({
  args: { nodes: parallelHistory, trunkId: "8ac2b14" },
  render(args) {
    return (
      <BranchGraph {...args} className="max-w-2xl">
        {parallelHistory.map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <CommitContent commit={commit} />
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});

export const OctopusMerge = meta.story({
  args: { nodes: octopusHistory },
  render(args) {
    return (
      <BranchGraph {...args} className="max-w-2xl">
        {octopusHistory.map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <CommitContent commit={commit} />
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});

const PAGE_SIZE = 3;

export const TruncatedHistory = meta.story({
  render() {
    const [count, setCount] = React.useState(PAGE_SIZE);
    const commits = mergedHistory.slice(0, count);

    return (
      <div className="flex max-w-2xl flex-col items-start gap-2">
        <BranchGraph nodes={commits}>
          {commits.map((commit) => (
            <BranchGraphItem id={commit.id} key={commit.id}>
              <CommitContent commit={commit} />
            </BranchGraphItem>
          ))}
        </BranchGraph>
        {count < mergedHistory.length ? (
          <Button onClick={() => setCount(count + PAGE_SIZE)} size="sm" variant="outline">
            Load older commits
          </Button>
        ) : null}
      </div>
    );
  }
});

TruncatedHistory.test("Loading older commits adds them below the loaded ones", async ({ canvas, userEvent }) => {
  await expect(canvas.getAllByRole("listitem")).toHaveLength(PAGE_SIZE);
  await userEvent.click(canvas.getByRole("button", { name: "Load older commits" }));

  const items = canvas.getAllByRole("listitem");
  await expect(items).toHaveLength(mergedHistory.length);
  await expect(items[0]).toHaveTextContent(mergedHistory[0].message);
  await expect(items[PAGE_SIZE]).toHaveTextContent(mergedHistory[PAGE_SIZE].message);
});

export const SelectableItems = meta.story({
  args: { onSelect: fn() },
  render(args) {
    const [selectedId, setSelectedId] = React.useState<string>();

    return (
      <BranchGraph
        className="max-w-2xl"
        nodes={mergedHistory}
        onSelect={(id) => {
          setSelectedId(id);
          args.onSelect?.(id);
        }}
        selectedId={selectedId}
      >
        {mergedHistory.map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <CommitContent commit={commit} />
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});

SelectableItems.test("Clicking a title selects the entry", async ({ args, canvas, userEvent }) => {
  const [first, second] = mergedHistory;
  await userEvent.click(canvas.getByRole("button", { name: second.message }));

  await expect(args.onSelect).toHaveBeenCalledExactlyOnceWith(second.id);
  await expect(canvas.getByRole("button", { name: second.message })).toHaveAttribute("aria-current", "true");
  await expect(canvas.getByRole("button", { name: first.message })).not.toHaveAttribute("aria-current");
});

SelectableItems.test("The title's click area covers the whole row", async ({ canvas }) => {
  const title = canvas.getByRole("button", { name: mergedHistory[1].message });
  const row = canvas.getAllByRole("listitem")[1].getBoundingClientRect();

  await expect(document.elementFromPoint(row.right - 4, row.bottom - 4)).toBe(title);
  await expect(document.elementFromPoint(row.left + 4, row.top + 4)).toBe(title);
});

SelectableItems.test("Tab moves between entries and Enter and Space select them", async (context) => {
  const { args, canvas, userEvent } = context;
  const [first, second] = mergedHistory;

  await userEvent.tab();
  await expect(canvas.getByRole("button", { name: first.message })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect(args.onSelect).toHaveBeenLastCalledWith(first.id);

  await userEvent.tab();
  await expect(canvas.getByRole("button", { name: second.message })).toHaveFocus();
  await userEvent.keyboard(" ");
  await expect(args.onSelect).toHaveBeenLastCalledWith(second.id);
});

export const LinkedItems = meta.story({
  render(args) {
    return (
      <BranchGraph {...args} className="max-w-2xl">
        {mergedHistory.map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <BranchGraphContent>
              <BranchGraphHeader>
                <BranchGraphTitle asChild>
                  <a href={`#${commit.id}`}>{commit.message}</a>
                </BranchGraphTitle>
              </BranchGraphHeader>
              <BranchGraphDescription>
                {commit.author} · {commit.date}
              </BranchGraphDescription>
            </BranchGraphContent>
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});

LinkedItems.test("Titles are links and not buttons", async ({ canvas }) => {
  const [commit] = mergedHistory;
  await expect(canvas.getByRole("link", { name: commit.message })).toHaveAttribute("href", `#${commit.id}`);
  await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
});

export const WithActions = meta.story({
  args: { onSelect: fn() },
  render(args) {
    const [copiedId, setCopiedId] = React.useState<string>();

    return (
      <div className="flex max-w-2xl flex-col gap-2">
        <BranchGraph {...args}>
          {mergedHistory.map((commit) => (
            <BranchGraphItem id={commit.id} key={commit.id}>
              <CommitContent commit={commit} />
              <BranchGraphActions>
                <Button
                  aria-label={`Copy the hash ${commit.id}`}
                  onClick={() => setCopiedId(commit.id)}
                  size="icon-xs"
                  variant="ghost"
                >
                  <CopyIcon />
                </Button>
              </BranchGraphActions>
            </BranchGraphItem>
          ))}
        </BranchGraph>
        <p className="text-mute" role="status">
          {copiedId ? `Copied ${copiedId}` : "Nothing copied yet"}
        </p>
      </div>
    );
  }
});

WithActions.test("Clicking an action does not select the entry", async ({ args, canvas, userEvent }) => {
  const [{ id }] = mergedHistory;
  await userEvent.click(canvas.getByRole("button", { name: `Copy the hash ${id}` }));

  await expect(canvas.getByRole("status")).toHaveTextContent(`Copied ${id}`);
  await expect(args.onSelect).not.toHaveBeenCalled();
});

export const ControlsInContent = meta.story({
  args: { onSelect: fn() },
  render(args) {
    const [copiedId, setCopiedId] = React.useState<string>();

    return (
      <div className="flex max-w-2xl flex-col gap-2">
        <BranchGraph {...args}>
          {mergedHistory.map((commit) => (
            <BranchGraphItem id={commit.id} key={commit.id}>
              <BranchGraphContent>
                <BranchGraphHeader>
                  <BranchGraphTitle>{commit.message}</BranchGraphTitle>
                  {commit.branch ? (
                    <BranchGraphLabel asChild>
                      <a href={`#${commit.branch}`}>{commit.branch}</a>
                    </BranchGraphLabel>
                  ) : null}
                  {commit.tag ? (
                    <BranchGraphLabel variant="outline">
                      <TagIcon />
                      <a href={`#${commit.tag}`}>{commit.tag}</a>
                    </BranchGraphLabel>
                  ) : null}
                </BranchGraphHeader>
                <BranchGraphDescription>
                  {commit.author} ·{" "}
                  <Button onClick={() => setCopiedId(commit.id)} size="xs" variant="link">
                    Copy {commit.id}
                  </Button>
                </BranchGraphDescription>
              </BranchGraphContent>
            </BranchGraphItem>
          ))}
        </BranchGraph>
        <p className="text-mute" role="status">
          {copiedId ? `Copied ${copiedId}` : "Nothing copied yet"}
        </p>
      </div>
    );
  }
});

ControlsInContent.test("A button in the description does not select the entry", async (context) => {
  const { args, canvas, userEvent } = context;
  const [{ id }] = mergedHistory;
  const button = canvas.getByRole("button", { name: `Copy ${id}` });
  const { bottom, left, right, top } = button.getBoundingClientRect();

  await expect(document.elementFromPoint((left + right) / 2, (top + bottom) / 2)).toBe(button);
  await userEvent.click(button);
  await expect(canvas.getByRole("status")).toHaveTextContent(`Copied ${id}`);
  await expect(args.onSelect).not.toHaveBeenCalled();
});

ControlsInContent.test("Label links are above the click area of the row", async ({ canvas }) => {
  const names = mergedHistory.flatMap(({ branch, tag }) => [branch, tag]).filter(Boolean);

  for (const name of names) {
    const link = canvas.getByRole("link", { name });
    const { bottom, left, right, top } = link.getBoundingClientRect();
    await expect(document.elementFromPoint((left + right) / 2, (top + bottom) / 2)).toBe(link);
  }
});

export const MultilineContent = meta.story({
  render(args) {
    return (
      <BranchGraph {...args} className="max-w-sm">
        {mergedHistory.map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <BranchGraphContent>
              <BranchGraphHeader>
                <BranchGraphTitle>{commit.message}</BranchGraphTitle>
                {commit.branch ? <BranchGraphLabel>{commit.branch}</BranchGraphLabel> : null}
              </BranchGraphHeader>
              <BranchGraphDescription>
                {commit.author} changed this {commit.date.toLowerCase()}. The reviewers checked the totals, the filters
                and the empty state before the change was released.
              </BranchGraphDescription>
            </BranchGraphContent>
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});

export const BranchColors = meta.story({
  args: {
    branchColors: {
      develop: "primary",
      "feature/billing": "var(--chart-2)",
      "feature/export": "foreground",
      "feature/search": "muted",
      "fix/cache": "error",
      "hotfix/login": "error",
      main: "success",
      "release/2.0": "warning"
    },
    branchOrder: LONG_LIVED_BRANCHES,
    trunkId: "a1f09c3"
  },
  render(args) {
    return (
      <BranchGraph {...args} className="max-w-2xl" nodes={tangledHistory}>
        {tangledHistory.map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <CommitContent commit={commit} />
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});

export const SelectableBranches = meta.story({
  args: {
    branchOrder: LONG_LIVED_BRANCHES,
    onBranchSelect: fn(),
    onSelect: fn(),
    trunkId: "a1f09c3"
  },
  render(args) {
    const [selectedBranch, setSelectedBranch] = React.useState(args.selectedBranch);

    React.useEffect(() => {
      setSelectedBranch(args.selectedBranch);
    }, [args.selectedBranch]);

    return (
      <BranchGraph
        {...args}
        className="max-w-2xl"
        nodes={tangledHistory}
        onBranchSelect={(branch) => {
          setSelectedBranch(branch);
          args.onBranchSelect?.(branch);
        }}
        selectedBranch={selectedBranch}
      >
        {tangledHistory.map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <CommitContent commit={commit} />
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});

SelectableBranches.test("Clicking a branch selects it and clicking it again clears it", async (context) => {
  const { args, canvas, userEvent } = context;
  const branch = canvas.getByRole("button", { name: "develop" });
  await expect(branch).toHaveAttribute("aria-pressed", "false");

  await userEvent.click(branch);
  await expect(args.onBranchSelect).toHaveBeenLastCalledWith("develop");
  await expect(branch).toHaveAttribute("aria-pressed", "true");

  await userEvent.click(branch);
  await expect(args.onBranchSelect).toHaveBeenLastCalledWith(undefined);
  await expect(branch).toHaveAttribute("aria-pressed", "false");
  await expect(args.onSelect).not.toHaveBeenCalled();
});

export const SelectedBranch = SelectableBranches.extend({ args: { selectedBranch: "develop" } });

SelectedBranch.test("Only the entries of other branches are dimmed", async ({ canvas }) => {
  const developMessages = ["Merge the release back", "Merge the cache fix", "Refresh the navigation", "Set up the API"];
  const rows = canvas.getAllByRole("listitem");
  const clearRows = rows.filter((row) => !row.hasAttribute("data-dimmed"));

  await expect(clearRows).toHaveLength(developMessages.length + 1);
  for (const [index, message] of [...developMessages, "Start the next version"].entries()) {
    await expect(clearRows[index]).toHaveTextContent(message);
  }
});

export const CollapsedGroups = meta.story({
  args: { onSelect: fn() },
  render(args) {
    function renderCommit(commit: Commit) {
      return (
        <BranchGraphItem id={commit.id} key={commit.id}>
          <CommitContent commit={commit} />
        </BranchGraphItem>
      );
    }

    return (
      <BranchGraph {...args} className="max-w-2xl" nodes={longHistory}>
        {longHistory.slice(0, 2).map(renderCommit)}
        <BranchGraphGroup ids={featureRun.map(({ id }) => id)}>
          <BranchGraphGroupTrigger>{featureRun.length} commits on feature/reports</BranchGraphGroupTrigger>
          <BranchGraphGroupContent>{featureRun.map(renderCommit)}</BranchGraphGroupContent>
        </BranchGraphGroup>
        {longHistory.slice(2 + featureRun.length, -olderRun.length).map(renderCommit)}
        <BranchGraphGroup ids={olderRun.map(({ id }) => id)}>
          <BranchGraphGroupTrigger>{olderRun.length} older commits</BranchGraphGroupTrigger>
          <BranchGraphGroupContent>{olderRun.map(renderCommit)}</BranchGraphGroupContent>
        </BranchGraphGroup>
      </BranchGraph>
    );
  }
});

CollapsedGroups.test("Opening a group shows its entries and keeps the focus", async ({ args, canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: `${olderRun.length} older commits` });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(canvas.queryByText(olderRun[0].message)).not.toBeInTheDocument();

  await userEvent.click(trigger);
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(trigger).toHaveFocus();
  await expect(canvas.getByText(olderRun[0].message)).toBeVisible();

  await userEvent.keyboard("{Enter}");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(canvas.queryByText(olderRun[0].message)).not.toBeInTheDocument();
  await expect(args.onSelect).not.toHaveBeenCalled();
});

CollapsedGroups.test("The trigger's click area covers the whole row", async ({ canvas }) => {
  const trigger = canvas.getByRole("button", { name: `${featureRun.length} commits on feature/reports` });
  const row = canvas.getAllByRole("listitem")[2].getBoundingClientRect();

  await expect(document.elementFromPoint(row.left + 4, row.top + 4)).toBe(trigger);
  await expect(document.elementFromPoint(row.right - 4, row.bottom - 4)).toBe(trigger);
});

export const SelectionInGroup = CollapsedGroups.extend({ args: { selectedId: featureRun[4].id } });

SelectionInGroup.test("A closed group marks that it holds the selected entry", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: `${featureRun.length} commits on feature/reports` });
  await expect(trigger).toHaveAttribute("aria-current", "true");

  await userEvent.click(trigger);
  await expect(trigger).not.toHaveAttribute("aria-current");
  await expect(canvas.getByRole("button", { name: featureRun[4].message })).toHaveAttribute("aria-current", "true");
});

export const OpenGroup = meta.story({
  render(args) {
    return (
      <BranchGraph {...args} className="max-w-2xl" nodes={longHistory}>
        {longHistory.slice(0, 2).map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <CommitContent commit={commit} />
          </BranchGraphItem>
        ))}
        <BranchGraphGroup defaultOpen ids={featureRun.map(({ id }) => id)}>
          <BranchGraphGroupTrigger>{featureRun.length} commits on feature/reports</BranchGraphGroupTrigger>
          <BranchGraphGroupContent>
            {featureRun.map((commit) => (
              <BranchGraphItem id={commit.id} key={commit.id}>
                <CommitContent commit={commit} />
              </BranchGraphItem>
            ))}
          </BranchGraphGroupContent>
        </BranchGraphGroup>
        {longHistory.slice(2 + featureRun.length, 4 + featureRun.length).map((commit) => (
          <BranchGraphItem id={commit.id} key={commit.id}>
            <CommitContent commit={commit} />
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});

const versions = [
  { author: "Maria Lis", id: "v5", name: "Final offer", parents: ["v3", "v4"], status: "Current" },
  { author: "Jan Kowalski", id: "v4", name: "Offer with a yearly discount", parents: ["v2"] },
  { author: "Maria Lis", id: "v3", name: "Offer with corrected prices", parents: ["v2"] },
  { author: "Maria Lis", id: "v2", name: "Offer after the first call", parents: ["v1"] },
  { author: "Anna Nowak", id: "v1", name: "Draft", parents: [] }
];

export const DocumentVersions = meta.story({
  args: { mergeLabel: "Combined version", nodes: versions },
  render(args) {
    return (
      <BranchGraph {...args} className="max-w-md">
        {versions.map((version) => (
          <BranchGraphItem id={version.id} key={version.id}>
            <BranchGraphContent>
              <BranchGraphHeader>
                <BranchGraphTitle>{version.name}</BranchGraphTitle>
                {version.status ? <BranchGraphLabel variant="success">{version.status}</BranchGraphLabel> : null}
              </BranchGraphHeader>
              <BranchGraphDescription>{version.author}</BranchGraphDescription>
            </BranchGraphContent>
          </BranchGraphItem>
        ))}
      </BranchGraph>
    );
  }
});
