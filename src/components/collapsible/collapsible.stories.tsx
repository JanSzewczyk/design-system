import {
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  FileIcon,
  FolderIcon,
  MaximizeIcon,
  MinimizeIcon
} from "lucide-react";
import * as React from "react";
import { expect, fn } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/card";
import { Field, FieldGroup, FieldLabel } from "~/components/field";
import { Input } from "~/components/input";
import { Tabs, TabsList, TabsTrigger } from "~/components/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./index";

const meta = preview.meta({
  component: Collapsible,
  subcomponents: { CollapsibleContent, CollapsibleTrigger },
  tags: ["new", "!autodocs"],
  title: "Components/Collapsible"
});

export const Playground = meta.story({
  args: {
    className: "flex w-[350px] flex-col gap-2",
    defaultOpen: false,
    disabled: false,
    onOpenChange: fn()
  },
  render(args) {
    return (
      <Collapsible {...args}>
        <div className="flex items-center justify-between gap-4 px-4">
          <h4 className="text-sm font-semibold">Order #4189</h4>
          <CollapsibleTrigger asChild>
            <Button className="size-8" size="icon" variant="ghost">
              <ChevronsUpDownIcon />
              <span className="sr-only">Toggle details</span>
            </Button>
          </CollapsibleTrigger>
        </div>
        <div className="flex items-center justify-between rounded border px-4 py-2 text-sm">
          <span className="text-muted-foreground">Status</span>
          <span className="font-medium">Shipped</span>
        </div>
        <CollapsibleContent className="flex flex-col gap-2">
          <div className="rounded border px-4 py-2 text-sm">
            <p className="font-medium">Shipping address</p>
            <p className="text-muted-foreground">100 Market St, San Francisco</p>
          </div>
          <div className="rounded border px-4 py-2 text-sm">
            <p className="font-medium">Items</p>
            <p className="text-muted-foreground">2x Studio Headphones</p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  }
});

Playground.test("Clicking the trigger shows and hides the content", async ({ args, canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Toggle details" });
  await expect(canvas.queryByText("Shipping address")).not.toBeInTheDocument();
  await userEvent.click(trigger);
  await expect(canvas.getByText("Shipping address")).toBeVisible();
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);
  await userEvent.click(trigger);
  await expect(canvas.queryByText("Shipping address")).not.toBeInTheDocument();
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
});

Playground.test("Enter and Space toggle the content", async ({ canvas, userEvent }) => {
  await userEvent.tab();
  await expect(canvas.getByRole("button", { name: "Toggle details" })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect(canvas.getByText("Shipping address")).toBeVisible();
  await userEvent.keyboard(" ");
  await expect(canvas.queryByText("Shipping address")).not.toBeInTheDocument();
});

Playground.test(
  "The trigger tells assistive technology what it opens",
  async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Toggle details" });
    const content = canvasElement.querySelector("[data-slot=collapsible-content]");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).not.toHaveAttribute("aria-controls");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(content).toHaveAttribute("id", trigger.getAttribute("aria-controls"));
  }
);

Playground.test(
  "Every part has a data-slot and follows the open state",
  async ({ canvas, canvasElement, userEvent }) => {
    const parts = ["collapsible", "collapsible-trigger", "collapsible-content"].map((slot) =>
      canvasElement.querySelector(`[data-slot=${slot}]`)
    );
    for (const part of parts) {
      await expect(part).toHaveAttribute("data-state", "closed");
    }
    await userEvent.click(canvas.getByRole("button", { name: "Toggle details" }));
    for (const part of parts) {
      await expect(part).toHaveAttribute("data-state", "open");
    }
  }
);

export const DefaultOpen = meta.story({
  args: {
    className: "w-64",
    defaultOpen: true
  },
  render(args) {
    return (
      <Collapsible {...args}>
        <CollapsibleTrigger asChild>
          <Button className="w-full justify-between" variant="outline">
            Release notes
            <ChevronsUpDownIcon />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-2 rounded border p-4 text-sm">
          Invoices can now be filtered by status and date range.
        </CollapsibleContent>
      </Collapsible>
    );
  }
});

DefaultOpen.test("The content is visible at the start", async ({ canvas }) => {
  await expect(canvas.getByText(/invoices can now be filtered/i)).toBeVisible();
  await expect(canvas.getByRole("button", { name: "Release notes" })).toHaveAttribute("aria-expanded", "true");
});

