import {
  BadgeCheckIcon,
  BellIcon,
  Building2Icon,
  ClipboardIcon,
  CopyIcon,
  CreditCardIcon,
  DownloadIcon,
  EyeIcon,
  FileCodeIcon,
  FileIcon,
  FileTextIcon,
  FolderIcon,
  FolderOpenIcon,
  FolderSearchIcon,
  HelpCircleIcon,
  KeyboardIcon,
  LanguagesIcon,
  LayoutIcon,
  LogOutIcon,
  MailIcon,
  MessageSquareIcon,
  MonitorIcon,
  MoonIcon,
  MoreHorizontalIcon,
  PaletteIcon,
  PencilIcon,
  SaveIcon,
  ScissorsIcon,
  SettingsIcon,
  ShareIcon,
  ShieldIcon,
  SunIcon,
  TrashIcon,
  UserIcon,
  WalletIcon
} from "lucide-react";
import * as React from "react";

import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Avatar, AvatarFallback, AvatarImage } from "../avatar";
import { Button } from "../button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger
} from ".";

const meta = preview.meta({
  argTypes: {
    defaultOpen: { control: false },
    dir: { control: "select", options: ["ltr", "rtl"] },
    open: { control: false }
  },
  component: DropdownMenu,
  subcomponents: {
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger
  },
  tags: ["new", "!autodocs"],
  title: "Components/Dropdown Menu"
});

export const Playground = meta.story({
  args: {
    dir: "ltr",
    modal: true,
    onOpenChange: fn()
  },
  render(args) {
    return (
      <DropdownMenu {...args}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Open</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-40">
          <DropdownMenuGroup>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuItem>
              Profile
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              Billing
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              Settings
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>Team</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>Email</DropdownMenuItem>
                  <DropdownMenuItem>Message</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>More...</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
            <DropdownMenuItem>
              New Team
              <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>GitHub</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuItem disabled>API</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              Log out
              <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

Playground.test("Clicking the trigger opens the menu", async ({ args, canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Open" });
  await expect(trigger).toHaveAttribute("data-slot", "dropdown-menu-trigger");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(screen.queryByRole("menu")).not.toBeInTheDocument();

  await userEvent.click(trigger);
  const menu = await screen.findByRole("menu", { name: "Open" });
  await waitFor(() => expect(menu).toBeVisible());
  await expect(menu).toHaveAttribute("data-slot", "dropdown-menu-content");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);
});

for (const [name, key] of [
  ["Enter", "{Enter}"],
  ["Space", " "],
  ["Arrow Down", "{ArrowDown}"]
]) {
  Playground.test(`${name} on the trigger opens the menu on its first item`, async ({ canvas, userEvent }) => {
    canvas.getByRole("button", { name: "Open" }).focus();
    await userEvent.keyboard(key);
    await waitFor(() => expect(screen.getByRole("menuitem", { name: /Profile/ })).toHaveFocus());
  });
}

Playground.test("Escape closes the menu and returns focus to the trigger", async ({ args, canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Open" });
  await userEvent.click(trigger);
  await screen.findByRole("menu");
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  await waitFor(() => expect(trigger).toHaveFocus());
  await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
});

Playground.test("Picking an item closes the menu", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open" }));
  await userEvent.click(await screen.findByRole("menuitem", { name: /Billing/ }));
  await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
});

Playground.test("Typing moves focus to the matching item", async ({ canvas, userEvent }) => {
  canvas.getByRole("button", { name: "Open" }).focus();
  await userEvent.keyboard("{Enter}");
  await waitFor(() => expect(screen.getByRole("menuitem", { name: /Profile/ })).toHaveFocus());
  await userEvent.keyboard("sup");
  await waitFor(() => expect(screen.getByRole("menuitem", { name: "Support" })).toHaveFocus());
});

export const LabelsAndSeparators = meta.story({
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Billing</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>GitHub</DropdownMenuItem>
        <DropdownMenuItem>Support</DropdownMenuItem>
        <DropdownMenuItem disabled>API</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
});

LabelsAndSeparators.test(
  "Arrow keys, Home and End skip the label and the disabled item",
  async ({ canvas, userEvent }) => {
    canvas.getByRole("button", { name: "Open" }).focus();
    await userEvent.keyboard("{Enter}");
    const first = await screen.findByRole("menuitem", { name: "Profile" });
    const last = screen.getByRole("menuitem", { name: "Support" });
    await expect(screen.getByRole("menuitem", { name: "API" })).toHaveAttribute("aria-disabled", "true");
    await waitFor(() => expect(first).toHaveFocus());

    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "Billing" })).toHaveFocus());
    await userEvent.keyboard("{ArrowUp}");
    await waitFor(() => expect(first).toHaveFocus());
    await userEvent.keyboard("{End}");
    await waitFor(() => expect(last).toHaveFocus());
    await userEvent.keyboard("{Home}");
    await waitFor(() => expect(first).toHaveFocus());
  }
);

