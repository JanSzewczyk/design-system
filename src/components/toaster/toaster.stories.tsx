import { CalendarCheckIcon } from "lucide-react";
import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";

import { Button } from "../button";

import { Toaster, toast } from ".";

const undo = fn();

const meta = preview.meta({
  // Toasts outlive the test that showed them.
  async afterEach() {
    toast.dismiss();
    await waitFor(() => expect(document.querySelectorAll("[data-sonner-toast]")).toHaveLength(0));
  },
  argTypes: {
    closeButton: { control: "boolean" },
    duration: { control: "number" },
    expand: { control: "boolean" },
    invert: { control: "boolean" },
    position: {
      control: "select",
      options: ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"]
    },
    richColors: { control: "boolean" },
    theme: { control: "select", options: ["light", "dark", "system"] },
    visibleToasts: { control: "number" }
  },
  component: Toaster,
  parameters: {
    docs: {
      // The decorator adds a Toaster to every story, so on one page they would all show the same toast.
      story: { height: "320px", inline: false }
    }
  },
  title: "Components/Toaster"
});

export const Playground = meta.story({
  args: {
    closeButton: false,
    duration: 4000,
    expand: false,
    position: "bottom-right",
    richColors: false,
    visibleToasts: 3
  },
  render(args) {
    return (
      <>
        <Button
          onClick={() =>
            toast("Event has been created", {
              action: {
                label: "Undo",
                onClick: undo
              },
              description: "Sunday, December 03, 2023 at 9:00 AM",
              toasterId: "playground"
            })
          }
          variant="outline"
        >
          Show Toast
        </Button>
        <Toaster {...args} id="playground" />
      </>
    );
  }
});

Playground.test("Shows one toast with its title and description", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Show Toast" }));
  await expect(await screen.findByText("Event has been created")).toBeInTheDocument();
  await expect(screen.getByText("Sunday, December 03, 2023 at 9:00 AM")).toBeInTheDocument();
  await expect(document.querySelectorAll("[data-sonner-toast]")).toHaveLength(1);
});

Playground.test("The action runs its callback and closes the toast", async ({ canvas, userEvent }) => {
  undo.mockClear();
  await userEvent.click(canvas.getByRole("button", { name: "Show Toast" }));
  await userEvent.click(await screen.findByRole("button", { name: "Undo" }));
  await expect(undo).toHaveBeenCalledOnce();
  await waitFor(() => expect(screen.queryByText("Event has been created")).not.toBeInTheDocument());
});

Playground.test("The toasts are in a polite live region with a name", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Show Toast" }));
  const title = await screen.findByText("Event has been created");
  const region = title.closest("section");
  await expect(region).toHaveAttribute("aria-live", "polite");
  await expect(region).toHaveAttribute("aria-label", "Notifications alt+T");
});

Playground.test("The hotkey opens the list and Escape closes it", async ({ canvas, step, userEvent }) => {
  const button = canvas.getByRole("button", { name: "Show Toast" });
  await userEvent.click(button);
  await waitFor(() => expect(document.querySelectorAll("[data-sonner-toast]")).toHaveLength(1));
  await userEvent.click(button);
  await waitFor(() => expect(document.querySelectorAll("[data-sonner-toast]")).toHaveLength(2));
  const list = document.querySelector("[data-sonner-toaster]");
  const front = list?.querySelector("[data-front='true']");

  await step("Alt+T opens the list and focuses it", async () => {
    await userEvent.keyboard("{Alt>}{t}{/Alt}");
    await expect(list).toHaveFocus();
    await expect(front).toHaveAttribute("data-expanded", "true");
  });

  await step("Escape closes the list", async () => {
    await userEvent.keyboard("{Escape}");
    await expect(front).toHaveAttribute("data-expanded", "false");
  });
});

export const Types = meta.story({
  render() {
    return (
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => toast("Event has been created")} variant="outline">
          Default
        </Button>
        <Button onClick={() => toast.success("Event has been created")} variant="outline">
          Success
        </Button>
        <Button onClick={() => toast.info("Be at the area 10 minutes before the event time")} variant="outline">
          Info
        </Button>
        <Button onClick={() => toast.warning("Event start time cannot be earlier than 8am")} variant="outline">
          Warning
        </Button>
        <Button onClick={() => toast.error("Event has not been created")} variant="outline">
          Error
        </Button>
        <Button
          onClick={() => {
            toast.promise<{ name: string }>(
              () => new Promise((resolve) => setTimeout(() => resolve({ name: "Event" }), 2000)),
              {
                error: "Error",
                loading: "Loading...",
                success: (data) => `${data.name} has been created`
              }
            );
          }}
          variant="outline"
        >
          Promise
        </Button>
      </div>
    );
  }
});

