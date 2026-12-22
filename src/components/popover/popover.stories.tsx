import * as React from "react";

import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "../button";
import { Field, FieldGroup, FieldLabel } from "../field";
import { Input } from "../input";
import { Label } from "../label";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from ".";

const meta = preview.meta({
  argTypes: {
    defaultOpen: { control: false },
    open: { control: false }
  },
  component: Popover,
  subcomponents: {
    PopoverAnchor,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger
  },
  tags: ["new", "!autodocs"],
  title: "Components/Popover"
});

export const Playground = meta.story({
  args: {
    modal: false,
    onOpenChange: fn()
  },
  render(args) {
    return (
      <Popover {...args}>
        <PopoverTrigger asChild>
          <Button variant="outline">Open popover</Button>
        </PopoverTrigger>
        <PopoverContent aria-labelledby="playground-title" className="w-80">
          <div className="grid gap-4">
            <div className="space-y-2">
              <h4 className="leading-none font-medium" id="playground-title">
                Dimensions
              </h4>
              <p className="text-muted-foreground text-sm">Set the dimensions for the layer.</p>
            </div>
            <div className="grid gap-2">
              <div className="grid grid-cols-3 items-center gap-4">
                <Label htmlFor="playground-width">Width</Label>
                <Input className="col-span-2 h-8" defaultValue="100%" id="playground-width" />
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <Label htmlFor="playground-max-width">Max. width</Label>
                <Input className="col-span-2 h-8" defaultValue="300px" id="playground-max-width" />
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <Label htmlFor="playground-height">Height</Label>
                <Input className="col-span-2 h-8" defaultValue="25px" id="playground-height" />
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <Label htmlFor="playground-max-height">Max. height</Label>
                <Input className="col-span-2 h-8" defaultValue="none" id="playground-max-height" />
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    );
  }
});

Playground.test("Clicking the trigger opens and closes the popover", async ({ args, canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Open popover" });
  await expect(trigger).toHaveAttribute("data-slot", "popover-trigger");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

  await userEvent.click(trigger);
  const content = await screen.findByRole("dialog");
  await waitFor(() => expect(content).toBeVisible());
  await expect(content).toHaveAttribute("data-slot", "popover-content");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);

  await userEvent.click(trigger);
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
});

Playground.test("Enter on the trigger opens the popover", async ({ canvas, userEvent }) => {
  canvas.getByRole("button", { name: "Open popover" }).focus();
  await userEvent.keyboard("{Enter}");
  await expect(await screen.findByRole("dialog")).toBeInTheDocument();
});

Playground.test("Space on the trigger opens the popover", async ({ canvas, userEvent }) => {
  canvas.getByRole("button", { name: "Open popover" }).focus();
  await userEvent.keyboard(" ");
  await expect(await screen.findByRole("dialog")).toBeInTheDocument();
});

Playground.test("Focus moves to the first field and Tab to the next one", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open popover" }));
  await waitFor(() => expect(screen.getByRole("textbox", { name: "Width" })).toHaveFocus());
  await userEvent.tab();
  await expect(screen.getByRole("textbox", { name: "Max. width" })).toHaveFocus();
  await userEvent.tab({ shift: true });
  await expect(screen.getByRole("textbox", { name: "Width" })).toHaveFocus();
});

Playground.test("Escape closes the popover and returns focus to the trigger", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Open popover" });
  await userEvent.click(trigger);
  await screen.findByRole("dialog");
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  await waitFor(() => expect(trigger).toHaveFocus());
});

Playground.test("Clicking outside closes the popover", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open popover" }));
  await screen.findByRole("dialog");
  await userEvent.click(document.body);
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
});

export const WithHeader = meta.story({
  render(args) {
    return (
      <Popover {...args}>
        <PopoverTrigger asChild>
          <Button variant="outline">Open Popover</Button>
        </PopoverTrigger>
        <PopoverContent align="start" aria-describedby="header-description" aria-labelledby="header-title">
          <PopoverHeader>
            <PopoverTitle id="header-title">Dimensions</PopoverTitle>
            <PopoverDescription id="header-description">Set the dimensions for the layer.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    );
  }
});

