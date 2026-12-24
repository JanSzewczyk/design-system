import * as React from "react";

import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "../button";
import { Field, FieldGroup } from "../field";
import { Input } from "../input";
import { Label } from "../label";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger
} from ".";

const meta = preview.meta({
  argTypes: {
    defaultOpen: { control: false },
    modal: { control: "boolean" },
    open: { control: false }
  },
  component: Dialog,
  subcomponents: {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogOverlay,
    DialogPortal,
    DialogTitle,
    DialogTrigger
  },
  tags: ["new", "!autodocs"],
  title: "Components/Dialog"
});

const PARAGRAPHS = Array.from({ length: 10 }, (_, index) => `paragraph-${index + 1}`);

export const Playground = meta.story({
  args: {
    modal: true,
    onOpenChange: fn()
  },
  render(args) {
    return (
      <Dialog {...args}>
        <DialogTrigger asChild>
          <Button variant="outline">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent showCloseButton width="sm">
          <form className="grid gap-4" onSubmit={(event) => event.preventDefault()}>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when you&apos;re done.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <Label htmlFor="name-1">Name</Label>
                <Input defaultValue="Pedro Duarte" id="name-1" name="name" />
              </Field>
              <Field>
                <Label htmlFor="username-1">Username</Label>
                <Input defaultValue="@peduarte" id="username-1" name="username" />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    );
  }
});

Playground.test("Title and description name and describe the dialog", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open Dialog" }));
  const dialog = await screen.findByRole("dialog", { name: "Edit profile" });
  await waitFor(() => expect(dialog).toBeVisible());
  await expect(dialog).toHaveAccessibleDescription(/make changes to your profile here/i);
});

Playground.test("Every part has its data-slot", async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("button", { name: "Open Dialog" })).toHaveAttribute("data-slot", "dialog-trigger");
  await userEvent.click(canvas.getByRole("button", { name: "Open Dialog" }));
  const dialog = await screen.findByRole("dialog");
  await expect(dialog).toHaveAttribute("data-slot", "dialog-content");
  await expect(document.querySelector('[data-slot="dialog-overlay"]')).toBeInTheDocument();
  for (const slot of ["dialog-header", "dialog-title", "dialog-description", "dialog-footer"]) {
    await expect(dialog.querySelector(`[data-slot="${slot}"]`)).toBeInTheDocument();
  }
  await expect(screen.getByRole("button", { name: "Cancel" })).toHaveAttribute("data-slot", "dialog-close");
  await expect(screen.getByRole("button", { name: "Close" })).toHaveAttribute("data-slot", "dialog-close");
});

Playground.test("The overlay dims the page", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open Dialog" }));
  await screen.findByRole("dialog");
  const overlay = document.querySelector('[data-slot="dialog-overlay"]');
  await expect(getComputedStyle(overlay as Element).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
});

Playground.test("Focus starts on the first field and stays inside the dialog", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open Dialog" }));
  const name = await screen.findByLabelText("Name");
  await waitFor(() => expect(name).toHaveFocus());
  await userEvent.tab({ shift: true });
  await expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
  await userEvent.tab();
  await expect(name).toHaveFocus();
  await userEvent.tab();
  await expect(screen.getByLabelText("Username")).toHaveFocus();
});

Playground.test("Enter on the trigger opens the dialog", async ({ canvas, userEvent }) => {
  canvas.getByRole("button", { name: "Open Dialog" }).focus();
  await userEvent.keyboard("{Enter}");
  await expect(await screen.findByRole("dialog")).toBeInTheDocument();
});

