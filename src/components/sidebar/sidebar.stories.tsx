import {
  AudioWaveformIcon,
  BadgeCheckIcon,
  BellIcon,
  BookOpenIcon,
  BotIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  ChevronUpIcon,
  CommandIcon,
  CreditCardIcon,
  FolderIcon,
  ForwardIcon,
  FrameIcon,
  GalleryVerticalEndIcon,
  LifeBuoyIcon,
  LogOutIcon,
  MapIcon,
  MoreHorizontalIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  PieChartIcon,
  PlusIcon,
  SendIcon,
  Settings2Icon,
  SparklesIcon,
  SquareTerminalIcon,
  Trash2Icon
} from "lucide-react";
import { Direction } from "radix-ui";
import * as React from "react";
import { expect, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  toast
} from "~/components";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  type SidebarProps,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar
} from ".";

const meta = preview.meta({
  argTypes: {
    collapsible: { control: "select", options: ["offcanvas", "icon", "none"] },
    side: { control: "inline-radio", options: ["left", "right"] },
    variant: { control: "select", options: ["sidebar", "floating", "inset"] }
  },
  component: Sidebar,
  parameters: {
    docs: {
      subtitle: "A composable, themeable and customizable sidebar component."
    },
    layout: "fullscreen"
  },
  subcomponents: {
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInput,
    SidebarInset,
    SidebarMenu,
    SidebarMenuAction,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSkeleton,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarProvider,
    SidebarRail,
    SidebarSeparator,
    SidebarTrigger
  },
  tags: ["new", "!autodocs"],
  title: "Components/Sidebar"
});

function getSlot(canvasElement: HTMLElement, slot: string) {
  return canvasElement.querySelector<HTMLElement>(`[data-slot="${slot}"]`) as HTMLElement;
}

function getVisibleTooltips() {
  return [...document.querySelectorAll('[data-slot="tooltip-content"]')].filter(
    (tooltip) => getComputedStyle(tooltip).display !== "none"
  );
}

const user = { avatar: "https://github.com/shadcn.png", email: "m@example.com", name: "shadcn" };

const teams = [
  { logo: GalleryVerticalEndIcon, name: "Acme Inc", plan: "Enterprise" },
  { logo: AudioWaveformIcon, name: "Acme Corp.", plan: "Startup" },
  { logo: CommandIcon, name: "Evil Corp.", plan: "Free" }
];

const platform = [
  { icon: SquareTerminalIcon, isActive: true, items: ["History", "Starred", "Settings"], title: "Playground" },
  { icon: BotIcon, items: ["Genesis", "Explorer", "Quantum"], title: "Models" },
  { icon: BookOpenIcon, items: ["Introduction", "Get Started", "Tutorials", "Changelog"], title: "Documentation" },
  { icon: Settings2Icon, items: ["General", "Team", "Billing", "Limits"], title: "Settings" }
];

const projects = [
  { badge: "24", icon: FrameIcon, name: "Design Engineering" },
  { badge: "12", icon: PieChartIcon, name: "Sales & Marketing" },
  { badge: "3", icon: MapIcon, name: "Travel" },
  { badge: "21", icon: LifeBuoyIcon, name: "Support" },
  { badge: "8", icon: SendIcon, name: "Feedback" }
];

const docsSections = [
  { items: ["Installation", "Project Structure"], title: "Getting Started" },
  {
    items: [
      "Routing",
      "Data Fetching",
      "Rendering",
      "Caching",
      "Styling",
      "Optimizing",
      "Configuring",
      "Testing",
      "Authentication",
      "Deploying",
      "Upgrading",
      "Examples"
    ],
    title: "Build Your Application"
  },
  {
    items: ["Components", "File Conventions", "Functions", "next.config.js Options", "CLI", "Edge Runtime"],
    title: "API Reference"
  },
  {
    items: ["Accessibility", "Fast Refresh", "Next.js Compiler", "Supported Browsers", "Turbopack"],
    title: "Architecture"
  }
];

