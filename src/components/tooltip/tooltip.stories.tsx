import { SaveIcon, TrashIcon } from "lucide-react";
import * as React from "react";

import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "../button";
import { Kbd } from "../kbd";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from ".";

function findContent() {
  return screen.findByRole("tooltip");
}

const meta = preview.meta({
  component: Tooltip,
  subcomponents: {
    TooltipContent,
    TooltipProvider,
    TooltipTrigger
  },
  tags: ["new", "!autodocs"],
  title: "Components/Tooltip"
});

export const Playground = meta.story({
  args: {
    delayDuration: 0,
    disableHoverableContent: false,
    onOpenChange: fn()
  },
  render(args) {
    return (
      <Tooltip {...args}>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover</Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Add to library</p>
        </TooltipContent>
      </Tooltip>
    );
  }
});

Playground.test("Sets data-slot on the trigger and the content", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Hover" });
  await expect(trigger).toHaveAttribute("data-slot", "tooltip-trigger");

  await userEvent.hover(trigger);
  await expect(await findContent()).toHaveTextContent("Add to library");
});

Playground.test("Opens on hover and closes when the pointer leaves", async ({ args, canvas, userEvent, step }) => {
  const trigger = canvas.getByRole("button", { name: "Hover" });

  await step("Hover", async () => {
    await userEvent.hover(trigger);
    await expect(await findContent()).toHaveAttribute("data-state", "delayed-open");
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);
  });

  await step("Move away", async () => {
    await userEvent.unhover(trigger);
    // Radix closes a tooltip once a later pointer move lands away from it, so move twice with real coordinates.
    await userEvent.pointer([
      { coords: { clientX: 600, clientY: 300 }, target: document.body },
      { coords: { clientX: 610, clientY: 310 }, target: document.body }
    ]);
    await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument());
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
  });
});

Playground.test("Opens on keyboard focus and closes on Escape", async ({ canvas, userEvent, step }) => {
  const trigger = canvas.getByRole("button", { name: "Hover" });

  await step("Tab to the trigger", async () => {
    await userEvent.tab();
    await expect(trigger).toHaveFocus();

    const content = await findContent();
    await expect(content).toHaveAttribute("data-state", "instant-open");
    await expect(getComputedStyle(content).animationName).toBe("enter");
    await expect(trigger).toHaveAccessibleDescription("Add to library");
  });

  await step("Press Escape", async () => {
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument());
  });

  await step("Focus again and press Enter", async () => {
    await userEvent.tab({ shift: true });
    await userEvent.tab();
    await expect(await findContent()).toBeInTheDocument();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument());
  });
});

