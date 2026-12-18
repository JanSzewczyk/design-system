import { CalculatorIcon, CalendarIcon, CreditCardIcon, SettingsIcon, SmileIcon, UserIcon } from "lucide-react";
import * as React from "react";

import { expect, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut
} from "./index";

const meta = preview.meta({
  argTypes: {
    loop: { control: "boolean" },
    shouldFilter: { control: "boolean" },
    vimBindings: { control: "boolean" }
  },
  component: Command,
  subcomponents: {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
    CommandShortcut
  },
  tags: ["new", "!autodocs"],
  title: "Components/Command"
});

export const Playground = meta.story({
  args: {
    label: "Command menu",
    loop: false,
    shouldFilter: true,
    vimBindings: true
  },
  render(args) {
    return (
      <Command className="max-w-sm rounded-lg border" {...args}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem>Calendar</CommandItem>
            <CommandItem>Search Emoji</CommandItem>
            <CommandItem>Calculator</CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem>Profile</CommandItem>
            <CommandItem>Billing</CommandItem>
            <CommandItem>Settings</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    );
  }
});

export const WithGroupsAndIcons = meta.story({
  render() {
    return (
      <Command className="max-w-sm rounded-lg border">
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem>
              <CalendarIcon />
              Calendar
            </CommandItem>
            <CommandItem>
              <SmileIcon />
              Search Emoji
            </CommandItem>
            <CommandItem>
              <CalculatorIcon />
              Calculator
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem>
              <UserIcon />
              Profile
            </CommandItem>
            <CommandItem>
              <CreditCardIcon />
              Billing
            </CommandItem>
            <CommandItem>
              <SettingsIcon />
              Settings
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    );
  }
});

export const WithShortcuts = meta.story({
  render() {
    return (
      <Command className="max-w-sm rounded-lg border">
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Settings">
            <CommandItem>
              <UserIcon />
              Profile
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <CreditCardIcon />
              Billing
              <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <SettingsIcon />
              Settings
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    );
  }
});

