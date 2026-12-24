import * as React from "react";

import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "../button";
import { Field, FieldGroup, FieldLabel } from "../field";
import { Input } from "../input";
import { Label } from "../label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from ".";

// The footer button can also be named "Close", so the X is found as the direct child of the content.
function getXButton(sheet: HTMLElement) {
  return sheet.querySelector(':scope > [data-slot="sheet-close"]') as HTMLElement;
}

const meta = preview.meta({
  argTypes: {
    defaultOpen: { control: false },
    open: { control: false }
  },
  component: Sheet,
  subcomponents: {
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger
  },
  tags: ["new", "!autodocs"],
  title: "Components/Sheet"
});

export const Playground = meta.story({
  args: {
    onOpenChange: fn()
  },
  render(args) {
    return (
      <Sheet {...args}>
        <SheetTrigger asChild>
          <Button variant="outline">Open</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>Make changes to your profile here. Click save when you&apos;re done.</SheetDescription>
          </SheetHeader>
          <div className="grid flex-1 auto-rows-min gap-6 px-4">
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-name">Name</Label>
              <Input defaultValue="Pedro Duarte" id="sheet-demo-name" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="sheet-demo-username">Username</Label>
              <Input defaultValue="@peduarte" id="sheet-demo-username" />
            </div>
          </div>
          <SheetFooter>
            <Button type="submit">Save changes</Button>
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );
  }
});

Playground.test("The sheet is closed until the trigger is clicked", async ({ args, canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Open" });
  await expect(trigger).toHaveAttribute("data-slot", "sheet-trigger");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  await userEvent.click(trigger);
  const sheet = await screen.findByRole("dialog");
  await waitFor(() => expect(sheet).toBeVisible());
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);
});

Playground.test("Title and description name and describe the sheet", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open" }));
  const sheet = await screen.findByRole("dialog", { name: "Edit profile" });
  await expect(sheet).toHaveAccessibleDescription(/make changes to your profile here/i);
});

Playground.test("Every part has its data-slot and the sheet opens on the right", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open" }));
  const sheet = await screen.findByRole("dialog");
  await expect(sheet).toHaveAttribute("data-slot", "sheet-content");
  await expect(sheet).toHaveAttribute("data-side", "right");
  await expect(document.querySelector('[data-slot="sheet-overlay"]')).toBeInTheDocument();
  for (const part of ["header", "title", "description", "footer"]) {
    await expect(sheet.querySelector(`[data-slot="sheet-${part}"]`)).toBeInTheDocument();
  }
});

Playground.test("Enter on the trigger opens the sheet", async ({ canvas, userEvent }) => {
  canvas.getByRole("button", { name: "Open" }).focus();
  await userEvent.keyboard("{Enter}");
  await expect(await screen.findByRole("dialog")).toBeInTheDocument();
});

Playground.test("Tab keeps focus inside the sheet", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open" }));
  const sheet = await screen.findByRole("dialog");
  const name = screen.getByRole("textbox", { name: "Name" });
  await waitFor(() => expect(name).toHaveFocus());
  await userEvent.tab({ shift: true });
  await expect(getXButton(sheet)).toHaveFocus();
  await userEvent.tab();
  await expect(name).toHaveFocus();
});

Playground.test("The X button closes the sheet", async ({ args, canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open" }));
  const close = getXButton(await screen.findByRole("dialog"));
  await expect(close).toHaveAccessibleName("Close");
  await userEvent.click(close);
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
});

Playground.test("SheetClose in the footer closes the sheet", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open" }));
  const sheet = await screen.findByRole("dialog");
  await userEvent.click(sheet.querySelector('[data-slot="sheet-footer"] [data-slot="sheet-close"]') as Element);
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
});

Playground.test("Clicking the overlay closes the sheet", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open" }));
  await screen.findByRole("dialog");
  await userEvent.click(document.querySelector('[data-slot="sheet-overlay"]') as Element);
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
});

Playground.test("Escape closes the sheet and returns focus to the trigger", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Open" });
  await userEvent.click(trigger);
  await screen.findByRole("dialog");
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  await waitFor(() => expect(trigger).toHaveFocus());
});

const SHEET_SIDES = ["top", "right", "bottom", "left"] as const;

export const Sides = meta.story({
  render(args) {
    return (
      <div className="flex flex-wrap gap-2">
        {SHEET_SIDES.map((side) => (
          <Sheet key={side} {...args}>
            <SheetTrigger asChild>
              <Button className="capitalize" variant="outline">
                {side}
              </Button>
            </SheetTrigger>
            <SheetContent className="data-[side=bottom]:max-h-[50vh] data-[side=top]:max-h-[50vh]" side={side}>
              <SheetHeader>
                <SheetTitle>Edit profile</SheetTitle>
                <SheetDescription>
                  Make changes to your profile here. Click save when you&apos;re done.
                </SheetDescription>
              </SheetHeader>
              <div className="no-scrollbar overflow-y-auto px-4">
                {Array.from({ length: 10 }, (_, index) => `paragraph-${index}`).map((paragraph) => (
                  <p className="mb-2 leading-relaxed" key={paragraph}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore
                    et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
                    cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                    culpa qui officia deserunt mollit anim id est laborum.
                  </p>
                ))}
              </div>
              <SheetFooter>
                <Button type="submit">Save changes</Button>
                <SheetClose asChild>
                  <Button variant="outline">Cancel</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        ))}
      </div>
    );
  }
});