export const Submenu = meta.story({
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem>Team</DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Email</DropdownMenuItem>
                <DropdownMenuItem>Message</DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>More options</DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                      <DropdownMenuItem>Calendly</DropdownMenuItem>
                      <DropdownMenuItem>Slack</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Webhook</DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Advanced...</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          <DropdownMenuItem>
            New Team
            <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
});

Submenu.test("Arrow Right opens the submenu and Arrow Left closes it", async ({ canvas, userEvent }) => {
  canvas.getByRole("button", { name: "Open" }).focus();
  await userEvent.keyboard("{Enter}");
  const subTrigger = await screen.findByRole("menuitem", { name: "Invite users" });
  await waitFor(() => expect(screen.getByRole("menuitem", { name: "Team" })).toHaveFocus());
  await userEvent.keyboard("{ArrowDown}");
  await waitFor(() => expect(subTrigger).toHaveFocus());

  await userEvent.keyboard("{ArrowRight}");
  await waitFor(() => expect(screen.getByRole("menuitem", { name: "Email" })).toHaveFocus());
  await expect(subTrigger).toHaveAttribute("aria-expanded", "true");

  await userEvent.keyboard("{ArrowLeft}");
  await waitFor(() => expect(subTrigger).toHaveFocus());
  await expect(subTrigger).toHaveAttribute("aria-expanded", "false");
});

Submenu.test("Escape in a submenu closes the whole menu", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open" }));
  await userEvent.click(await screen.findByRole("menuitem", { name: "Invite users" }));
  await screen.findByRole("menuitem", { name: "Email" });
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryAllByRole("menu")).toHaveLength(0));
});

export const Shortcuts = meta.story({
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Billing
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Settings
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          Log out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
});

export const Icons = meta.story({
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <UserIcon />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CreditCardIcon />
          Billing
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SettingsIcon />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="error">
          <LogOutIcon />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
});

