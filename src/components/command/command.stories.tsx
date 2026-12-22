import {
  BellIcon,
  CalculatorIcon,
  CalendarIcon,
  ClipboardPasteIcon,
  CodeIcon,
  CopyIcon,
  CreditCardIcon,
  FilePlusIcon,
  FileTextIcon,
  FolderIcon,
  FolderPlusIcon,
  HelpCircleIcon,
  HomeIcon,
  ImageIcon,
  InboxIcon,
  LayoutGridIcon,
  ListIcon,
  type LucideIcon,
  ScissorsIcon,
  SettingsIcon,
  SmileIcon,
  TrashIcon,
  UserIcon,
  ZoomInIcon,
  ZoomOutIcon
} from "lucide-react";
import * as React from "react";

import { expect, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import { Card, CardContent } from "~/components/card";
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

function MenuDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="flex flex-col gap-4">
      <Button className="w-fit" onClick={() => setOpen(true)} variant="outline">
        Open Menu
      </Button>
      <CommandDialog onOpenChange={setOpen} open={open}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {children}
        </CommandList>
      </CommandDialog>
    </div>
  );
}

type MenuEntry = { icon: LucideIcon; label: string; shortcut?: string };

const manyGroups: { heading: string; items: MenuEntry[] }[] = [
  {
    heading: "Navigation",
    items: [
      { icon: HomeIcon, label: "Home", shortcut: "⌘H" },
      { icon: InboxIcon, label: "Inbox", shortcut: "⌘I" },
      { icon: FileTextIcon, label: "Documents", shortcut: "⌘D" },
      { icon: FolderIcon, label: "Folders", shortcut: "⌘F" }
    ]
  },
  {
    heading: "Actions",
    items: [
      { icon: FilePlusIcon, label: "New File", shortcut: "⌘N" },
      { icon: FolderPlusIcon, label: "New Folder", shortcut: "⇧⌘N" },
      { icon: CopyIcon, label: "Copy", shortcut: "⌘C" },
      { icon: ScissorsIcon, label: "Cut", shortcut: "⌘X" },
      { icon: ClipboardPasteIcon, label: "Paste", shortcut: "⌘V" },
      { icon: TrashIcon, label: "Delete", shortcut: "⌫" }
    ]
  },
  {
    heading: "View",
    items: [
      { icon: LayoutGridIcon, label: "Grid View" },
      { icon: ListIcon, label: "List View" },
      { icon: ZoomInIcon, label: "Zoom In", shortcut: "⌘+" },
      { icon: ZoomOutIcon, label: "Zoom Out", shortcut: "⌘-" }
    ]
  },
  {
    heading: "Account",
    items: [
      { icon: UserIcon, label: "Profile", shortcut: "⌘P" },
      { icon: CreditCardIcon, label: "Billing", shortcut: "⌘B" },
      { icon: SettingsIcon, label: "Settings", shortcut: "⌘S" },
      { icon: BellIcon, label: "Notifications" },
      { icon: HelpCircleIcon, label: "Help & Support" }
    ]
  },
  {
    heading: "Tools",
    items: [
      { icon: CalculatorIcon, label: "Calculator" },
      { icon: CalendarIcon, label: "Calendar" },
      { icon: ImageIcon, label: "Image Editor" },
      { icon: CodeIcon, label: "Code Editor" }
    ]
  }
];