Playground.test("Escape closes the dialog and returns focus to the trigger", async ({ args, canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Open Dialog" });
  await userEvent.click(trigger);
  await screen.findByRole("dialog");
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  await waitFor(() => expect(trigger).toHaveFocus());
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
});

Playground.test("Clicking the overlay closes the dialog", async ({ args, canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open Dialog" }));
  await screen.findByRole("dialog");
  await userEvent.click(document.querySelector('[data-slot="dialog-overlay"]') as Element);
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
});

Playground.test("Cancel closes the dialog", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open Dialog" }));
  await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
});

export const WithCloseButton = meta.story({
  render(args) {
    return (
      <Dialog {...args}>
        <DialogTrigger asChild>
          <Button variant="outline">Release Notes</Button>
        </DialogTrigger>
        <DialogContent showCloseButton>
          <DialogHeader>
            <DialogTitle>What&apos;s new in 5.0</DialogTitle>
            <DialogDescription>Faster search, shared folders and a new export format.</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
  }
});

WithCloseButton.test("The X button closes the dialog", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Release Notes" }));
  await userEvent.click(await screen.findByRole("button", { name: "Close" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
});

export const CustomCloseButton = meta.story({
  render(args) {
    return (
      <Dialog {...args}>
        <DialogTrigger asChild>
          <Button variant="outline">Share</Button>
        </DialogTrigger>
        <DialogContent showCloseButton>
          <DialogHeader>
            <DialogTitle>Share link</DialogTitle>
            <DialogDescription>Anyone who has this link will be able to view this.</DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-2">
            <div className="grid flex-1 gap-2">
              <Label className="sr-only" htmlFor="link">
                Link
              </Label>
              <Input defaultValue="https://example.com/projects/atlas" id="link" readOnly />
            </div>
          </div>
          <DialogFooter className="sm:justify-start">
            <DialogClose asChild>
              <Button>Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }
});

export const WithoutCloseButton = meta.story({
  render(args) {
    return (
      <Dialog {...args}>
        <DialogTrigger asChild>
          <Button variant="outline">No Close Button</Button>
        </DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>No Close Button</DialogTitle>
            <DialogDescription>This dialog doesn&apos;t have a close button in the top-right corner.</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
  }
});

WithoutCloseButton.test("Renders no close button", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "No Close Button" }));
  await screen.findByRole("dialog");
  await expect(screen.queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
});

export const FooterCloseButton = meta.story({
  render(args) {
    return (
      <Dialog {...args}>
        <DialogTrigger asChild>
          <Button variant="outline">View Plan</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Team plan</DialogTitle>
            <DialogDescription>10 seats, renewed every month on the 1st.</DialogDescription>
          </DialogHeader>
          <DialogFooter showCloseButton>
            <Button>Change plan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }
});

FooterCloseButton.test("The footer's Close button closes the dialog", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "View Plan" }));
  await userEvent.click(await screen.findByRole("button", { name: "Close" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
});

export const StickyFooter = meta.story({
  render(args) {
    return (
      <Dialog {...args}>
        <DialogTrigger asChild>
          <Button variant="outline">Sticky Footer</Button>
        </DialogTrigger>
        <DialogContent showCloseButton>
          <DialogHeader>
            <DialogTitle>Sticky Footer</DialogTitle>
            <DialogDescription>
              This dialog has a sticky footer that stays visible while the content scrolls.
            </DialogDescription>
          </DialogHeader>
          <div className="no-scrollbar -mx-4 max-h-[50vh] overflow-y-auto px-4">
            {PARAGRAPHS.map((id) => (
              <p className="mb-4 leading-normal" key={id}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                ex ea commodo consequat.
              </p>
            ))}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }
});

StickyFooter.test("The footer stays on screen with long content", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Sticky Footer" }));
  const dialog = await screen.findByRole("dialog");
  const footer = dialog.querySelector('[data-slot="dialog-footer"]') as Element;
  await waitFor(() => expect(footer.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight));
});

export const ScrollableContent = meta.story({
  render(args) {
    return (
      <Dialog {...args}>
        <DialogTrigger asChild>
          <Button variant="outline">Scrollable Content</Button>
        </DialogTrigger>
        <DialogContent showCloseButton>
          <DialogHeader>
            <DialogTitle>Scrollable Content</DialogTitle>
            <DialogDescription>This is a dialog with scrollable content.</DialogDescription>
          </DialogHeader>
          <div className="no-scrollbar -mx-4 max-h-[50vh] overflow-y-auto px-4">
            {PARAGRAPHS.map((id) => (
              <p className="mb-4 leading-normal" key={id}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                ex ea commodo consequat.
              </p>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    );
  }
});

const DIALOG_WIDTHS = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl", "full"] as const;

export const Width = meta.story({
  render(args) {
    return (
      <div className="grid grid-cols-4 gap-2">
        {DIALOG_WIDTHS.map((width) => (
          <Dialog {...args} key={width}>
            <DialogTrigger asChild>
              <Button variant="outline">{width}</Button>
            </DialogTrigger>
            <DialogContent width={width}>
              <DialogHeader>
                <DialogTitle>Invoice details</DialogTitle>
                <DialogDescription>Issued on 12 May, due in 30 days.</DialogDescription>
              </DialogHeader>
              <DialogFooter showCloseButton />
            </DialogContent>
          </Dialog>
        ))}
      </div>
    );
  }
});

Width.test("xs is 20rem wide", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "xs" }));
  const dialog = await screen.findByRole("dialog");
  await expect(dialog).toHaveAttribute("data-width", "xs");
  await expect(dialog.offsetWidth).toBe(Math.min(320, window.innerWidth - 32));
});

Width.test("full takes the screen width minus the side gaps", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "full" }));
  const dialog = await screen.findByRole("dialog");
  await expect(dialog).toHaveAttribute("data-width", "full");
  await expect(dialog.offsetWidth).toBe(document.documentElement.clientWidth - 32);
});