export const Inset = meta.story({
  render(args) {
    return (
      <DropdownMenu {...args}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Edit</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-44">
          <DropdownMenuGroup>
            <DropdownMenuLabel inset>Clipboard</DropdownMenuLabel>
            <DropdownMenuItem>
              <ScissorsIcon />
              Cut
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CopyIcon />
              Copy
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ClipboardIcon />
              Paste
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem inset>Select all</DropdownMenuItem>
            <DropdownMenuCheckboxItem checked inset>
              Spell check
            </DropdownMenuCheckboxItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger inset>Find</DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>Find in page</DropdownMenuItem>
                  <DropdownMenuItem>Replace</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

export const Checkboxes = meta.story({
  render: function CheckboxesStory() {
    const [showStatusBar, setShowStatusBar] = React.useState(true);
    const [showActivityBar, setShowActivityBar] = React.useState(false);
    const [showPanel, setShowPanel] = React.useState(false);

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Open</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-40">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Appearance</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked={showStatusBar ?? false} onCheckedChange={setShowStatusBar}>
              Status Bar
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={showActivityBar} disabled onCheckedChange={setShowActivityBar}>
              Activity Bar
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={showPanel} onCheckedChange={setShowPanel}>
              Panel
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

Checkboxes.test("Picking a checkbox item toggles it", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Open" });
  await userEvent.click(trigger);
  await expect(await screen.findByRole("menuitemcheckbox", { name: "Status Bar" })).toBeChecked();
  await expect(screen.getByRole("menuitemcheckbox", { name: "Activity Bar" })).toHaveAttribute("aria-disabled", "true");
  const panel = screen.getByRole("menuitemcheckbox", { name: "Panel" });
  await expect(panel).not.toBeChecked();

  await userEvent.click(panel);
  await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  await userEvent.click(trigger);
  await expect(await screen.findByRole("menuitemcheckbox", { name: "Panel" })).toBeChecked();
});

export const CheckboxesIcons = meta.story({
  render() {
    const [notifications, setNotifications] = React.useState({
      email: true,
      push: true,
      sms: false
    });

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Notifications</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-48">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Notification Preferences</DropdownMenuLabel>
            <DropdownMenuCheckboxItem
              checked={notifications.email}
              onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked === true })}
            >
              <MailIcon />
              Email notifications
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={notifications.sms}
              onCheckedChange={(checked) => setNotifications({ ...notifications, sms: checked === true })}
            >
              <MessageSquareIcon />
              SMS notifications
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={notifications.push}
              onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked === true })}
            >
              <BellIcon />
              Push notifications
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

export const StayOpen = meta.story({
  render: function StayOpenStory(args) {
    const [columns, setColumns] = React.useState({ amount: true, email: false, status: true });

    return (
      <DropdownMenu {...args}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Columns</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-40">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Visible columns</DropdownMenuLabel>
            <DropdownMenuCheckboxItem
              checked={columns.status}
              onCheckedChange={(checked) => setColumns({ ...columns, status: checked })}
              onSelect={(event) => event.preventDefault()}
            >
              Status
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={columns.email}
              onCheckedChange={(checked) => setColumns({ ...columns, email: checked })}
              onSelect={(event) => event.preventDefault()}
            >
              Email
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={columns.amount}
              onCheckedChange={(checked) => setColumns({ ...columns, amount: checked })}
              onSelect={(event) => event.preventDefault()}
            >
              Amount
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

StayOpen.test("The menu stays open while columns are toggled", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Columns" }));
  const email = await screen.findByRole("menuitemcheckbox", { name: "Email" });
  const amount = screen.getByRole("menuitemcheckbox", { name: "Amount" });
  await userEvent.click(email);
  await waitFor(() => expect(email).toBeChecked());
  await userEvent.click(amount);
  await waitFor(() => expect(amount).not.toBeChecked());
  await expect(screen.getByRole("menu")).toHaveAttribute("data-state", "open");
});

export const RadioGroup = meta.story({
  render() {
    const [position, setPosition] = React.useState("bottom");

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Open</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-32">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
            <DropdownMenuRadioGroup onValueChange={setPosition} value={position}>
              <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

RadioGroup.test("Picking a radio item checks it and unchecks the other", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Open" });
  await userEvent.click(trigger);
  await expect(await screen.findByRole("menuitemradio", { name: "Bottom" })).toBeChecked();

  await userEvent.click(screen.getByRole("menuitemradio", { name: "Right" }));
  await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  await userEvent.click(trigger);
  await expect(await screen.findByRole("menuitemradio", { name: "Right" })).toBeChecked();
  await expect(screen.getByRole("menuitemradio", { name: "Bottom" })).not.toBeChecked();
});

export const RadioIcons = meta.story({
  render() {
    const [paymentMethod, setPaymentMethod] = React.useState("card");

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Payment Method</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Select Payment Method</DropdownMenuLabel>
            <DropdownMenuRadioGroup onValueChange={setPaymentMethod} value={paymentMethod}>
              <DropdownMenuRadioItem value="card">
                <CreditCardIcon />
                Credit Card
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="paypal">
                <WalletIcon />
                PayPal
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="bank">
                <Building2Icon />
                Bank Transfer
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

export const ErrorItem = meta.story({
  render() {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Actions</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <PencilIcon />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ShareIcon />
              Share
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem variant="error">
              <TrashIcon />
              Delete
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

ErrorItem.test("Only the destructive item has the error variant", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Actions" }));
  await expect(await screen.findByRole("menuitem", { name: "Delete" })).toHaveAttribute("data-variant", "error");
  await expect(screen.getByRole("menuitem", { name: "Edit" })).toHaveAttribute("data-variant", "default");
});

export const AvatarTrigger = meta.story({
  render() {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button aria-label="Open account menu" className="rounded-full" size="icon" variant="ghost">
            <Avatar>
              <AvatarImage alt="shadcn" src="https://github.com/shadcn.png" />
              <AvatarFallback>LR</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <BadgeCheckIcon />
              Account
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CreditCardIcon />
              Billing
            </DropdownMenuItem>
            <DropdownMenuItem>
              <BellIcon />
              Notifications
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LogOutIcon />
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

AvatarTrigger.test("The avatar button opens the account menu", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Open account menu" }));
  await expect(await screen.findByRole("menu", { name: "Open account menu" })).toHaveAttribute("data-align", "end");
});

export const LinkItems = meta.story({
  render(args) {
    return (
      <DropdownMenu {...args}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Help</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem asChild>
            <a href="#documentation">Documentation</a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <a href="#changelog">Changelog</a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <a href="#support">Contact support</a>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

LinkItems.test("Items render as links", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Help" }));
  const item = await screen.findByRole("menuitem", { name: "Changelog" });
  await expect(item.tagName).toBe("A");
  await expect(item).toHaveAttribute("href", "#changelog");
  await expect(item).toHaveAttribute("data-slot", "dropdown-menu-item");
});

export const Controlled = meta.story({
  render: function ControlledStory(args) {
    const [open, setOpen] = React.useState(false);

    return (
      <div className="flex items-center gap-4">
        <DropdownMenu {...args} onOpenChange={setOpen} open={open}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Sort by</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Name</DropdownMenuItem>
            <DropdownMenuItem>Last modified</DropdownMenuItem>
            <DropdownMenuItem>Size</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <p className="text-muted-foreground text-sm">The menu is {open ? "open" : "closed"}.</p>
      </div>
    );
  }
});

Controlled.test("The open state follows the menu", async ({ canvas, userEvent }) => {
  await expect(canvas.getByText("The menu is closed.")).toBeVisible();
  await userEvent.click(canvas.getByRole("button", { name: "Sort by" }));
  await screen.findByRole("menu");
  await expect(canvas.getByText("The menu is open.")).toBeVisible();
  await userEvent.click(screen.getByRole("menuitem", { name: "Name" }));
  await expect(await canvas.findByText("The menu is closed.")).toBeVisible();
});

export const Complex = meta.story({
  render() {
    const [notifications, setNotifications] = React.useState({
      email: true,
      push: true,
      sms: false
    });
    const [theme, setTheme] = React.useState("light");

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Complex Menu</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-44">
          <DropdownMenuGroup>
            <DropdownMenuLabel>File</DropdownMenuLabel>
            <DropdownMenuItem>
              <FileIcon />
              New File
              <DropdownMenuShortcut>⌘N</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FolderIcon />
              New Folder
              <DropdownMenuShortcut>⇧⌘N</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <FolderOpenIcon />
                Open Recent
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Recent Projects</DropdownMenuLabel>
                    <DropdownMenuItem>
                      <FileCodeIcon />
                      Project Alpha
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <FileCodeIcon />
                      Project Beta
                    </DropdownMenuItem>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>
                        <MoreHorizontalIcon />
                        More Projects
                      </DropdownMenuSubTrigger>
                      <DropdownMenuPortal>
                        <DropdownMenuSubContent>
                          <DropdownMenuItem>
                            <FileCodeIcon />
                            Project Gamma
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileCodeIcon />
                            Project Delta
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuPortal>
                    </DropdownMenuSub>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem>
                      <FolderSearchIcon />
                      Browse...
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <SaveIcon />
              Save
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <DownloadIcon />
              Export
              <DropdownMenuShortcut>⇧⌘E</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>View</DropdownMenuLabel>
            <DropdownMenuCheckboxItem
              checked={notifications.email}
              onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked === true })}
            >
              <EyeIcon />
              Show Sidebar
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={notifications.sms}
              onCheckedChange={(checked) => setNotifications({ ...notifications, sms: checked === true })}
            >
              <LayoutIcon />
              Show Status Bar
            </DropdownMenuCheckboxItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <PaletteIcon />
                Theme
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                    <DropdownMenuRadioGroup onValueChange={setTheme} value={theme}>
                      <DropdownMenuRadioItem value="light">
                        <SunIcon />
                        Light
                      </DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="dark">
                        <MoonIcon />
                        Dark
                      </DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="system">
                        <MonitorIcon />
                        System
                      </DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                  </DropdownMenuGroup>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            <DropdownMenuItem>
              <UserIcon />
              Profile
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CreditCardIcon />
              Billing
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <SettingsIcon />
                Settings
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Preferences</DropdownMenuLabel>
                    <DropdownMenuItem>
                      <KeyboardIcon />
                      Keyboard Shortcuts
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <LanguagesIcon />
                      Language
                    </DropdownMenuItem>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>
                        <BellIcon />
                        Notifications
                      </DropdownMenuSubTrigger>
                      <DropdownMenuPortal>
                        <DropdownMenuSubContent>
                          <DropdownMenuGroup>
                            <DropdownMenuLabel>Notification Types</DropdownMenuLabel>
                            <DropdownMenuCheckboxItem
                              checked={notifications.push}
                              onCheckedChange={(checked) =>
                                setNotifications({
                                  ...notifications,
                                  push: checked === true
                                })
                              }
                            >
                              <BellIcon />
                              Push Notifications
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem
                              checked={notifications.email}
                              onCheckedChange={(checked) =>
                                setNotifications({
                                  ...notifications,
                                  email: checked === true
                                })
                              }
                            >
                              <MailIcon />
                              Email Notifications
                            </DropdownMenuCheckboxItem>
                          </DropdownMenuGroup>
                        </DropdownMenuSubContent>
                      </DropdownMenuPortal>
                    </DropdownMenuSub>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem>
                      <ShieldIcon />
                      Privacy & Security
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <HelpCircleIcon />
              Help & Support
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FileTextIcon />
              Documentation
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem variant="error">
              <LogOutIcon />
              Sign Out
              <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
});

Complex.test("The theme is picked in a submenu", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Complex Menu" });
  await userEvent.click(trigger);
  await userEvent.click(await screen.findByRole("menuitem", { name: "Theme" }));
  await expect(await screen.findByRole("menuitemradio", { name: "Light" })).toBeChecked();
  await userEvent.click(screen.getByRole("menuitemradio", { name: "Dark" }));
  await waitFor(() => expect(screen.queryAllByRole("menu")).toHaveLength(0));

  await userEvent.click(trigger);
  await userEvent.click(await screen.findByRole("menuitem", { name: "Theme" }));
  await expect(await screen.findByRole("menuitemradio", { name: "Dark" })).toBeChecked();
});

export const RightToLeft = meta.story({
  render: function RightToLeftStory(args) {
    const [showStatusBar, setShowStatusBar] = React.useState(true);
    const [showActivityBar, setShowActivityBar] = React.useState(false);
    const [showPanel, setShowPanel] = React.useState(false);
    const [position, setPosition] = React.useState("bottom");

    return (
      <div dir="rtl">
        <DropdownMenu {...args} dir="rtl">
          <DropdownMenuTrigger asChild>
            <Button variant="outline">افتح القائمة</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-36">
            <DropdownMenuGroup>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>الحساب</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <DropdownMenuGroup>
                      <DropdownMenuItem>
                        <UserIcon />
                        الملف الشخصي
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <CreditCardIcon />
                        الفوترة
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <SettingsIcon />
                        الإعدادات
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>الفريق</DropdownMenuLabel>
              <DropdownMenuItem>الفريق</DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>دعوة المستخدمين</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem>البريد الإلكتروني</DropdownMenuItem>
                    <DropdownMenuItem>رسالة</DropdownMenuItem>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>المزيد</DropdownMenuSubTrigger>
                      <DropdownMenuPortal>
                        <DropdownMenuSubContent>
                          <DropdownMenuItem>تقويم</DropdownMenuItem>
                          <DropdownMenuItem>دردشة</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>خطاف ويب</DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuPortal>
                    </DropdownMenuSub>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>متقدم...</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
              <DropdownMenuItem>
                فريق جديد
                <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>عرض</DropdownMenuLabel>
              <DropdownMenuCheckboxItem checked={showStatusBar} onCheckedChange={setShowStatusBar}>
                شريط الحالة
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={showActivityBar} onCheckedChange={setShowActivityBar}>
                شريط النشاط
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={showPanel} onCheckedChange={setShowPanel}>
                اللوحة
              </DropdownMenuCheckboxItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>الموضع</DropdownMenuLabel>
              <DropdownMenuRadioGroup onValueChange={setPosition} value={position}>
                <DropdownMenuRadioItem value="top">أعلى</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="bottom">أسفل</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="right">يمين</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="left">يسار</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem variant="error">تسجيل الخروج</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }
});

RightToLeft.test("The shortcut and the check mark sit on the left", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "افتح القائمة" }));
  const menu = await screen.findByRole("menu");
  await expect(menu).toHaveAttribute("dir", "rtl");

  const gapOnTheLeft = (item: HTMLElement, element: Element) =>
    element.getBoundingClientRect().left - item.getBoundingClientRect().left;
  await expect(gapOnTheLeft(screen.getByRole("menuitem", { name: /فريق جديد/ }), screen.getByText("⌘+T"))).toBeLessThan(
    12
  );
  for (const item of [
    screen.getByRole("menuitemcheckbox", { name: "شريط الحالة" }),
    screen.getByRole("menuitemradio", { name: "أسفل" })
  ]) {
    await expect(gapOnTheLeft(item, item.querySelector("svg") as Element)).toBeLessThan(12);
  }
});

RightToLeft.test("Arrow Left opens a submenu and Arrow Right closes it", async ({ canvas, userEvent }) => {
  canvas.getByRole("button", { name: "افتح القائمة" }).focus();
  await userEvent.keyboard("{Enter}");
  const subTrigger = await screen.findByRole("menuitem", { name: "الحساب" });
  await waitFor(() => expect(subTrigger).toHaveFocus());

  await userEvent.keyboard("{ArrowLeft}");
  await waitFor(() => expect(screen.getByRole("menuitem", { name: "الملف الشخصي" })).toHaveFocus());
  await userEvent.keyboard("{ArrowRight}");
  await waitFor(() => expect(subTrigger).toHaveFocus());
  await expect(subTrigger).toHaveAttribute("aria-expanded", "false");
});
