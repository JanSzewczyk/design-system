import { BluetoothIcon, CircleFadingPlusIcon, Trash2Icon } from "lucide-react";
import * as React from "react";

import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "../button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "../dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger
} from ".";

const meta = preview.meta({
  argTypes: {
    defaultOpen: { control: false },
    open: { control: false }
  },
  component: AlertDialog,
  subcomponents: {
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogOverlay,
    AlertDialogPortal,
    AlertDialogTitle,
    AlertDialogTrigger
  },
  tags: ["new", "!autodocs"],
  title: "Components/Alert Dialog"
});

export const Playground = meta.story({
  args: {
    onOpenChange: fn()
  },
  render(args) {
    return (
      <AlertDialog {...args}>
        <AlertDialogTrigger asChild>
          <Button variant="outline">Show Dialog</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your account and remove your data from our
              servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }
});

Playground.test("Title and description name and describe the dialog", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Show Dialog" }));
  const dialog = await screen.findByRole("alertdialog", { name: "Are you absolutely sure?" });
  await waitFor(() => expect(dialog).toBeVisible());
  await expect(dialog).toHaveAccessibleDescription(/this action cannot be undone/i);
  await expect(dialog).toHaveAttribute("data-slot", "alert-dialog-content");
  await expect(dialog).toHaveAttribute("data-size", "default");
});

Playground.test("The overlay dims the page", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Show Dialog" }));
  await screen.findByRole("alertdialog");
  const overlay = document.querySelector('[data-slot="alert-dialog-overlay"]');
  await expect(overlay).toBeInTheDocument();
  await expect(getComputedStyle(overlay as Element).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
});

Playground.test("Focus starts on Cancel and stays inside the dialog", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Show Dialog" }));
  const cancel = await screen.findByRole("button", { name: "Cancel" });
  await waitFor(() => expect(cancel).toHaveFocus());
  await userEvent.tab();
  await expect(screen.getByRole("button", { name: "Continue" })).toHaveFocus();
  await userEvent.tab();
  await expect(cancel).toHaveFocus();
  await userEvent.tab({ shift: true });
  await expect(screen.getByRole("button", { name: "Continue" })).toHaveFocus();
});

Playground.test("Enter on the trigger opens the dialog", async ({ canvas, userEvent }) => {
  canvas.getByRole("button", { name: "Show Dialog" }).focus();
  await userEvent.keyboard("{Enter}");
  await expect(await screen.findByRole("alertdialog")).toBeInTheDocument();
});

Playground.test("Escape closes the dialog and returns focus to the trigger", async ({ args, canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Show Dialog" });
  await userEvent.click(trigger);
  await screen.findByRole("alertdialog");
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  await waitFor(() => expect(trigger).toHaveFocus());
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
});

Playground.test("Clicking the overlay keeps the dialog open", async ({ args, canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Show Dialog" }));
  await screen.findByRole("alertdialog");
  await userEvent.click(document.querySelector('[data-slot="alert-dialog-overlay"]') as Element);
  await expect(args.onOpenChange).toHaveBeenCalledTimes(1);
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);
  await expect(screen.getByRole("alertdialog")).toHaveAttribute("data-state", "open");
});

Playground.test("Cancel closes the dialog", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Show Dialog" }));
  await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
  await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
});

Playground.test("The action closes the dialog", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Show Dialog" }));
  await userEvent.click(await screen.findByRole("button", { name: "Continue" }));
  await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
});

export const Small = meta.story({
  render(args) {
    return (
      <AlertDialog {...args}>
        <AlertDialogTrigger asChild>
          <Button variant="outline">Show Dialog</Button>
        </AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogTitle>Allow accessory to connect?</AlertDialogTitle>
            <AlertDialogDescription>
              Do you want to allow the USB accessory to connect to this device?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Don&apos;t allow</AlertDialogCancel>
            <AlertDialogAction>Allow</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }
});

Small.test("Places the two buttons side by side", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Show Dialog" }));
  await expect(await screen.findByRole("alertdialog")).toHaveAttribute("data-size", "sm");
  const cancel = screen.getByRole("button", { name: "Don't allow" });
  const action = screen.getByRole("button", { name: "Allow" });
  await waitFor(() => expect(cancel.offsetTop).toBe(action.offsetTop));
  await expect(cancel.offsetWidth).toBe(action.offsetWidth);
});