export const Controlled = meta.story({
  render() {
    const [open, setOpen] = React.useState(false);

    return (
      <div className="flex w-64 flex-col gap-2">
        <Button onClick={() => setOpen(true)} variant="secondary">
          Show the delivery note
        </Button>
        <Collapsible onOpenChange={setOpen} open={open}>
          <CollapsibleTrigger asChild>
            <Button className="w-full justify-between" variant="outline">
              {open ? "Hide note" : "Show note"}
              <ChevronsUpDownIcon />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2 rounded border p-4 text-sm">
            Leave the parcel at the reception desk.
          </CollapsibleContent>
        </Collapsible>
      </div>
    );
  }
});

Controlled.test("Your own state and the trigger both change the content", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Show the delivery note" }));
  await expect(canvas.getByText(/reception desk/i)).toBeVisible();
  await userEvent.click(canvas.getByRole("button", { name: "Hide note" }));
  await expect(canvas.queryByText(/reception desk/i)).not.toBeInTheDocument();
  await expect(canvas.getByRole("button", { name: "Show note" })).toBeVisible();
});

export const Disabled = meta.story({
  args: {
    className: "w-64",
    disabled: true
  },
  render(args) {
    return (
      <Collapsible {...args}>
        <CollapsibleTrigger asChild>
          <Button className="w-full justify-between" variant="outline">
            Billing history
            <ChevronsUpDownIcon />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-2 rounded border p-4 text-sm">3 invoices paid this year.</CollapsibleContent>
      </Collapsible>
    );
  }
});

Disabled.test("The trigger is disabled and the content stays hidden", async ({ canvas, canvasElement }) => {
  await expect(canvas.getByRole("button", { name: "Billing history" })).toBeDisabled();
  await expect(canvas.queryByText(/3 invoices/i)).not.toBeInTheDocument();
  await expect(canvasElement.querySelectorAll("[data-slot^=collapsible][data-disabled]")).toHaveLength(3);
});

export const InCard = meta.story({
  render() {
    return (
      <Card className="mx-auto w-full max-w-sm">
        <CardContent>
          <Collapsible className="data-[state=open]:bg-muted rounded">
            <CollapsibleTrigger asChild>
              <Button className="group w-full" variant="ghost">
                Product details
                <ChevronDownIcon className="ml-auto group-data-[state=open]:rotate-180" />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col items-start gap-2 p-2.5 pt-0 text-sm">
              <div>This panel can be expanded or collapsed to reveal additional content.</div>
              <Button size="xs">Learn More</Button>
            </CollapsibleContent>
          </Collapsible>
        </CardContent>
      </Card>
    );
  }
});

export const SettingsPanel = meta.story({
  render() {
    const [isOpen, setIsOpen] = React.useState(false);
    const id = React.useId();

    return (
      <Card className="mx-auto w-full max-w-xs" size="sm">
        <CardHeader>
          <CardTitle>Radius</CardTitle>
          <CardDescription>Set the corner radius of the element.</CardDescription>
        </CardHeader>
        <CardContent>
          <Collapsible className="flex items-start gap-2" onOpenChange={setIsOpen} open={isOpen}>
            <FieldGroup className="grid w-full grid-cols-2 gap-2">
              <Field>
                <FieldLabel className="sr-only" htmlFor={`${id}-top-left`}>
                  Top left
                </FieldLabel>
                <Input defaultValue={0} id={`${id}-top-left`} placeholder="0" />
              </Field>
              <Field>
                <FieldLabel className="sr-only" htmlFor={`${id}-top-right`}>
                  Top right
                </FieldLabel>
                <Input defaultValue={0} id={`${id}-top-right`} placeholder="0" />
              </Field>
              <CollapsibleContent className="col-span-full grid grid-cols-subgrid gap-2">
                <Field>
                  <FieldLabel className="sr-only" htmlFor={`${id}-bottom-left`}>
                    Bottom left
                  </FieldLabel>
                  <Input defaultValue={0} id={`${id}-bottom-left`} placeholder="0" />
                </Field>
                <Field>
                  <FieldLabel className="sr-only" htmlFor={`${id}-bottom-right`}>
                    Bottom right
                  </FieldLabel>
                  <Input defaultValue={0} id={`${id}-bottom-right`} placeholder="0" />
                </Field>
              </CollapsibleContent>
            </FieldGroup>
            <CollapsibleTrigger asChild>
              <Button size="icon" variant="outline">
                {isOpen ? <MinimizeIcon /> : <MaximizeIcon />}
                <span className="sr-only">Toggle all corners</span>
              </Button>
            </CollapsibleTrigger>
          </Collapsible>
        </CardContent>
      </Card>
    );
  }
});

SettingsPanel.test("The trigger adds the two remaining fields", async ({ canvas, userEvent }) => {
  await expect(canvas.getAllByRole("textbox")).toHaveLength(2);
  await userEvent.click(canvas.getByRole("button", { name: "Toggle all corners" }));
  await expect(canvas.getAllByRole("textbox")).toHaveLength(4);
  await expect(canvas.getByRole("textbox", { name: "Bottom right" })).toBeVisible();
});