export const Scrollable = meta.story({
  render() {
    const timezones = [
      "Africa/Cairo",
      "Africa/Lagos",
      "America/Chicago",
      "America/Los_Angeles",
      "America/New_York",
      "America/Sao_Paulo",
      "Asia/Dubai",
      "Asia/Kolkata",
      "Asia/Singapore",
      "Asia/Tokyo",
      "Australia/Sydney",
      "Europe/Berlin",
      "Europe/London",
      "Europe/Warsaw",
      "Pacific/Auckland"
    ];

    return (
      <Command className="max-w-sm rounded-lg border">
        <CommandInput placeholder="Search timezone..." />
        <CommandList>
          <CommandEmpty>No timezone found.</CommandEmpty>
          <CommandGroup heading="Timezones">
            {timezones.map((timezone) => (
              <CommandItem key={timezone}>{timezone}</CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    );
  }
});

export const DisabledItems = meta.story({
  render() {
    return (
      <Command className="max-w-sm rounded-lg border">
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Account">
            <CommandItem>Profile</CommandItem>
            <CommandItem disabled>Billing (admins only)</CommandItem>
            <CommandItem>Settings</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    );
  }
});

export const WithSelection = meta.story({
  render() {
    const [selected, setSelected] = React.useState<string>("Nothing yet");

    return (
      <div className="flex max-w-sm flex-col gap-3">
        <Command className="rounded-lg border">
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              {["Calendar", "Search Emoji", "Calculator"].map((name) => (
                <CommandItem key={name} onSelect={setSelected}>
                  {name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
        <p className="text-muted-foreground text-sm">
          Selected: <span className="text-foreground">{selected}</span>
        </p>
      </div>
    );
  }
});

export const InDialog = meta.story({
  render() {
    const [open, setOpen] = React.useState(false);

    React.useEffect(() => {
      function onKeyDown(event: KeyboardEvent) {
        if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
          event.preventDefault();
          setOpen((current) => !current);
        }
      }

      document.addEventListener("keydown", onKeyDown);

      return () => document.removeEventListener("keydown", onKeyDown);
    }, []);

    return (
      <>
        <Button onClick={() => setOpen(true)} variant="outline">
          Open menu
        </Button>
        <CommandDialog onOpenChange={setOpen} open={open}>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem onSelect={() => setOpen(false)}>
                <CalendarIcon />
                Calendar
              </CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>
                <SmileIcon />
                Search Emoji
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Settings">
              <CommandItem onSelect={() => setOpen(false)}>
                <UserIcon />
                Profile
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </>
    );
  }
});

export const RightToLeft = meta.story({
  render() {
    return (
      <div dir="rtl">
        <Command className="max-w-sm rounded-lg border">
          <CommandInput placeholder="اكتب أمراً أو ابحث..." />
          <CommandList>
            <CommandEmpty>لا توجد نتائج.</CommandEmpty>
            <CommandGroup heading="اقتراحات">
              <CommandItem>التقويم</CommandItem>
              <CommandItem>البحث عن رمز تعبيري</CommandItem>
              <CommandItem>الآلة الحاسبة</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    );
  }
});

Playground.test("Renders the menu with a search input and all items", async ({ canvas }) => {
  await expect(canvas.getByRole("combobox")).toHaveAttribute("data-slot", "command-input");
  await expect(canvas.getAllByRole("option")).toHaveLength(6);
});

Playground.test("Typing filters the items", async ({ canvas, userEvent }) => {
  await userEvent.type(canvas.getByRole("combobox"), "cal");

  await expect(canvas.getAllByRole("option")).toHaveLength(2);
  await expect(canvas.getByRole("option", { name: "Calendar" })).toBeVisible();
  await expect(canvas.getByRole("option", { name: "Calculator" })).toBeVisible();
  await expect(canvas.queryByRole("option", { name: "Profile" })).not.toBeInTheDocument();
});

Playground.test("Shows the empty state when nothing matches", async ({ canvas, userEvent }) => {
  await userEvent.type(canvas.getByRole("combobox"), "zzz");

  await expect(canvas.getByText("No results found.")).toBeVisible();
  await expect(canvas.queryAllByRole("option")).toHaveLength(0);
});

Playground.test("Arrow Down highlights the next item", async ({ canvas, userEvent, step }) => {
  await userEvent.click(canvas.getByRole("combobox"));

  await step("First item is highlighted initially", async () => {
    await expect(canvas.getByRole("option", { name: "Calendar" })).toHaveAttribute("aria-selected", "true");
  });

  await step("Arrow Down moves the highlight", async () => {
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("option", { name: "Search Emoji" })).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("option", { name: "Calendar" })).toHaveAttribute("aria-selected", "false");
  });

  await step("Arrow Up moves it back", async () => {
    await userEvent.keyboard("{ArrowUp}");
    await expect(canvas.getByRole("option", { name: "Calendar" })).toHaveAttribute("aria-selected", "true");
  });
});

Playground.test("End and Home jump to the last and first item", async ({ canvas, userEvent, step }) => {
  await userEvent.click(canvas.getByRole("combobox"));

  await step("End highlights the last item", async () => {
    await userEvent.keyboard("{End}");
    await expect(canvas.getByRole("option", { name: "Settings" })).toHaveAttribute("aria-selected", "true");
  });

  await step("Home highlights the first item", async () => {
    await userEvent.keyboard("{Home}");
    await expect(canvas.getByRole("option", { name: "Calendar" })).toHaveAttribute("aria-selected", "true");
  });
});

WithSelection.test("Enter selects the highlighted item and reports its value", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("combobox"));
  await userEvent.keyboard("{ArrowDown}{Enter}");

  await expect(canvas.getByText("Search Emoji", { selector: "span" })).toBeVisible();
});

WithSelection.test("Clicking an item selects it", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("option", { name: "Calculator" }));

  await expect(canvas.getByText("Calculator", { selector: "span" })).toBeVisible();
});

DisabledItems.test(
  "A disabled item is marked disabled and skipped by the keyboard",
  async ({ canvas, userEvent, step }) => {
    const billing = canvas.getByRole("option", { name: /Billing/ });

    await step("The disabled item exposes its state", async () => {
      await expect(billing).toHaveAttribute("aria-disabled", "true");
      await expect(billing).toHaveAttribute("data-disabled", "true");
    });

    await step("Arrow Down skips it", async () => {
      await userEvent.click(canvas.getByRole("combobox"));
      await userEvent.keyboard("{ArrowDown}");
      await expect(canvas.getByRole("option", { name: "Settings" })).toHaveAttribute("aria-selected", "true");
      await expect(billing).toHaveAttribute("aria-selected", "false");
    });
  }
);

InDialog.test(
  "The dialog opens from the button, is named by its title and closes on Escape",
  async ({ canvas, userEvent, step }) => {
    await step("Open the dialog", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Open menu" }));
      await waitFor(() => expect(screen.getByRole("dialog", { name: "Command Palette" })).toBeVisible());
    });

    await step("Filter inside the dialog", async () => {
      await userEvent.type(screen.getByRole("combobox"), "prof");
      await expect(screen.getAllByRole("option")).toHaveLength(1);
    });

    await step("Escape closes it", async () => {
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    });
  }
);

InDialog.test("Selecting an item closes the dialog", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open menu" }));
  await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());

  await userEvent.click(screen.getByRole("option", { name: "Calendar" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
});