Types.test("Each method shows a toast of its type", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Warning" }));
  const warning = await screen.findByText("Event start time cannot be earlier than 8am");
  await expect(warning.closest("[data-sonner-toast]")).toHaveAttribute("data-type", "warning");

  await userEvent.click(canvas.getByRole("button", { name: "Error" }));
  const error = await screen.findByText("Event has not been created");
  await expect(error.closest("[data-sonner-toast]")).toHaveAttribute("data-type", "error");
});

export const WithDescription = meta.story({
  render() {
    return (
      <Button
        className="w-fit"
        onClick={() =>
          toast("Event has been created", {
            description: "Monday, January 3rd at 6:00pm"
          })
        }
        variant="outline"
      >
        Show Toast
      </Button>
    );
  }
});

export const Positions = meta.story({
  render() {
    return (
      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={() => toast("Event has been created", { position: "top-left" })} variant="outline">
          Top Left
        </Button>
        <Button onClick={() => toast("Event has been created", { position: "top-center" })} variant="outline">
          Top Center
        </Button>
        <Button onClick={() => toast("Event has been created", { position: "top-right" })} variant="outline">
          Top Right
        </Button>
        <Button onClick={() => toast("Event has been created", { position: "bottom-left" })} variant="outline">
          Bottom Left
        </Button>
        <Button onClick={() => toast("Event has been created", { position: "bottom-center" })} variant="outline">
          Bottom Center
        </Button>
        <Button onClick={() => toast("Event has been created", { position: "bottom-right" })} variant="outline">
          Bottom Right
        </Button>
      </div>
    );
  }
});

Positions.test("The position of a toast overrides the one of the Toaster", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Top Left" }));
  const list = (await screen.findByText("Event has been created")).closest("ol");
  await expect(list).toHaveAttribute("data-y-position", "top");
  await expect(list).toHaveAttribute("data-x-position", "left");
});

export const WithActionAndCancel = meta.story({
  render() {
    return (
      <Button
        onClick={() =>
          toast("Invoice moved to the archive", {
            action: {
              label: "Undo",
              onClick: () => toast.success("Invoice restored")
            },
            cancel: {
              label: "Dismiss",
              onClick: () => {}
            }
          })
        }
        variant="outline"
      >
        Archive invoice
      </Button>
    );
  }
});

WithActionAndCancel.test("Cancel closes the toast without running the action", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Archive invoice" }));
  await userEvent.click(await screen.findByRole("button", { name: "Dismiss" }));
  await waitFor(() => expect(screen.queryByText("Invoice moved to the archive")).not.toBeInTheDocument());
  await expect(screen.queryByText("Invoice restored")).not.toBeInTheDocument();
});

export const PromiseStates = meta.story({
  render() {
    function saveProfile() {
      return new Promise<void>((resolve) => setTimeout(resolve, 1000));
    }
    function uploadPhoto() {
      return new Promise<void>((_, reject) => setTimeout(() => reject(new Error("too large")), 1000));
    }

    return (
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={() =>
            toast.promise(saveProfile, {
              error: "Profile not saved",
              loading: "Saving profile...",
              success: "Profile saved"
            })
          }
          variant="outline"
        >
          Save profile
        </Button>
        <Button
          onClick={() =>
            toast.promise(uploadPhoto, {
              error: (error: Error) => `Photo not uploaded: ${error.message}`,
              loading: "Uploading photo...",
              success: "Photo uploaded"
            })
          }
          variant="outline"
        >
          Upload photo
        </Button>
      </div>
    );
  }
});

PromiseStates.test("A resolved promise changes the loading toast to success", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Save profile" }));
  await expect(await screen.findByText("Saving profile...")).toBeInTheDocument();
  const success = await screen.findByText("Profile saved", undefined, { timeout: 3000 });
  await expect(success.closest("[data-sonner-toast]")).toHaveAttribute("data-type", "success");
  await expect(screen.queryByText("Saving profile...")).not.toBeInTheDocument();
});

