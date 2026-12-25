import { FileCodeIcon, FileJsonIcon, PencilIcon, TrashIcon } from "lucide-react";
import * as React from "react";
import { expect } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "~/components/button";

import { FileTree, FileTreeActions, FileTreeFile, FileTreeFolder, FileTreeIcon, FileTreeName } from "./index";

const meta = preview.meta({
  argTypes: {
    selectedPath: {
      control: "select",
      options: [
        "app/layout.tsx",
        "app/page.tsx",
        "components/ui/button.tsx",
        "components/login-form.tsx",
        "package.json"
      ]
    }
  },
  component: FileTree,
  subcomponents: { FileTreeActions, FileTreeFile, FileTreeFolder, FileTreeIcon, FileTreeName },
  tags: ["new", "!autodocs"],
  title: "Components/File Tree"
});

const ALL_FOLDERS = ["app", "components", "components/ui"];

export const Playground = meta.story({
  args: {
    className: "max-w-xs",
    selectedPath: "components/ui/button.tsx"
  },
  render(args) {
    const [selectedPath, setSelectedPath] = React.useState(args.selectedPath);

    React.useEffect(() => {
      setSelectedPath(args.selectedPath);
    }, [args.selectedPath]);

    return (
      <FileTree
        {...args}
        defaultExpanded={new Set(ALL_FOLDERS)}
        onSelect={(path) => {
          setSelectedPath(path);
          args.onSelect?.(path);
        }}
        selectedPath={selectedPath}
      >
        <FileTreeFolder name="app" path="app">
          <FileTreeFile name="layout.tsx" path="app/layout.tsx" />
          <FileTreeFile name="page.tsx" path="app/page.tsx" />
        </FileTreeFolder>
        <FileTreeFolder name="components" path="components">
          <FileTreeFolder name="ui" path="components/ui">
            <FileTreeFile name="button.tsx" path="components/ui/button.tsx" />
          </FileTreeFolder>
          <FileTreeFile name="login-form.tsx" path="components/login-form.tsx" />
        </FileTreeFolder>
        <FileTreeFile name="package.json" path="package.json" />
      </FileTree>
    );
  }
});

export const CollapsedFolders = meta.story({
  render() {
    const [selectedPath, setSelectedPath] = React.useState<string>();

    return (
      <FileTree className="max-w-xs" onSelect={setSelectedPath} selectedPath={selectedPath}>
        <FileTreeFolder name="src" path="src">
          <FileTreeFolder name="features" path="src/features">
            <FileTreeFile name="invoice-list.tsx" path="src/features/invoice-list.tsx" />
          </FileTreeFolder>
          <FileTreeFile name="main.tsx" path="src/main.tsx" />
        </FileTreeFolder>
        <FileTreeFile name="README.md" path="README.md" />
      </FileTree>
    );
  }
});

export const DisabledFolder = meta.story({
  render() {
    return (
      <FileTree className="max-w-xs">
        <FileTreeFolder disabled name="node_modules" path="node_modules">
          <FileTreeFile name="react.js" path="node_modules/react.js" />
        </FileTreeFolder>
        <FileTreeFile name="package.json" path="package.json" />
      </FileTree>
    );
  }
});

export const ControlledExpansion = meta.story({
  render() {
    const [expanded, setExpanded] = React.useState(() => new Set(["src"]));

    return (
      <div className="flex max-w-xs flex-col gap-3">
        <div className="flex gap-2">
          <Button onClick={() => setExpanded(new Set(["src", "src/features"]))} size="sm" variant="outline">
            Expand all
          </Button>
          <Button onClick={() => setExpanded(new Set())} size="sm" variant="outline">
            Collapse all
          </Button>
        </div>
        <FileTree expanded={expanded} onExpandedChange={setExpanded}>
          <FileTreeFolder name="src" path="src">
            <FileTreeFolder name="features" path="src/features">
              <FileTreeFile name="invoice-list.tsx" path="src/features/invoice-list.tsx" />
              <FileTreeFile name="invoice-filters.tsx" path="src/features/invoice-filters.tsx" />
            </FileTreeFolder>
            <FileTreeFile name="main.tsx" path="src/main.tsx" />
          </FileTreeFolder>
        </FileTree>
        <p className="text-muted-foreground text-xs">
          Open folders: {expanded.size === 0 ? "none" : [...expanded].join(", ")}
        </p>
      </div>
    );
  }
});

export const WithActions = meta.story({
  render() {
    const [selectedPath, setSelectedPath] = React.useState("src/invoice-list.tsx");

    return (
      <FileTree
        className="max-w-sm"
        defaultExpanded={new Set(["src"])}
        onSelect={setSelectedPath}
        selectedPath={selectedPath}
      >
        <FileTreeFolder name="src" path="src">
          {["invoice-list.tsx", "invoice-filters.tsx"].map((name) => (
            <FileTreeFile key={name} name={name} path={`src/${name}`}>
              <FileTreeActions>
                <Button aria-label={`Rename ${name}`} size="icon-xs" variant="ghost">
                  <PencilIcon />
                </Button>
                <Button aria-label={`Delete ${name}`} size="icon-xs" variant="ghost">
                  <TrashIcon />
                </Button>
              </FileTreeActions>
            </FileTreeFile>
          ))}
        </FileTreeFolder>
      </FileTree>
    );
  }
});