Sides.test("side attaches the sheet to that edge of the screen", async ({ canvas, userEvent }) => {
  for (const side of SHEET_SIDES) {
    await userEvent.click(canvas.getByRole("button", { name: side }));
    const sheet = await screen.findByRole("dialog");
    await expect(sheet).toHaveAttribute("data-side", side);
    await expect(getComputedStyle(sheet)[side]).toBe("0px");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  }
});

Sides.test("A max height on the content replaces the default one", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "bottom" }));
  const sheet = await screen.findByRole("dialog");
  await expect(sheet.offsetHeight).toBeLessThanOrEqual(Math.ceil(window.innerHeight / 2));
});

export const WithoutCloseButton = meta.story({
  render(args) {
    return (
      <Sheet {...args}>
        <SheetTrigger asChild>
          <Button variant="outline">Open Sheet</Button>
        </SheetTrigger>
        <SheetContent showCloseButton={false}>
          <SheetHeader>
            <SheetTitle>No Close Button</SheetTitle>
            <SheetDescription>
              This sheet doesn&apos;t have a close button in the top-right corner. Click outside to close.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    );
  }
});

WithoutCloseButton.test("Renders no X button", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open Sheet" }));
  await screen.findByRole("dialog");
  await expect(screen.queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
});

WithoutCloseButton.test("Clicking the overlay still closes the sheet", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open Sheet" }));
  await screen.findByRole("dialog");
  await userEvent.click(document.querySelector('[data-slot="sheet-overlay"]') as Element);
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
});

WithoutCloseButton.test("Escape still closes the sheet", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open Sheet" }));
  await screen.findByRole("dialog");
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
});

export const Controlled = meta.story({
  render(args) {
    const [open, setOpen] = React.useState(false);

    return (
      <div className="flex items-center gap-4">
        <Button onClick={() => setOpen(true)} variant="outline">
          Show filters
        </Button>
        <p className="text-muted-foreground text-sm">Filters are {open ? "open" : "closed"}.</p>
        <Sheet {...args} onOpenChange={setOpen} open={open}>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>Narrow down the list of invoices.</SheetDescription>
            </SheetHeader>
            <div className="grid gap-3 px-4">
              <Label htmlFor="sheet-controlled-customer">Customer</Label>
              <Input id="sheet-controlled-customer" placeholder="Acme Inc." />
            </div>
            <SheetFooter>
              <Button onClick={() => setOpen(false)}>Apply filters</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    );
  }
});

Controlled.test("The sheet follows the outside state and can be reopened", async ({ canvas, userEvent }) => {
  const show = canvas.getByRole("button", { name: "Show filters" });
  await userEvent.click(show);
  await screen.findByRole("dialog", { name: "Filters" });
  await expect(canvas.getByText("Filters are open.")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Apply filters" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  await expect(canvas.getByText("Filters are closed.")).toBeVisible();
  await userEvent.click(show);
  await expect(await screen.findByRole("dialog", { name: "Filters" })).toBeInTheDocument();
});

Controlled.test("Escape updates the outside state", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Show filters" }));
  await screen.findByRole("dialog");
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  await expect(canvas.getByText("Filters are closed.")).toBeVisible();
});

export const RightToLeft = meta.story({
  render(args) {
    return (
      <div dir="rtl">
        <Sheet {...args}>
          <SheetTrigger asChild>
            <Button variant="outline">فتح</Button>
          </SheetTrigger>
          <SheetContent dir="rtl" lang="ar" side="left">
            <SheetHeader>
              <SheetTitle>تعديل الملف الشخصي</SheetTitle>
              <SheetDescription>قم بإجراء تغييرات على ملفك الشخصي هنا. انقر حفظ عند الانتهاء.</SheetDescription>
            </SheetHeader>
            <FieldGroup className="px-4">
              <Field>
                <FieldLabel htmlFor="sheet-rtl-name">الاسم</FieldLabel>
                <Input defaultValue="Pedro Duarte" id="sheet-rtl-name" />
              </Field>
              <Field>
                <FieldLabel htmlFor="sheet-rtl-username">اسم المستخدم</FieldLabel>
                <Input defaultValue="peduarte" id="sheet-rtl-username" />
              </Field>
            </FieldGroup>
            <SheetFooter>
              <Button type="submit">حفظ التغييرات</Button>
              <SheetClose asChild>
                <Button variant="outline">إغلاق</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    );
  }
});

RightToLeft.test("The X button moves to the left, away from the title", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "فتح" }));
  await screen.findByRole("dialog", { name: "تعديل الملف الشخصي" });
  const close = screen.getByRole("button", { name: "Close" });
  await expect(getComputedStyle(close).left).toBe("12px");
});