PromiseStates.test("A rejected promise changes the loading toast to an error", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Upload photo" }));
  const error = await screen.findByText("Photo not uploaded: too large", undefined, { timeout: 3000 });
  await expect(error.closest("[data-sonner-toast]")).toHaveAttribute("data-type", "error");
});

export const Durations = meta.story({
  render() {
    return (
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => toast("Link copied", { duration: 1000 })} variant="outline">
          1 second
        </Button>
        <Button onClick={() => toast("Report sent to 12 people", { duration: 8000 })} variant="outline">
          8 seconds
        </Button>
        <Button
          onClick={() => toast("A new version is available", { closeButton: true, duration: Infinity })}
          variant="outline"
        >
          Until closed
        </Button>
      </div>
    );
  }
});

Durations.test("A toast closes on its own after its duration", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "1 second" }));
  await expect(await screen.findByText("Link copied")).toBeInTheDocument();
  await waitFor(() => expect(screen.queryByText("Link copied")).not.toBeInTheDocument(), { timeout: 3000 });
});

export const CloseButton = meta.story({
  args: { closeButton: true },
  render(args) {
    return (
      <>
        <Button onClick={() => toast("Export is ready", { toasterId: "close-button" })} variant="outline">
          Export report
        </Button>
        <Toaster {...args} id="close-button" />
      </>
    );
  }
});

CloseButton.test("The close button removes the toast", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Export report" }));
  await userEvent.click(await screen.findByRole("button", { name: "Close toast" }));
  await waitFor(() => expect(screen.queryByText("Export is ready")).not.toBeInTheDocument());
});

export const RichColors = meta.story({
  args: { richColors: true },
  render(args) {
    return (
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={() =>
            toast.success("Payment received", { description: "Invoice 2041 is paid.", toasterId: "rich-colors" })
          }
          variant="outline"
        >
          Success
        </Button>
        <Button
          onClick={() => toast.info("Maintenance starts at 10 PM", { toasterId: "rich-colors" })}
          variant="outline"
        >
          Info
        </Button>
        <Button onClick={() => toast.warning("Storage is almost full", { toasterId: "rich-colors" })} variant="outline">
          Warning
        </Button>
        <Button onClick={() => toast.error("Payment declined", { toasterId: "rich-colors" })} variant="outline">
          Error
        </Button>
        <Toaster {...args} id="rich-colors" />
      </div>
    );
  }
});

RichColors.test("Colours the toast and its description by type", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Success" }));
  const description = await screen.findByText("Invoice 2041 is paid.");
  const item = description.closest<HTMLElement>("[data-sonner-toast]");
  const list = description.closest<HTMLElement>("[data-sonner-toaster]");
  if (!item || !list) throw new Error("The toast is not in a Toaster");

  await expect(item).toHaveAttribute("data-rich-colors", "true");
  const probe = document.createElement("div");
  probe.style.backgroundColor = "var(--success-bg)";
  list.append(probe);
  const successBackground = getComputedStyle(probe).backgroundColor;
  probe.remove();
  await expect(getComputedStyle(item).backgroundColor).toBe(successBackground);
  await expect(getComputedStyle(description).color).toBe(getComputedStyle(item).color);
});

export const Expanded = meta.story({
  args: { expand: true },
  render(args) {
    return (
      <>
        <Button
          onClick={() => {
            toast.success("Contract uploaded", { toasterId: "expanded" });
            toast.success("Invoice uploaded", { toasterId: "expanded" });
            toast.error("Photo not uploaded", { toasterId: "expanded" });
          }}
          variant="outline"
        >
          Upload 3 files
        </Button>
        <Toaster {...args} id="expanded" />
      </>
    );
  }
});

Expanded.test("Shows every toast in full", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Upload 3 files" }));
  for (const title of ["Contract uploaded", "Invoice uploaded", "Photo not uploaded"]) {
    const item = (await screen.findByText(title)).closest("[data-sonner-toast]");
    await expect(item).toHaveAttribute("data-expanded", "true");
  }
});

export const CustomIcon = meta.story({
  render() {
    return (
      <Button
        onClick={() => toast("Meeting booked", { icon: <CalendarCheckIcon className="size-4" /> })}
        variant="outline"
      >
        Book meeting
      </Button>
    );
  }
});