WithHeader.test("Title and description name and describe the popover", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open Popover" }));
  const content = await screen.findByRole("dialog", { name: "Dimensions" });
  await expect(content).toHaveAccessibleDescription("Set the dimensions for the layer.");
  await expect(screen.getByRole("heading", { name: "Dimensions" })).toHaveAttribute("data-slot", "popover-title");
  await expect(screen.getByText("Set the dimensions for the layer.")).toHaveAttribute(
    "data-slot",
    "popover-description"
  );
  await expect(content.querySelector('[data-slot="popover-header"]')).toBeInTheDocument();
});

export const Alignments = meta.story({
  render(args) {
    return (
      <div className="flex gap-6">
        <Popover {...args}>
          <PopoverTrigger asChild>
            <Button size="sm" variant="outline">
              Start
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" aria-label="Start alignment" className="w-40">
            Aligned to start
          </PopoverContent>
        </Popover>
        <Popover {...args}>
          <PopoverTrigger asChild>
            <Button size="sm" variant="outline">
              Center
            </Button>
          </PopoverTrigger>
          <PopoverContent align="center" aria-label="Center alignment" className="w-40">
            Aligned to center
          </PopoverContent>
        </Popover>
        <Popover {...args}>
          <PopoverTrigger asChild>
            <Button size="sm" variant="outline">
              End
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" aria-label="End alignment" className="w-40">
            Aligned to end
          </PopoverContent>
        </Popover>
      </div>
    );
  }
});

Alignments.test("Start lines the popover up with the start of the trigger", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Start" }));
  await expect(await screen.findByRole("dialog")).toHaveAttribute("data-align", "start");
});

Alignments.test("Center lines the popover up with the middle of the trigger", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Center" }));
  await expect(await screen.findByRole("dialog")).toHaveAttribute("data-align", "center");
});

Alignments.test("End lines the popover up with the end of the trigger", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "End" }));
  await expect(await screen.findByRole("dialog")).toHaveAttribute("data-align", "end");
});

export const Positions = meta.story({
  render(args) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-4 p-16">
        <Popover {...args}>
          <PopoverTrigger asChild>
            <Button variant="outline">Top</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="Top side" side="top">
            Appears above the trigger.
          </PopoverContent>
        </Popover>
        <Popover {...args}>
          <PopoverTrigger asChild>
            <Button variant="outline">Right</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="Right side" side="right">
            Appears to the right of the trigger.
          </PopoverContent>
        </Popover>
        <Popover {...args}>
          <PopoverTrigger asChild>
            <Button variant="outline">Bottom</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="Bottom side" side="bottom">
            Appears below the trigger.
          </PopoverContent>
        </Popover>
        <Popover {...args}>
          <PopoverTrigger asChild>
            <Button variant="outline">Left</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="Left side" side="left">
            Appears to the left of the trigger.
          </PopoverContent>
        </Popover>
      </div>
    );
  }
});

// The content is checked instead of data-side: Radix flips the side when the viewport has no room.
Positions.test("Each trigger opens its own popover", async ({ canvas, userEvent, step }) => {
  for (const [name, text] of [
    ["Top", "Appears above the trigger."],
    ["Right", "Appears to the right of the trigger."],
    ["Bottom", "Appears below the trigger."],
    ["Left", "Appears to the left of the trigger."]
  ] as const) {
    await step(name, async () => {
      await userEvent.click(canvas.getByRole("button", { name }));
      await waitFor(() => expect(screen.getByText(text)).toBeVisible());
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    });
  }
});

export const WithForm = meta.story({
  render(args) {
    return (
      <Popover {...args}>
        <PopoverTrigger asChild>
          <Button variant="outline">Open Popover</Button>
        </PopoverTrigger>
        <PopoverContent align="start" aria-labelledby="form-title" className="w-64">
          <PopoverHeader>
            <PopoverTitle id="form-title">Dimensions</PopoverTitle>
            <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
          </PopoverHeader>
          <FieldGroup className="gap-4">
            <Field orientation="horizontal">
              <FieldLabel className="w-1/2" htmlFor="form-width">
                Width
              </FieldLabel>
              <Input defaultValue="100%" id="form-width" />
            </Field>
            <Field orientation="horizontal">
              <FieldLabel className="w-1/2" htmlFor="form-height">
                Height
              </FieldLabel>
              <Input defaultValue="25px" id="form-height" />
            </Field>
          </FieldGroup>
        </PopoverContent>
      </Popover>
    );
  }
});