export const CustomFileIcons = meta.story({
  render() {
    return (
      <FileTree className="max-w-xs" defaultExpanded={new Set(["app"])}>
        <FileTreeFolder name="app" path="app">
          <FileTreeFile icon={<FileCodeIcon className="text-primary-text" />} name="page.tsx" path="app/page.tsx" />
          <FileTreeFile
            icon={<FileJsonIcon className="text-warning" />}
            name="manifest.json"
            path="app/manifest.json"
          />
        </FileTreeFolder>
      </FileTree>
    );
  }
});

Playground.test("Renders the tree with data-slot attributes", async ({ canvasElement }) => {
  await expect(canvasElement.querySelector('[data-slot="file-tree"]')).toBeInTheDocument();
  await expect(canvasElement.querySelectorAll('[data-slot="file-tree-folder"]')).toHaveLength(3);
  await expect(canvasElement.querySelectorAll('[data-slot="file-tree-file"]')).toHaveLength(5);
});

Playground.test("Marks the selected file with aria-current", async ({ canvas }) => {
  await expect(canvas.getByRole("button", { name: "button.tsx" })).toHaveAttribute("aria-current", "true");
  await expect(canvas.getByRole("button", { name: "page.tsx" })).not.toHaveAttribute("aria-current");
});

Playground.test("Clicking a file moves the selection to it", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "page.tsx" }));

  await expect(canvas.getByRole("button", { name: "page.tsx" })).toHaveAttribute("aria-current", "true");
  await expect(canvas.getByRole("button", { name: "button.tsx" })).not.toHaveAttribute("aria-current");
});

CollapsedFolders.test("Folders start closed and hide their files", async ({ canvas }) => {
  await expect(canvas.getByRole("button", { name: "src" })).toHaveAttribute("aria-expanded", "false");
  await expect(canvas.queryByRole("button", { name: "main.tsx" })).not.toBeInTheDocument();
});

CollapsedFolders.test("Clicking a folder opens and closes it", async ({ canvas, userEvent, step }) => {
  const folder = canvas.getByRole("button", { name: "src" });

  await step("Open the folder", async () => {
    await userEvent.click(folder);
    await expect(folder).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByRole("button", { name: "main.tsx" })).toBeVisible();
  });

  await step("Close the folder", async () => {
    await userEvent.click(folder);
    await expect(folder).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.queryByRole("button", { name: "main.tsx" })).not.toBeInTheDocument();
  });
});

CollapsedFolders.test("Enter on a focused folder toggles it", async ({ canvas, userEvent }) => {
  const folder = canvas.getByRole("button", { name: "src" });

  folder.focus();
  await userEvent.keyboard("{Enter}");

  await expect(folder).toHaveAttribute("aria-expanded", "true");
});

CollapsedFolders.test("Space on a focused file selects it", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "src" }));
  const file = canvas.getByRole("button", { name: "main.tsx" });

  file.focus();
  await userEvent.keyboard(" ");

  await expect(file).toHaveAttribute("aria-current", "true");
});

CollapsedFolders.test("Clicking a folder does not select it", async ({ canvas, userEvent }) => {
  const folder = canvas.getByRole("button", { name: "src" });

  await userEvent.click(folder);

  await expect(folder).not.toHaveAttribute("aria-current");
});

CollapsedFolders.test("A closed folder inside an open one keeps its chevron closed", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "src" }));
  const nested = canvas.getByRole("button", { name: "features" });

  await expect(nested).toHaveAttribute("aria-expanded", "false");
  await expect(getComputedStyle(nested.querySelector("svg") as SVGElement).rotate).toBe("none");
});

DisabledFolder.test("A disabled folder does not open", async ({ canvas }) => {
  const folder = canvas.getByRole("button", { name: "node_modules" });

  await expect(folder).toBeDisabled();
  folder.click();

  await expect(folder).toHaveAttribute("aria-expanded", "false");
  await expect(canvas.queryByRole("button", { name: "react.js" })).not.toBeInTheDocument();
});

ControlledExpansion.test("Expand all opens every folder and reports them", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Expand all" }));

  await expect(canvas.getByRole("button", { name: "invoice-list.tsx" })).toBeVisible();
  await expect(canvas.getByText("Open folders: src, src/features")).toBeVisible();
});

ControlledExpansion.test("Clicking a folder reports the new open set", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "features" }));

  await expect(canvas.getByText("Open folders: src, src/features")).toBeVisible();
});

ControlledExpansion.test("Collapse all closes every folder", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Collapse all" }));

  await expect(canvas.getByRole("button", { name: "src" })).toHaveAttribute("aria-expanded", "false");
  await expect(canvas.getByText("Open folders: none")).toBeVisible();
});

WithActions.test("Renders actions next to the file button, not inside it", async ({ canvas }) => {
  const rename = canvas.getByRole("button", { name: "Rename invoice-list.tsx" });

  await expect(rename.closest('[data-slot="file-tree-actions"]')).toBeInTheDocument();
  await expect(rename.closest('[data-slot="file-tree-file"] > button')).toBeNull();
});

WithActions.test("Clicking an action does not change the selection", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Delete invoice-filters.tsx" }));

  await expect(canvas.getByRole("button", { name: "invoice-list.tsx" })).toHaveAttribute("aria-current", "true");
  await expect(canvas.getByRole("button", { name: "invoice-filters.tsx" })).not.toHaveAttribute("aria-current");
});