export const WithMedia = meta.story({
  render(args) {
    return (
      <AlertDialog {...args}>
        <AlertDialogTrigger asChild>
          <Button variant="outline">Share Project</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogMedia>
              <CircleFadingPlusIcon />
            </AlertDialogMedia>
            <AlertDialogTitle>Share this project?</AlertDialogTitle>
            <AlertDialogDescription>
              Anyone with the link will be able to view and edit this project.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Share</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }
});

export const SmallWithMedia = meta.story({
  render(args) {
    return (
      <AlertDialog {...args}>
        <AlertDialogTrigger asChild>
          <Button variant="outline">Show Dialog</Button>
        </AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia>
              <BluetoothIcon />
            </AlertDialogMedia>
            <AlertDialogTitle>Allow accessory to connect?</AlertDialogTitle>
            <AlertDialogDescription>
              Do you want to allow the USB accessory to connect to this device?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Don&apos;t allow</AlertDialogCancel>
            <AlertDialogAction>Allow</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }
});

export const Destructive = meta.story({
  render(args) {
    return (
      <AlertDialog {...args}>
        <AlertDialogTrigger asChild>
          <Button variant="error">Delete Chat</Button>
        </AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-error/10 text-error dark:bg-error/20 dark:text-error">
              <Trash2Icon />
            </AlertDialogMedia>
            <AlertDialogTitle>Delete chat?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this chat conversation. View <a href="#settings">Settings</a> to delete any
              memories saved during this chat.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
            <AlertDialogAction variant="error">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }
});

Destructive.test("The action takes the button variant and keeps its own data-slot", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Delete Chat" }));
  const action = await screen.findByRole("button", { name: "Delete" });
  await expect(action).toHaveAttribute("data-variant", "error");
  await expect(action).toHaveAttribute("data-slot", "alert-dialog-action");
  await expect(screen.getByRole("button", { name: "Cancel" })).toHaveAttribute("data-variant", "outline");
});

export const Controlled = meta.story({
  render({ onOpenChange }) {
    const [open, setOpen] = React.useState(false);
    const [isDeleting, setIsDeleting] = React.useState(false);

    function handleOpenChange(nextOpen: boolean) {
      setOpen(nextOpen);
      onOpenChange?.(nextOpen);
    }

    async function handleDelete(event: React.MouseEvent) {
      event.preventDefault();
      setIsDeleting(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsDeleting(false);
      handleOpenChange(false);
    }

    return (
      <AlertDialog onOpenChange={handleOpenChange} open={open}>
        <AlertDialogTrigger asChild>
          <Button variant="error">Delete Project</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this project?</AlertDialogTitle>
            <AlertDialogDescription>Its files and history are removed for good.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction disabled={isDeleting} onClick={handleDelete} variant="error">
              {isDeleting ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }
});

Controlled.test("Stays open until the action finishes", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Delete Project" }));
  await userEvent.click(await screen.findByRole("button", { name: "Delete" }));
  await expect(await screen.findByRole("button", { name: "Deleting…" })).toBeDisabled();
  await expect(screen.getByRole("alertdialog")).toHaveAttribute("data-state", "open");
  await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument(), { timeout: 5000 });
});

export const InDialog = meta.story({
  render(args) {
    return (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Alert Dialog Example</DialogTitle>
            <DialogDescription>Click the button below to open an alert dialog.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <AlertDialog {...args}>
              <AlertDialogTrigger asChild>
                <Button>Open Alert Dialog</Button>
              </AlertDialogTrigger>
              <AlertDialogContent size="sm">
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your account and remove your data from
                    our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Continue</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }
});

InDialog.test("Closing the alert dialog leaves the dialog open", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open Dialog" }));
  await userEvent.click(await screen.findByRole("button", { name: "Open Alert Dialog" }));
  await screen.findByRole("alertdialog");
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  await expect(await screen.findByRole("dialog", { name: "Alert Dialog Example" })).toHaveAttribute(
    "data-state",
    "open"
  );
});

export const RightToLeft = meta.story({
  render(args) {
    return (
      <div className="flex gap-4" dir="rtl">
        <AlertDialog {...args}>
          <AlertDialogTrigger asChild>
            <Button variant="outline">إظهار الحوار</Button>
          </AlertDialogTrigger>
          <AlertDialogContent dir="rtl" lang="ar">
            <AlertDialogHeader>
              <AlertDialogTitle>هل أنت متأكد تمامًا؟</AlertDialogTitle>
              <AlertDialogDescription>
                لا يمكن التراجع عن هذا الإجراء. سيؤدي هذا إلى حذف حسابك نهائيًا من خوادمنا.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>إلغاء</AlertDialogCancel>
              <AlertDialogAction>متابعة</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <AlertDialog {...args}>
          <AlertDialogTrigger asChild>
            <Button variant="outline">إظهار الحوار (صغير)</Button>
          </AlertDialogTrigger>
          <AlertDialogContent dir="rtl" lang="ar" size="sm">
            <AlertDialogHeader>
              <AlertDialogMedia>
                <BluetoothIcon />
              </AlertDialogMedia>
              <AlertDialogTitle>السماح للملحق بالاتصال؟</AlertDialogTitle>
              <AlertDialogDescription>هل تريد السماح لملحق USB بالاتصال بهذا الجهاز؟</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>عدم السماح</AlertDialogCancel>
              <AlertDialogAction>السماح</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }
});

RightToLeft.test("Aligns the title and description to the right", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "إظهار الحوار" }));
  const dialog = await screen.findByRole("alertdialog", { name: "هل أنت متأكد تمامًا؟" });
  const header = dialog.querySelector('[data-slot="alert-dialog-header"]') as Element;
  await expect(getComputedStyle(header).direction).toBe("rtl");
  await expect(getComputedStyle(header).textAlign).toBe("start");
});