export const Controlled = meta.story({
  render({ onOpenChange, ...args }) {
    const [open, setOpen] = React.useState(false);
    const [name, setName] = React.useState("Quarterly report");

    function handleOpenChange(nextOpen: boolean) {
      setOpen(nextOpen);
      onOpenChange?.(nextOpen);
    }

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
      event.preventDefault();
      setName(String(new FormData(event.currentTarget).get("name")));
      handleOpenChange(false);
    }

    return (
      <div className="flex items-center gap-4">
        <p className="text-sm">{name}</p>
        <Popover {...args} onOpenChange={handleOpenChange} open={open}>
          <PopoverTrigger asChild>
            <Button size="sm" variant="outline">
              Rename
            </Button>
          </PopoverTrigger>
          <PopoverContent aria-labelledby="rename-title">
            <PopoverTitle id="rename-title">Rename document</PopoverTitle>
            <form className="flex flex-col gap-2.5" onSubmit={handleSubmit}>
              <Field>
                <FieldLabel htmlFor="rename-name">Name</FieldLabel>
                <Input defaultValue={name} id="rename-name" name="name" required />
              </Field>
              <Button size="sm" type="submit">
                Save
              </Button>
            </form>
          </PopoverContent>
        </Popover>
      </div>
    );
  }
});

Controlled.test("Saving the form closes the popover", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Rename" }));
  const input = await screen.findByRole("textbox", { name: "Name" });
  await userEvent.clear(input);
  await userEvent.type(input, "Annual report");
  await userEvent.click(screen.getByRole("button", { name: "Save" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  await expect(canvas.getByText("Annual report")).toBeVisible();
});

export const WithAnchor = meta.story({
  render(args) {
    return (
      <Popover {...args}>
        <PopoverAnchor className="flex w-96 items-center justify-between gap-4 rounded border p-2.5">
          <span className="text-sm">design-tokens.json</span>
          <PopoverTrigger asChild>
            <Button size="sm" variant="outline">
              Details
            </Button>
          </PopoverTrigger>
        </PopoverAnchor>
        <PopoverContent align="start" aria-labelledby="anchor-title">
          <PopoverHeader>
            <PopoverTitle id="anchor-title">design-tokens.json</PopoverTitle>
            <PopoverDescription>12 KB, changed yesterday.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    );
  }
});

WithAnchor.test("The popover lines up with the anchor, not the trigger", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Details" }));
  const content = await screen.findByRole("dialog");
  const anchor = document.querySelector('[data-slot="popover-anchor"]') as Element;
  await waitFor(() =>
    expect(Math.abs(content.getBoundingClientRect().left - anchor.getBoundingClientRect().left)).toBeLessThan(1)
  );
});

const physicalSides = [
  { label: "يسار", side: "left" },
  { label: "أعلى", side: "top" },
  { label: "أسفل", side: "bottom" },
  { label: "يمين", side: "right" }
] as const;

export const RightToLeft = meta.story({
  render(args) {
    return (
      <div className="flex flex-wrap justify-center gap-2" dir="rtl">
        {physicalSides.map(({ label, side }) => (
          <Popover key={side} {...args}>
            <PopoverTrigger asChild>
              <Button variant="outline">{label}</Button>
            </PopoverTrigger>
            <PopoverContent aria-labelledby={`rtl-title-${side}`} dir="rtl" side={side}>
              <PopoverHeader>
                <PopoverTitle id={`rtl-title-${side}`}>الأبعاد</PopoverTitle>
                <PopoverDescription>تعيين الأبعاد للطبقة.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        ))}
      </div>
    );
  }
});

RightToLeft.test("The content reads right to left", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "أسفل" }));
  const content = await screen.findByRole("dialog", { name: "الأبعاد" });
  await expect(content).toHaveAttribute("dir", "rtl");
  await expect(getComputedStyle(content).direction).toBe("rtl");
});