function TeamSwitcher() {
  const { isMobile } = useSidebar();
  const [activeTeam, setActiveTeam] = React.useState(teams[0]);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              size="lg"
            >
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded">
                <activeTeam.logo className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{activeTeam.name}</span>
                <span className="truncate text-xs">{activeTeam.plan}</span>
              </div>
              <ChevronsUpDownIcon className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-muted-foreground text-xs">Teams</DropdownMenuLabel>
              {teams.map((team, index) => (
                <DropdownMenuItem className="gap-2 p-2" key={team.name} onClick={() => setActiveTeam(team)}>
                  <div className="flex size-6 items-center justify-center rounded border">
                    <team.logo className="size-3.5 shrink-0" />
                  </div>
                  {team.name}
                  <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem className="gap-2 p-2">
                <div className="flex size-6 items-center justify-center rounded border bg-transparent">
                  <PlusIcon className="size-4" />
                </div>
                <div className="text-muted-foreground font-medium">Add team</div>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

function NavMain() {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Platform</SidebarGroupLabel>
      <SidebarMenu>
        {platform.map((item) => (
          <Collapsible asChild className="group/collapsible" defaultOpen={item.isActive} key={item.title}>
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton tooltip={item.title}>
                  <item.icon />
                  <span>{item.title}</span>
                  <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.items.map((subItem) => (
                    <SidebarMenuSubItem key={subItem}>
                      <SidebarMenuSubButton asChild>
                        <a href="#">
                          <span>{subItem}</span>
                        </a>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}

function NavProjects() {
  const { isMobile } = useSidebar();

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>Projects</SidebarGroupLabel>
      <SidebarMenu>
        {projects.slice(0, 3).map((project) => (
          <SidebarMenuItem key={project.name}>
            <SidebarMenuButton asChild>
              <a href="#">
                <project.icon />
                <span>{project.name}</span>
              </a>
            </SidebarMenuButton>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuAction showOnHover>
                  <MoreHorizontalIcon />
                  <span className="sr-only">More</span>
                </SidebarMenuAction>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align={isMobile ? "end" : "start"}
                className="w-48"
                side={isMobile ? "bottom" : "right"}
              >
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <FolderIcon className="text-muted-foreground" />
                    <span>View Project</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <ForwardIcon className="text-muted-foreground" />
                    <span>Share Project</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <Trash2Icon className="text-muted-foreground" />
                    <span>Delete Project</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        ))}
        <SidebarMenuItem>
          <SidebarMenuButton className="text-sidebar-foreground/70">
            <MoreHorizontalIcon className="text-sidebar-foreground/70" />
            <span>More</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}

const userMenuLabels = {
  account: "Account",
  billing: "Billing",
  logOut: "Log out",
  notifications: "Notifications",
  upgrade: "Upgrade to Pro"
};

function NavUser({ labels = userMenuLabels }: { labels?: typeof userMenuLabels }) {
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              size="lg"
            >
              <Avatar className="size-8">
                <AvatarImage alt={user.name} src={user.avatar} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-start text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs">{user.email}</span>
              </div>
              <ChevronsUpDownIcon className="ms-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-start text-sm">
                  <Avatar className="size-8">
                    <AvatarImage alt={user.name} src={user.avatar} />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-start text-sm leading-tight">
                    <span className="truncate font-medium">{user.name}</span>
                    <span className="truncate text-xs">{user.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <SparklesIcon />
                {labels.upgrade}
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <BadgeCheckIcon />
                {labels.account}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCardIcon />
                {labels.billing}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <BellIcon />
                {labels.notifications}
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <LogOutIcon />
                {labels.logOut}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

// The sidebar is a closed sheet below 768px, so examples without a trigger need one there.
function MobileOpener({ collapsible }: Pick<SidebarProps, "collapsible">) {
  if (collapsible === "none") {
    return null;
  }

  return (
    <SidebarInset className="md:hidden">
      <header className="flex h-12 items-center px-4">
        <SidebarTrigger />
      </header>
    </SidebarInset>
  );
}

function renderApp(args: SidebarProps) {
  return (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarHeader>
          <TeamSwitcher />
        </SidebarHeader>
        <SidebarContent>
          <NavMain />
          <NavProjects />
        </SidebarContent>
        <SidebarFooter>
          <NavUser />
        </SidebarFooter>
        {args.collapsible !== "none" && <SidebarRail />}
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            {args.collapsible !== "none" && <SidebarTrigger className="-ml-1" />}
          </div>
        </header>
      </SidebarInset>
    </SidebarProvider>
  );
}

export const Playground = meta.story({
  args: { collapsible: "icon", side: "left", variant: "sidebar" },
  render: renderApp
});

Playground.test("Exposes state through data attributes", async ({ canvas, canvasElement }) => {
  const sidebar = getSlot(canvasElement, "sidebar");
  await expect(sidebar).toHaveAttribute("data-state", "expanded");
  await expect(sidebar).toHaveAttribute("data-collapsible", "");
  await expect(sidebar).toHaveAttribute("data-side", "left");
  await expect(sidebar).toHaveAttribute("data-variant", "sidebar");

  const button = canvas.getByRole("button", { name: "Models" });
  await expect(button).toHaveAttribute("data-active", "false");
  await expect(button).toHaveAttribute("data-size", "default");
});

Playground.test("Trigger collapses and expands the sidebar", async ({ canvasElement, userEvent, step }) => {
  const sidebar = getSlot(canvasElement, "sidebar");
  const trigger = getSlot(canvasElement, "sidebar-trigger");

  await step("Collapse", async () => {
    await userEvent.click(trigger);
    await expect(sidebar).toHaveAttribute("data-state", "collapsed");
    await expect(sidebar).toHaveAttribute("data-collapsible", "icon");
    await expect(document.cookie).toContain("sidebar_state=false");
  });

  await step("Expand", async () => {
    await userEvent.click(trigger);
    await expect(sidebar).toHaveAttribute("data-state", "expanded");
    await expect(document.cookie).toContain("sidebar_state=true");
  });
});

Playground.test("Cmd+B and Ctrl+B toggle the sidebar", async ({ canvasElement, userEvent, step }) => {
  const sidebar = getSlot(canvasElement, "sidebar");

  await step("Ctrl+B collapses", async () => {
    await userEvent.keyboard("{Control>}b{/Control}");
    await expect(sidebar).toHaveAttribute("data-state", "collapsed");
  });

  await step("Cmd+B expands", async () => {
    await userEvent.keyboard("{Meta>}b{/Meta}");
    await expect(sidebar).toHaveAttribute("data-state", "expanded");
  });
});

Playground.test("Rail toggles the sidebar and is skipped by Tab", async ({ canvasElement, userEvent }) => {
  const rail = getSlot(canvasElement, "sidebar-rail");
  await expect(rail).toHaveAttribute("tabindex", "-1");
  await userEvent.click(rail);
  await expect(getSlot(canvasElement, "sidebar")).toHaveAttribute("data-state", "collapsed");
});

Playground.test(
  "Tooltips of items hovered before collapsing do not stay open",
  async ({ canvas, canvasElement, userEvent, step }) => {
    await step("Hover the items while expanded", async () => {
      for (const name of ["Playground", "Models", "Documentation"]) {
        await userEvent.hover(canvas.getByRole("button", { name }));
        await expect(getVisibleTooltips()).toHaveLength(0);
      }
      // Radix closes a tooltip once a later pointer move lands away from it, so move twice with real coordinates.
      const target = getSlot(canvasElement, "sidebar-inset");
      await userEvent.pointer([
        { coords: { clientX: 600, clientY: 300 }, target },
        { coords: { clientX: 610, clientY: 310 }, target }
      ]);
    });

    await step("Collapse", async () => {
      await userEvent.keyboard("{Control>}b{/Control}");
      await expect(getSlot(canvasElement, "sidebar")).toHaveAttribute("data-state", "collapsed");
      await waitFor(() => expect(getVisibleTooltips()).toHaveLength(0));
    });
  }
);

Playground.test("Tooltip shows only while collapsed to icons", async ({ canvas, userEvent, step }) => {
  await step("Collapse and hover", async () => {
    await userEvent.keyboard("{Control>}b{/Control}");
    await userEvent.hover(canvas.getByRole("button", { name: "Models" }));
    await expect(await screen.findByRole("tooltip")).toHaveTextContent("Models");
    await expect(getVisibleTooltips()).toHaveLength(1);
  });

  await step("Expand", async () => {
    await userEvent.keyboard("{Control>}b{/Control}");
    await waitFor(() => expect(getVisibleTooltips()).toHaveLength(0));
  });
});

Playground.test("Clicking an item expands its submenu", async ({ canvas, userEvent }) => {
  await expect(canvas.queryByRole("link", { name: "Genesis" })).not.toBeInTheDocument();
  await userEvent.click(canvas.getByRole("button", { name: "Models" }));
  await expect(canvas.getByRole("link", { name: "Genesis" })).toBeVisible();
});

Playground.test("Action appears when its item has focus", async ({ canvas }) => {
  const [action] = canvas.getAllByRole("button", { name: "More" });
  await expect(getComputedStyle(action).opacity).toBe("0");
  canvas.getByRole("link", { name: "Design Engineering" }).focus();
  await expect(getComputedStyle(action).opacity).toBe("1");
});

Playground.test("Content scrolls without a scrollbar", async ({ canvasElement }) => {
  const content = getSlot(canvasElement, "sidebar-content");
  await expect(getComputedStyle(content).overflowY).toBe("auto");
  await expect(getComputedStyle(content).scrollbarWidth).toBe("none");
});

export const VariantFloating = meta.story({
  args: { variant: "floating" },
  render: renderApp
});

VariantFloating.test("Marks the floating variant", async ({ canvasElement }) => {
  await expect(getSlot(canvasElement, "sidebar")).toHaveAttribute("data-variant", "floating");
});

export const VariantInset = meta.story({
  args: { variant: "inset" },
  render: renderApp
});

VariantInset.test("Marks the inset variant", async ({ canvasElement }) => {
  await expect(getSlot(canvasElement, "sidebar")).toHaveAttribute("data-variant", "inset");
});

export const CollapsibleOffcanvas = meta.story({
  args: { collapsible: "offcanvas" },
  render: renderApp
});

CollapsibleOffcanvas.test("Slides off screen when collapsed", async ({ canvasElement, userEvent }) => {
  await userEvent.click(getSlot(canvasElement, "sidebar-trigger"));
  await expect(getSlot(canvasElement, "sidebar")).toHaveAttribute("data-collapsible", "offcanvas");
  await waitFor(() =>
    expect(getSlot(canvasElement, "sidebar-container").getBoundingClientRect().right).toBeLessThanOrEqual(0)
  );
});

export const CollapsibleNone = meta.story({
  args: { className: "h-svh", collapsible: "none" },
  render: renderApp
});

CollapsibleNone.test("Has no collapsed state", async ({ canvasElement }) => {
  await expect(getSlot(canvasElement, "sidebar")).not.toHaveAttribute("data-state");
});

export const WithHeader = meta.story({
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
                    Select Workspace
                    <ChevronDownIcon className="ml-auto" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-(--radix-popper-anchor-width)">
                  <DropdownMenuItem>
                    <span>Acme Inc</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <span>Acme Corp.</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center justify-between px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  )
});

WithHeader.test("Opens the workspace menu", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Select Workspace" }));
  await waitFor(() => expect(screen.getByRole("menuitem", { name: "Acme Inc" })).toBeVisible());
});

export const WithFooter = meta.story({
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarHeader />
        <SidebarContent />
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
                    Username
                    <ChevronUpIcon className="ml-auto" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-(--radix-popper-anchor-width)" side="top">
                  <DropdownMenuItem>
                    <span>Account</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <span>Billing</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center justify-between px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  )
});

export const WithGroup = meta.story({
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Help</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <LifeBuoyIcon />
                    Support
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <SendIcon />
                    Feedback
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <MobileOpener collapsible={args.collapsible} />
    </SidebarProvider>
  )
});

export const WithGroupAction = meta.story({
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupAction onClick={() => toast("You clicked the group action!")} title="Add Project">
              <PlusIcon /> <span className="sr-only">Add Project</span>
            </SidebarGroupAction>
            <SidebarGroupContent>
              <SidebarMenu>
                {projects.slice(0, 3).map((project) => (
                  <SidebarMenuItem key={project.name}>
                    <SidebarMenuButton asChild>
                      <a href="#">
                        <project.icon />
                        <span>{project.name}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <MobileOpener collapsible={args.collapsible} />
    </SidebarProvider>
  )
});

WithGroupAction.test("Runs the group action", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Add Project" }));
  await expect(await screen.findByText("You clicked the group action!")).toBeInTheDocument();
});

export const WithCollapsibleGroup = meta.story({
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <Collapsible className="group/collapsible" defaultOpen>
            <SidebarGroup>
              <SidebarGroupLabel
                asChild
                className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm"
              >
                <CollapsibleTrigger>
                  Help
                  <ChevronDownIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <LifeBuoyIcon />
                        Support
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <SendIcon />
                        Feedback
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        </SidebarContent>
      </Sidebar>
      <MobileOpener collapsible={args.collapsible} />
    </SidebarProvider>
  )
});

WithCollapsibleGroup.test("Label collapses the group", async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("button", { name: "Support" })).toBeVisible();
  await userEvent.click(canvas.getByRole("button", { name: "Help" }));
  await waitFor(() => expect(canvas.queryByRole("button", { name: "Support" })).not.toBeInTheDocument());
});

export const WithMenu = meta.story({
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {projects.map((project) => (
                  <SidebarMenuItem key={project.name}>
                    <SidebarMenuButton asChild>
                      <a href="#">
                        <project.icon />
                        <span>{project.name}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <MobileOpener collapsible={args.collapsible} />
    </SidebarProvider>
  )
});

WithMenu.test("Renders the menu buttons as links", async ({ canvas }) => {
  await expect(canvas.getAllByRole("link")).toHaveLength(5);
  await expect(canvas.getByRole("link", { name: "Travel" })).toHaveAttribute("data-slot", "sidebar-menu-button");
});

export const WithMenuAction = meta.story({
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {projects.map((project) => (
                  <SidebarMenuItem key={project.name}>
                    <SidebarMenuButton asChild className="group-has-[[data-state=open]]/menu-item:bg-sidebar-accent">
                      <a href="#">
                        <project.icon />
                        <span>{project.name}</span>
                      </a>
                    </SidebarMenuButton>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <SidebarMenuAction>
                          <MoreHorizontalIcon />
                          <span className="sr-only">More</span>
                        </SidebarMenuAction>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" side="right">
                        <DropdownMenuItem>
                          <span>Edit Project</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <span>Delete Project</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <MobileOpener collapsible={args.collapsible} />
    </SidebarProvider>
  )
});

WithMenuAction.test("Opens the menu of an item", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getAllByRole("button", { name: "More" })[0]);
  await waitFor(() => expect(screen.getByRole("menuitem", { name: "Edit Project" })).toBeVisible());
});

export const WithMenuSub = meta.story({
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {docsSections.map((section) => (
                  <SidebarMenuItem key={section.title}>
                    <SidebarMenuButton asChild>
                      <a href="#">
                        <span>{section.title}</span>
                      </a>
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                      {section.items.map((item) => (
                        <SidebarMenuSubItem key={item}>
                          <SidebarMenuSubButton asChild isActive={item === "Data Fetching"}>
                            <a href="#">
                              <span>{item}</span>
                            </a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <MobileOpener collapsible={args.collapsible} />
    </SidebarProvider>
  )
});

WithMenuSub.test("Marks the current sub item", async ({ canvas }) => {
  await expect(canvas.getByRole("link", { name: "Data Fetching" })).toHaveAttribute("data-active", "true");
  await expect(canvas.getByRole("link", { name: "Routing" })).toHaveAttribute("data-active", "false");
});

export const WithCollapsibleMenu = meta.story({
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {docsSections.map((section, index) => (
                  <Collapsible className="group/collapsible" defaultOpen={index === 0} key={section.title}>
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton>
                          <span>{section.title}</span>
                          <ChevronRightIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {section.items.map((item) => (
                            <SidebarMenuSubItem key={item}>
                              <SidebarMenuSubButton asChild>
                                <a href="#">
                                  <span>{item}</span>
                                </a>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <MobileOpener collapsible={args.collapsible} />
    </SidebarProvider>
  )
});

export const WithMenuBadge = meta.story({
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {projects.map((project) => (
                  <SidebarMenuItem key={project.name}>
                    <SidebarMenuButton asChild className="group-has-[[data-state=open]]/menu-item:bg-sidebar-accent">
                      <a href="#">
                        <project.icon />
                        <span>{project.name}</span>
                      </a>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>{project.badge}</SidebarMenuBadge>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <MobileOpener collapsible={args.collapsible} />
    </SidebarProvider>
  )
});

WithMenuBadge.test("Only an active item's badge takes the accent colour", async ({ canvas, canvasElement }) => {
  getSlot(canvasElement, "sidebar").style.setProperty("--sidebar-accent-foreground", "rgb(255, 0, 0)");
  const badge = canvas.getByText("24");

  await expect(getComputedStyle(badge).color).not.toBe("rgb(255, 0, 0)");
  canvas.getByRole("link", { name: "Design Engineering" }).setAttribute("data-active", "true");
  await expect(getComputedStyle(badge).color).toBe("rgb(255, 0, 0)");
});

export const OutlineMenuButtons = meta.story({
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu className="gap-2">
              {(["sm", "default", "lg"] as const).map((size) => (
                <SidebarMenuItem key={size}>
                  <SidebarMenuButton size={size} variant="outline">
                    <FrameIcon />
                    <span>Outline {size}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <MobileOpener collapsible={args.collapsible} />
    </SidebarProvider>
  )
});

OutlineMenuButtons.test("Draws the outline as a box shadow", async ({ canvas }) => {
  const button = canvas.getByRole("button", { name: "Outline default" });
  await expect(button).toHaveAttribute("data-variant", "outline");
  await expect(getComputedStyle(button).boxShadow).toContain("0px 0px 0px 1px");
});

async function fetchProjects() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return projects;
}

function LoadedProjects({ request }: { request: Promise<typeof projects> }) {
  return (
    <SidebarMenu>
      {React.use(request).map((project) => (
        <SidebarMenuItem key={project.name}>
          <SidebarMenuButton asChild>
            <a href="#">
              <project.icon />
              <span>{project.name}</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

export const WithMenuSkeleton = meta.story({
  render: function MenuSkeletonSidebar(args) {
    const [request] = React.useState(fetchProjects);

    return (
      <SidebarProvider>
        <Sidebar {...args}>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Projects</SidebarGroupLabel>
              <SidebarGroupContent>
                <React.Suspense
                  fallback={
                    <SidebarMenu>
                      {projects.map((project) => (
                        <SidebarMenuItem key={project.name}>
                          <SidebarMenuSkeleton showIcon />
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  }
                >
                  <LoadedProjects request={request} />
                </React.Suspense>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <MobileOpener collapsible={args.collapsible} />
      </SidebarProvider>
    );
  }
});

WithMenuSkeleton.test("Shows placeholders until the items load", async ({ canvas, canvasElement }) => {
  await expect(canvasElement.querySelectorAll('[data-sidebar="menu-skeleton-icon"]')).toHaveLength(5);
  await expect(canvasElement.querySelectorAll('[data-sidebar="menu-skeleton-text"]')).toHaveLength(5);
  await expect(await canvas.findByRole("link", { name: "Travel" }, { timeout: 5000 })).toBeVisible();
  await expect(canvasElement.querySelector('[data-slot="sidebar-menu-skeleton"]')).not.toBeInTheDocument();
});

export const Controlled = meta.story({
  render: function ControlledSidebar(args) {
    const [open, setOpen] = React.useState(true);

    return (
      <SidebarProvider onOpenChange={setOpen} open={open}>
        <Sidebar {...args}>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Projects</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {projects.map((project) => (
                    <SidebarMenuItem key={project.name}>
                      <SidebarMenuButton asChild>
                        <a href="#">
                          <project.icon />
                          <span>{project.name}</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <header className="flex h-12 items-center justify-between px-4">
            {args.collapsible !== "none" && <SidebarTrigger className="md:hidden" />}
            <Button className="max-md:hidden" onClick={() => setOpen((open) => !open)} size="sm" variant="ghost">
              {open ? <PanelLeftCloseIcon /> : <PanelLeftOpenIcon />}
              <span>{open ? "Close" : "Open"} Sidebar</span>
            </Button>
          </header>
        </SidebarInset>
      </SidebarProvider>
    );
  }
});

Controlled.test("Follows the open prop and reports changes", async ({ canvas, canvasElement, userEvent, step }) => {
  const sidebar = getSlot(canvasElement, "sidebar");
  await expect(sidebar).toHaveAttribute("data-state", "expanded");

  await step("External state closes it", async () => {
    await userEvent.click(canvas.getByRole("button", { name: "Close Sidebar" }));
    await expect(sidebar).toHaveAttribute("data-state", "collapsed");
  });

  await step("The shortcut reports the next state", async () => {
    await userEvent.keyboard("{Control>}b{/Control}");
    await expect(canvas.getByRole("button", { name: "Close Sidebar" })).toBeVisible();
    await expect(sidebar).toHaveAttribute("data-state", "expanded");
  });
});

const arabicPlatform = [
  { icon: SquareTerminalIcon, isActive: true, items: ["السجل", "المميز", "الإعدادات"], title: "ملعب" },
  { icon: BotIcon, items: ["جينيسيس", "إكسبلورر", "كوانتوم"], title: "النماذج" },
  { icon: BookOpenIcon, items: ["مقدمة", "ابدأ", "الدروس", "سجل التغييرات"], title: "التوثيق" },
  { icon: Settings2Icon, items: ["عام", "الفريق", "الفوترة", "الحدود"], title: "الإعدادات" }
];

const arabicProjects = [
  { icon: FrameIcon, name: "هندسة التصميم" },
  { icon: PieChartIcon, name: "المبيعات والتسويق" },
  { icon: MapIcon, name: "السفر" }
];

export const RightToLeft = meta.story({
  args: { collapsible: "icon", dir: "rtl", side: "right" },
  render: (args) => (
    <Direction.Provider dir="rtl">
      <SidebarProvider dir="rtl">
        <Sidebar {...args}>
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild size="lg">
                  <a href="#">
                    <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded">
                      <GalleryVerticalEndIcon className="size-4" />
                    </div>
                    <div className="flex flex-col gap-0.5 leading-none">
                      <span className="font-medium">شركة أكمي</span>
                      <span>المؤسسة</span>
                    </div>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>المنصة</SidebarGroupLabel>
              <SidebarMenu>
                {arabicPlatform.map((item) => (
                  <Collapsible asChild className="group/collapsible" defaultOpen={item.isActive} key={item.title}>
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton tooltip={item.title}>
                          <item.icon />
                          <span>{item.title}</span>
                          <ChevronRightIcon className="ms-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 rtl:rotate-180 rtl:group-data-[state=open]/collapsible:rotate-90" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.items.map((subItem) => (
                            <SidebarMenuSubItem key={subItem}>
                              <SidebarMenuSubButton asChild>
                                <a href="#">
                                  <span>{subItem}</span>
                                </a>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                ))}
              </SidebarMenu>
            </SidebarGroup>
            <SidebarGroup className="group-data-[collapsible=icon]:hidden">
              <SidebarGroupLabel>المشاريع</SidebarGroupLabel>
              <SidebarMenu>
                {arabicProjects.map((project) => (
                  <SidebarMenuItem key={project.name}>
                    <SidebarMenuButton asChild>
                      <a href="#">
                        <project.icon />
                        <span>{project.name}</span>
                      </a>
                    </SidebarMenuButton>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <SidebarMenuAction showOnHover>
                          <MoreHorizontalIcon />
                          <span className="sr-only">المزيد</span>
                        </SidebarMenuAction>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="w-48" side="left">
                        <DropdownMenuItem>
                          <FolderIcon className="text-muted-foreground" />
                          <span>عرض المشروع</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <ForwardIcon className="text-muted-foreground" />
                          <span>مشاركة المشروع</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Trash2Icon className="text-muted-foreground" />
                          <span>حذف المشروع</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </SidebarMenuItem>
                ))}
                <SidebarMenuItem>
                  <SidebarMenuButton className="text-sidebar-foreground/70">
                    <MoreHorizontalIcon className="text-sidebar-foreground/70" />
                    <span>المزيد</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <NavUser
              labels={{
                account: "الحساب",
                billing: "الفوترة",
                logOut: "تسجيل الخروج",
                notifications: "الإشعارات",
                upgrade: "ترقية إلى Pro"
              }}
            />
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
            <div className="flex items-center gap-2 px-4">
              <SidebarTrigger className="-ms-1" />
            </div>
          </header>
        </SidebarInset>
      </SidebarProvider>
    </Direction.Provider>
  )
});

RightToLeft.test("Sits on the right and mirrors the trigger icon", async ({ canvasElement }) => {
  await expect(getSlot(canvasElement, "sidebar")).toHaveAttribute("data-side", "right");
  const icon = getSlot(canvasElement, "sidebar-trigger").querySelector("svg") as SVGElement;
  await expect(getComputedStyle(icon).rotate).toBe("180deg");
});

RightToLeft.test("Places the action opposite the icon", async ({ canvas }) => {
  const link = canvas.getByRole("link", { name: "السفر" });
  const icon = link.querySelector("svg") as SVGElement;
  const action = link.parentElement?.querySelector('[data-sidebar="menu-action"]') as HTMLElement;
  await expect(action.getBoundingClientRect().right).toBeLessThan(icon.getBoundingClientRect().left);
});

export const Mobile = meta.story({
  args: { collapsible: "icon" },
  globals: { viewport: { value: "mobile1" } },
  render: renderApp
});

Mobile.test("Trigger opens the sidebar as a sheet and Escape closes it", async ({ canvasElement, userEvent, step }) => {
  await step("Open", async () => {
    await userEvent.click(getSlot(canvasElement, "sidebar-trigger"));
    const sheet = await screen.findByRole("dialog", { name: "Sidebar" });
    await expect(sheet).toHaveAttribute("data-mobile", "true");
  });

  await step("Close with Escape", async () => {
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});