export const Positions = meta.story({
  render: () => (
    <div className="flex flex-wrap justify-center gap-2 p-10">
      {(["left", "top", "bottom", "right"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button className="w-fit capitalize" variant="outline">
              {side}
            </Button>
          </TooltipTrigger>
          <TooltipContent side={side}>
            <p>Add to library</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
});

Positions.test("Opens on the chosen side", async ({ canvas, userEvent }) => {
  await userEvent.hover(canvas.getByRole("button", { name: "bottom" }));
  await expect(await findContent()).toHaveAttribute("data-side", "bottom");
});

export const WithKeyboardShortcut = meta.story({
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button aria-label="Save changes" size="icon-sm" variant="outline">
          <SaveIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        Save Changes <Kbd>S</Kbd>
      </TooltipContent>
    </Tooltip>
  )
});

WithKeyboardShortcut.test("Tightens the padding next to the key", async ({ canvas, userEvent }) => {
  await userEvent.hover(canvas.getByRole("button", { name: "Save changes" }));

  const content = await findContent();
  await expect(getComputedStyle(content).paddingInlineEnd).toBe("6px");
  await expect(getComputedStyle(content).paddingInlineStart).toBe("12px");
});

export const DisabledButton = meta.story({
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-block w-fit">
          <Button disabled variant="outline">
            Disabled
          </Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>
        <p>This feature is currently unavailable</p>
      </TooltipContent>
    </Tooltip>
  )
});

DisabledButton.test("Opens when the wrapper of a disabled button is hovered", async ({ canvas, userEvent }) => {
  const button = canvas.getByRole("button", { name: "Disabled" });
  await expect(button).toBeDisabled();

  await userEvent.hover(button.parentElement as HTMLElement);
  await expect(await findContent()).toHaveTextContent("This feature is currently unavailable");
});

export const WithDelay = meta.story({
  render: () => (
    <Tooltip delayDuration={500}>
      <TooltipTrigger asChild>
        <Button variant="outline">Delayed (500ms)</Button>
      </TooltipTrigger>
      <TooltipContent>This tooltip has a 500ms delay</TooltipContent>
    </Tooltip>
  )
});

WithDelay.test("Waits before it opens", async ({ canvas, userEvent }) => {
  await userEvent.hover(canvas.getByRole("button", { name: "Delayed (500ms)" }));
  await expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  await expect(await findContent()).toHaveAttribute("data-state", "delayed-open");
});

export const Controlled = meta.story({
  render: function ControlledTooltip() {
    const [open, setOpen] = React.useState(false);

    return (
      <div className="flex items-center gap-4">
        <Button onClick={() => setOpen(!open)} variant="outline">
          Toggle: {open ? "Open" : "Closed"}
        </Button>
        <Tooltip onOpenChange={setOpen} open={open}>
          <TooltipTrigger asChild>
            <Button>Controlled trigger</Button>
          </TooltipTrigger>
          {/* A press on the toggle would otherwise close the tooltip before its click reopens it. */}
          <TooltipContent onPointerDownOutside={(event) => event.preventDefault()}>Controlled tooltip</TooltipContent>
        </Tooltip>
      </div>
    );
  }
});

Controlled.test("Follows the open state and reports changes", async ({ canvas, userEvent, step }) => {
  await step("The outside button opens it", async () => {
    await userEvent.click(canvas.getByRole("button", { name: "Toggle: Closed" }));
    await expect(await findContent()).toHaveTextContent("Controlled tooltip");
  });

  await step("The outside button closes it", async () => {
    await userEvent.click(canvas.getByRole("button", { name: "Toggle: Open" }));
    await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument());
    await expect(canvas.getByRole("button", { name: "Toggle: Closed" })).toBeVisible();
  });

  await step("Escape closes it and the state follows", async () => {
    await userEvent.click(canvas.getByRole("button", { name: "Toggle: Closed" }));
    await expect(await findContent()).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument());
    await expect(canvas.getByRole("button", { name: "Toggle: Closed" })).toBeVisible();
  });
});

export const SharedProvider = meta.story({
  render: () => (
    <TooltipProvider delayDuration={500}>
      <div className="flex gap-2">
        {["Bold", "Italic", "Underline"].map((label) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <Button variant="outline">{label.charAt(0)}</Button>
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
});

SharedProvider.test("Shares the delay and skips it on the next trigger", async ({ canvas, userEvent, step }) => {
  await step("The first tooltip waits", async () => {
    await userEvent.hover(canvas.getByRole("button", { name: "B" }));
    await expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    await expect(await findContent()).toHaveAttribute("data-state", "delayed-open");
  });

  await step("The next one opens at once", async () => {
    const next = canvas.getByRole("button", { name: "I" });
    const { x, y } = next.getBoundingClientRect();
    // The pointer counts as moving towards the first tooltip until a move with real coordinates lands outside it.
    await userEvent.pointer([
      { coords: { clientX: x + 4, clientY: y + 4 }, target: next },
      { coords: { clientX: x + 6, clientY: y + 6 }, target: next }
    ]);
    await waitFor(() => expect(screen.getByRole("tooltip")).toHaveTextContent("Italic"));
    await expect(await findContent()).toHaveAttribute("data-state", "instant-open");
  });
});

export const Rtl = meta.story({
  name: "Right to Left",
  render: () => (
    <div className="flex flex-wrap justify-center gap-2 p-10" dir="rtl">
      {(
        [
          ["left", "يسار"],
          ["top", "أعلى"],
          ["bottom", "أسفل"],
          ["right", "يمين"]
        ] as const
      ).map(([side, label]) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button variant="outline">{label}</Button>
          </TooltipTrigger>
          <TooltipContent dir="rtl" side={side}>
            إضافة إلى المكتبة
          </TooltipContent>
        </Tooltip>
      ))}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button aria-label="حذف" size="icon" variant="outline">
            <TrashIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent dir="rtl">
          حذف <Kbd>D</Kbd>
        </TooltipContent>
      </Tooltip>
    </div>
  )
});

Rtl.test("Mirrors the padding next to the key", async ({ canvas, userEvent }) => {
  await userEvent.hover(canvas.getByRole("button", { name: "حذف" }));

  const content = await findContent();
  await expect(content).toHaveAttribute("dir", "rtl");
  await expect(getComputedStyle(content).paddingLeft).toBe("6px");
  await expect(getComputedStyle(content).paddingRight).toBe("12px");
});