export const Controlled = meta.story({
  render({ onOpenChange }) {
    const [open, setOpen] = React.useState(false);
    const [isSaving, setIsSaving] = React.useState(false);

    function handleOpenChange(nextOpen: boolean) {
      setOpen(nextOpen);
      onOpenChange?.(nextOpen);
    }

    async function handleSubmit(event: React.FormEvent) {
      event.preventDefault();
      setIsSaving(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsSaving(false);
      handleOpenChange(false);
    }

    return (
      <Dialog onOpenChange={handleOpenChange} open={open}>
        <DialogTrigger asChild>
          <Button variant="outline">Invite Member</Button>
        </DialogTrigger>
        <DialogContent>
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Invite a member</DialogTitle>
              <DialogDescription>They get an email with a link to join the team.</DialogDescription>
            </DialogHeader>
            <Field>
              <Label htmlFor="invite-email">Email</Label>
              <Input id="invite-email" name="email" placeholder="name@example.com" required type="email" />
            </Field>
            <DialogFooter>
              <DialogClose asChild>
                <Button disabled={isSaving} variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <Button loading={isSaving} type="submit">
                Send invite
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    );
  }
});

Controlled.test("Stays open until the form is submitted", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Invite Member" }));
  await userEvent.type(await screen.findByLabelText("Email"), "ada@example.com");
  await userEvent.click(screen.getByRole("button", { name: "Send invite" }));
  await expect(screen.getByRole("button", { name: /send invite/i })).toBeDisabled();
  await expect(screen.getByRole("dialog")).toHaveAttribute("data-state", "open");
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument(), { timeout: 5000 });
});

export const NestedDialogs = meta.story({
  render(args) {
    return (
      <Dialog {...args}>
        <DialogTrigger asChild>
          <Button variant="outline">Edit Project</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit project</DialogTitle>
            <DialogDescription>Change the settings or add a label.</DialogDescription>
          </DialogHeader>
          <DialogFooter showCloseButton>
            <Dialog>
              <DialogTrigger asChild>
                <Button>Add label</Button>
              </DialogTrigger>
              <DialogContent width="xs">
                <DialogHeader>
                  <DialogTitle>New label</DialogTitle>
                  <DialogDescription>Labels are shared with the whole team.</DialogDescription>
                </DialogHeader>
                <Field>
                  <Label htmlFor="label-name">Name</Label>
                  <Input id="label-name" placeholder="Design" />
                </Field>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button>Create</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }
});

NestedDialogs.test("Closing the inner dialog leaves the outer one open", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Edit Project" }));
  await userEvent.click(await screen.findByRole("button", { name: "Add label" }));
  await screen.findByRole("dialog", { name: "New label" });
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog", { name: "New label" })).not.toBeInTheDocument());
  await expect(await screen.findByRole("dialog", { name: "Edit project" })).toHaveAttribute("data-state", "open");
});

export const RightToLeft = meta.story({
  render(args) {
    return (
      <div dir="rtl">
        <Dialog {...args}>
          <DialogTrigger asChild>
            <Button variant="outline">فتح الحوار</Button>
          </DialogTrigger>
          <DialogContent dir="rtl" lang="ar" showCloseButton width="sm">
            <form className="grid gap-4" onSubmit={(event) => event.preventDefault()}>
              <DialogHeader>
                <DialogTitle>تعديل الملف الشخصي</DialogTitle>
                <DialogDescription>قم بإجراء تغييرات على ملفك الشخصي هنا. انقر فوق حفظ عند الانتهاء.</DialogDescription>
              </DialogHeader>
              <FieldGroup>
                <Field>
                  <Label htmlFor="name-rtl">الاسم</Label>
                  <Input defaultValue="Pedro Duarte" id="name-rtl" name="name" />
                </Field>
                <Field>
                  <Label htmlFor="username-rtl">اسم المستخدم</Label>
                  <Input defaultValue="@peduarte" id="username-rtl" name="username" />
                </Field>
              </FieldGroup>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">إلغاء</Button>
                </DialogClose>
                <Button type="submit">حفظ التغييرات</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    );
  }
});

RightToLeft.test("Puts the X button in the left corner", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "فتح الحوار" }));
  const dialog = await screen.findByRole("dialog", { name: "تعديل الملف الشخصي" });
  const close = screen.getByRole("button", { name: "Close" });
  await waitFor(() => expect(dialog.getAnimations()).toHaveLength(0));
  await expect(close.getBoundingClientRect().left - dialog.getBoundingClientRect().left).toBeLessThan(16);
});