export const Playground = meta.story({
  args: {
    label: "Command menu",
    loop: false,
    shouldFilter: true,
    vimBindings: true
  },
  render(args) {
    return (
      <Command className="max-w-sm rounded border" {...args}>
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

export const Inline = meta.story({
  render() {
    return (
      <Card className="w-full max-w-sm p-0">
        <CardContent className="p-0">
          <Command>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                <CommandItem>
                  <CalendarIcon />
                  <span>Calendar</span>
                </CommandItem>
                <CommandItem>
                  <SmileIcon />
                  <span>Search Emoji</span>
                </CommandItem>
                <CommandItem>
                  <CalculatorIcon />
                  <span>Calculator</span>
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Settings">
                <CommandItem>
                  <UserIcon />
                  <span>Profile</span>
                  <CommandShortcut>⌘P</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <CreditCardIcon />
                  <span>Billing</span>
                  <CommandShortcut>⌘B</CommandShortcut>
                </CommandItem>
                <CommandItem>
                  <SettingsIcon />
                  <span>Settings</span>
                  <CommandShortcut>⌘S</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CardContent>
      </Card>
    );
  }
});

export const Basic = meta.story({
  render() {
    return (
      <MenuDialog>
        <CommandGroup heading="Suggestions">
          <CommandItem>Calendar</CommandItem>
          <CommandItem>Search Emoji</CommandItem>
          <CommandItem>Calculator</CommandItem>
        </CommandGroup>
      </MenuDialog>
    );
  }
});

export const WithShortcuts = meta.story({
  render() {
    return (
      <MenuDialog>
        <CommandGroup heading="Settings">
          <CommandItem>
            <span>Profile</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <span>Billing</span>
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <span>Settings</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </MenuDialog>
    );
  }
});

export const WithGroups = meta.story({
  render() {
    return (
      <MenuDialog>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <CalendarIcon />
            <span>Calendar</span>
          </CommandItem>
          <CommandItem>
            <SmileIcon />
            <span>Search Emoji</span>
          </CommandItem>
          <CommandItem>
            <CalculatorIcon />
            <span>Calculator</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <UserIcon />
            <span>Profile</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <CreditCardIcon />
            <span>Billing</span>
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            <span>Settings</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </MenuDialog>
    );
  }
});

export const ManyGroupsAndItems = meta.story({
  render() {
    return (
      <MenuDialog>
        {manyGroups.map((group, index) => (
          <React.Fragment key={group.heading}>
            {index > 0 ? <CommandSeparator /> : null}
            <CommandGroup heading={group.heading}>
              {group.items.map(({ icon: Icon, label, shortcut }) => (
                <CommandItem key={label}>
                  <Icon />
                  <span>{label}</span>
                  {shortcut ? <CommandShortcut>{shortcut}</CommandShortcut> : null}
                </CommandItem>
              ))}
            </CommandGroup>
          </React.Fragment>
        ))}
      </MenuDialog>
    );
  }
});

export const DisabledItems = meta.story({
  render() {
    return (
      <Command className="max-w-sm rounded border">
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
        <Command className="rounded border">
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

export const RightToLeft = meta.story({
  render() {
    return (
      <div dir="rtl">
        <Command className="max-w-sm rounded border">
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

Playground.test("Highlights only the first item initially", async ({ canvas }) => {
  const [first, second, third] = canvas.getAllByRole("option");

  await expect(first).toHaveAttribute("aria-selected", "true");
  await expect(getComputedStyle(first).backgroundColor).not.toBe(getComputedStyle(second).backgroundColor);
  await expect(getComputedStyle(second).backgroundColor).toBe(getComputedStyle(third).backgroundColor);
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

Inline.test("Renders groups with icons and shortcuts inside the card", async ({ canvas }) => {
  await expect(canvas.getAllByRole("option")).toHaveLength(6);
  await expect(canvas.getByText("⌘P")).toHaveAttribute("data-slot", "command-shortcut");
});

Basic.test(
  "The dialog opens from the button, is named by its title and closes on Escape",
  async ({ canvas, userEvent, step }) => {
    await step("Open the dialog", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Open Menu" }));
      await waitFor(() => expect(screen.getByRole("dialog", { name: "Command Palette" })).toBeVisible());
    });

    await step("Filter inside the dialog", async () => {
      await userEvent.type(screen.getByRole("combobox"), "emoji");
      await expect(screen.getAllByRole("option")).toHaveLength(1);
    });

    await step("Escape closes it", async () => {
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    });
  }
);

WithShortcuts.test("Shows the shortcut at the end of each item", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open Menu" }));
  await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());

  await expect(screen.getByText("⌘B")).toHaveAttribute("data-slot", "command-shortcut");
  await expect(screen.getAllByRole("option")).toHaveLength(3);
});

WithGroups.test("Shows both groups with their headings", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open Menu" }));
  await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());

  await expect(screen.getByText("Suggestions")).toBeVisible();
  await expect(screen.getByText("Settings", { selector: "[cmdk-group-heading]" })).toBeVisible();
});

ManyGroupsAndItems.test(
  "Filtering hides groups with no match and the list scrolls",
  async ({ canvas, userEvent, step }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open Menu" }));
    await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());

    await step("The list scrolls", async () => {
      const list = screen.getByRole("listbox");
      await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
    });

    await step("Typing keeps only matching items and their group", async () => {
      await userEvent.type(screen.getByRole("combobox"), "zoom");
      await expect(screen.getAllByRole("option")).toHaveLength(2);
      await expect(screen.getByText("Navigation")).not.toBeVisible();
      await expect(screen.getByText("View")).toBeVisible();
    });
  }
);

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