type FileTreeItem = { name: string } | { name: string; items: FileTreeItem[] };

export const FileTree = meta.story({
  render() {
    const fileTree: FileTreeItem[] = [
      {
        items: [
          {
            items: [
              { name: "button.tsx" },
              { name: "card.tsx" },
              { name: "dialog.tsx" },
              { name: "input.tsx" },
              { name: "select.tsx" },
              { name: "table.tsx" }
            ],
            name: "ui"
          },
          { name: "login-form.tsx" },
          { name: "register-form.tsx" }
        ],
        name: "components"
      },
      {
        items: [{ name: "utils.ts" }, { name: "cn.ts" }, { name: "api.ts" }],
        name: "lib"
      },
      {
        items: [{ name: "use-media-query.ts" }, { name: "use-debounce.ts" }, { name: "use-local-storage.ts" }],
        name: "hooks"
      },
      {
        items: [{ name: "index.d.ts" }, { name: "api.d.ts" }],
        name: "types"
      },
      {
        items: [{ name: "favicon.ico" }, { name: "logo.svg" }, { name: "images" }],
        name: "public"
      },
      { name: "app.tsx" },
      { name: "layout.tsx" },
      { name: "globals.css" },
      { name: "package.json" },
      { name: "tsconfig.json" },
      { name: "README.md" },
      { name: ".gitignore" }
    ];

    const renderItem = (fileItem: FileTreeItem) => {
      if ("items" in fileItem) {
        return (
          <Collapsible key={fileItem.name}>
            <CollapsibleTrigger asChild>
              <Button
                className="group hover:bg-accent hover:text-accent-foreground w-full justify-start transition-none"
                size="sm"
                variant="ghost"
              >
                <ChevronRightIcon className="transition-transform group-data-[state=open]:rotate-90" />
                <FolderIcon />
                {fileItem.name}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-1 ml-5">
              <div className="flex flex-col gap-1">{fileItem.items.map((child) => renderItem(child))}</div>
            </CollapsibleContent>
          </Collapsible>
        );
      }
      return (
        <Button className="text-foreground w-full justify-start gap-2" key={fileItem.name} size="sm" variant="link">
          <FileIcon />
          <span>{fileItem.name}</span>
        </Button>
      );
    };

    return (
      <Card className="mx-auto w-full max-w-[16rem] gap-2" size="sm">
        <CardHeader>
          <Tabs defaultValue="explorer">
            <TabsList className="w-full">
              <TabsTrigger value="explorer">Explorer</TabsTrigger>
              <TabsTrigger value="settings">Outline</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-1">{fileTree.map((item) => renderItem(item))}</div>
        </CardContent>
      </Card>
    );
  }
});

FileTree.test("A nested folder opens without changing its parent or siblings", async ({ canvas, userEvent }) => {
  const parent = canvas.getByRole("button", { name: "components" });
  await userEvent.click(parent);
  await userEvent.click(canvas.getByRole("button", { name: "ui" }));
  await expect(canvas.getByRole("button", { name: "button.tsx" })).toBeVisible();
  await expect(parent).toHaveAttribute("aria-expanded", "true");
  await expect(canvas.getByRole("button", { name: "lib" })).toHaveAttribute("aria-expanded", "false");
});

export const RightToLeft = meta.story({
  args: {
    className: "flex w-[350px] flex-col gap-2",
    dir: "rtl"
  },
  render(args) {
    return (
      <Collapsible {...args}>
        <div className="flex items-center justify-between gap-4 px-4">
          <h4 className="text-sm font-semibold">الطلب #4189</h4>
          <CollapsibleTrigger asChild>
            <Button className="size-8" size="icon" variant="ghost">
              <ChevronsUpDownIcon />
              <span className="sr-only">Toggle details</span>
            </Button>
          </CollapsibleTrigger>
        </div>
        <div className="flex items-center justify-between rounded border px-4 py-2 text-sm">
          <span className="text-muted-foreground">الحالة</span>
          <span className="font-medium">تم الشحن</span>
        </div>
        <CollapsibleContent className="flex flex-col gap-2">
          <div className="rounded border px-4 py-2 text-sm">
            <p className="font-medium">عنوان الشحن</p>
            <p className="text-muted-foreground">100 Market St, San Francisco</p>
          </div>
          <div className="rounded border px-4 py-2 text-sm">
            <p className="font-medium">العناصر</p>
            <p className="text-muted-foreground">2x سماعات الاستوديو</p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  }
});
