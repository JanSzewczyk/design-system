import {
  AnchorIcon,
  AudioWaveformIcon,
  BookOpen,
  BotIcon,
  CameraIcon,
  ChartBarIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  CommandIcon,
  CreditCardIcon,
  DatabaseIcon,
  DotSquareIcon,
  FileIcon,
  FolderIcon,
  ForwardIcon,
  FrameIcon,
  GalleryVerticalEnd,
  HammerIcon,
  HelpCircleIcon,
  HomeIcon,
  LogOutIcon,
  MailboxIcon,
  MapIcon,
  MoreHorizontalIcon,
  OptionIcon,
  PieChartIcon,
  PlusCircleIcon,
  PlusIcon,
  SearchIcon,
  Settings2Icon,
  SettingsIcon,
  ShareIcon,
  SquareTerminalIcon,
  Trash2Icon,
  TrashIcon,
  UserCircleIcon,
  UsersIcon
} from "lucide-react";
import * as React from "react";
import { expect, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  Avatar,
  AvatarFallback,
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuShortcut
} from "~/components";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "~/components/dropdown-menu";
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
  type SidebarProviderProps,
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
      story: { iframeHeight: 600, inline: false },
      subtitle: "A composable sidebar navigation component with mobile support and collapsible states."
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
  tags: ["!autodocs"],
  title: "Components/Sidebar"
});

const projects = [
  { badge: "24", icon: HomeIcon, title: "Dashboard" },
  { badge: "3", icon: FileIcon, title: "Projects" },
  { badge: "12", icon: UsersIcon, title: "Team" }
];

function AppShell({ children, ...props }: SidebarProviderProps) {
  return (
    <SidebarProvider {...props}>
      {children}
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <span className="text-sm font-medium">Main Content</span>
        </header>
        <div className="p-6">
          <p className="text-muted-foreground text-sm">Select an item from the sidebar to get started.</p>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

function NavSidebar(args: SidebarProps) {
  return (
    <Sidebar {...args}>
      <SidebarHeader>
        <span className="truncate px-2 font-semibold group-data-[collapsible=icon]:hidden">Acme Inc.</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {projects.map((item, index) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton isActive={index === 0} tooltip={item.title}>
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}

function renderNav(args: SidebarProps) {
  return (
    <AppShell>
      <NavSidebar {...args} />
    </AppShell>
  );
}

function getSlot(canvasElement: HTMLElement, slot: string) {
  return canvasElement.querySelector<HTMLElement>(`[data-slot="${slot}"]`) as HTMLElement;
}

export const Playground = meta.story({
  args: { collapsible: "offcanvas", side: "left", variant: "sidebar" },
  render: renderNav
});

Playground.test("Exposes state through data attributes", async ({ canvas, canvasElement }) => {
  const sidebar = getSlot(canvasElement, "sidebar");
  await expect(sidebar).toHaveAttribute("data-state", "expanded");
  await expect(sidebar).toHaveAttribute("data-collapsible", "");
  await expect(sidebar).toHaveAttribute("data-side", "left");
  await expect(sidebar).toHaveAttribute("data-variant", "sidebar");

  const button = canvas.getByRole("button", { name: "Dashboard" });
  await expect(button).toHaveAttribute("data-active", "true");
  await expect(button).toHaveAttribute("data-variant", "default");
  await expect(button).toHaveAttribute("data-size", "default");
});

Playground.test("Trigger collapses and expands the sidebar", async ({ canvasElement, userEvent, step }) => {
  const sidebar = getSlot(canvasElement, "sidebar");
  const trigger = getSlot(canvasElement, "sidebar-trigger");

  await step("Collapse", async () => {
    await userEvent.click(trigger);
    await expect(sidebar).toHaveAttribute("data-state", "collapsed");
    await expect(sidebar).toHaveAttribute("data-collapsible", "offcanvas");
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

export const VariantSidebar = meta.story({
  args: { variant: "sidebar" },
  render: renderNav
});

export const VariantFloating = meta.story({
  args: { variant: "floating" },
  render: renderNav
});

VariantFloating.test("Marks the floating variant", async ({ canvasElement }) => {
  await expect(getSlot(canvasElement, "sidebar")).toHaveAttribute("data-variant", "floating");
});

export const VariantInset = meta.story({
  args: { variant: "inset" },
  render: renderNav
});

VariantInset.test("Marks the inset variant", async ({ canvasElement }) => {
  await expect(getSlot(canvasElement, "sidebar")).toHaveAttribute("data-variant", "inset");
});

export const CollapsibleOffcanvas = meta.story({
  args: { collapsible: "offcanvas" },
  render: renderNav
});

export const CollapsibleIcon = meta.story({
  args: { collapsible: "icon" },
  render: renderNav
});

CollapsibleIcon.test("Tooltip stays closed while expanded", async ({ canvas, userEvent }) => {
  const button = canvas.getByRole("button", { name: "Projects" });
  await userEvent.hover(button);
  button.focus();
  await expect(button).not.toHaveAttribute("aria-describedby");
  await expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
});

CollapsibleIcon.test("Tooltip shows once collapsed to icons", async ({ canvas, canvasElement, userEvent, step }) => {
  await step("Collapse to icons", async () => {
    await userEvent.click(getSlot(canvasElement, "sidebar-trigger"));
    await expect(getSlot(canvasElement, "sidebar")).toHaveAttribute("data-collapsible", "icon");
  });

  await step("Hover a menu button", async () => {
    await userEvent.hover(canvas.getByRole("button", { name: "Projects" }));
    await expect(await screen.findByRole("tooltip")).toHaveTextContent("Projects");
  });
});

export const CollapsibleNone = meta.story({
  args: { collapsible: "none" },
  render: renderNav
});

CollapsibleNone.test("Has no collapsed state", async ({ canvasElement }) => {
  await expect(getSlot(canvasElement, "sidebar")).not.toHaveAttribute("data-state");
});

const data = {
  documents: [
    {
      icon: DatabaseIcon,
      name: "Data Library",
      url: "#"
    },
    {
      icon: FileIcon,
      name: "Reports",
      url: "#"
    },
    {
      icon: FileIcon,
      name: "Word Assistant",
      url: "#"
    }
  ],
  navClouds: [
    {
      icon: CameraIcon,
      isActive: true,
      items: [
        {
          title: "Active Proposals",
          url: "#"
        },
        {
          title: "Archived",
          url: "#"
        }
      ],
      title: "Capture",
      url: "#"
    },
    {
      icon: FileIcon,
      items: [
        {
          title: "Active Proposals",
          url: "#"
        },
        {
          title: "Archived",
          url: "#"
        }
      ],
      title: "Proposal",
      url: "#"
    },
    {
      icon: FileIcon,
      items: [
        {
          title: "Active Proposals",
          url: "#"
        },
        {
          title: "Archived",
          url: "#"
        }
      ],
      title: "Prompts",
      url: "#"
    }
  ],
  navMain: [
    {
      icon: HomeIcon,
      title: "Dashboard",
      url: "#"
    },
    {
      icon: AnchorIcon,
      title: "Lifecycle",
      url: "#"
    },
    {
      icon: ChartBarIcon,
      title: "Analytics",
      url: "#"
    },
    {
      icon: FileIcon,
      title: "Projects",
      url: "#"
    },
    {
      icon: UsersIcon,
      title: "Team",
      url: "#"
    }
  ],
  navSecondary: [
    {
      icon: SettingsIcon,
      title: "Settings",
      url: "#"
    },
    {
      icon: HelpCircleIcon,
      title: "Get Help",
      url: "#"
    },
    {
      icon: SearchIcon,
      title: "Search",
      url: "#"
    }
  ],
  user: {
    email: "m@example.com",
    name: "shadcn"
  }
};

function GroupsSidebar(args: SidebarProps) {
  const { isMobile } = useSidebar();

  return (
    <Sidebar {...args}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a href="#">
                <HammerIcon className="size-5!" />
                <span className="text-base font-semibold">Acme Inc.</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="flex flex-col gap-2">
            <SidebarMenu>
              <SidebarMenuItem className="flex items-center gap-2">
                <SidebarMenuButton
                  className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground min-w-8 duration-200 ease-linear"
                  tooltip="Quick Create"
                >
                  <PlusCircleIcon />
                  <span>Quick Create</span>
                </SidebarMenuButton>
                <Button className="size-8 group-data-[collapsible=icon]:opacity-0" size="icon" variant="outline">
                  <MailboxIcon />
                  <span className="sr-only">Inbox</span>
                </Button>
              </SidebarMenuItem>
            </SidebarMenu>
            <SidebarMenu>
              {data.navMain.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton tooltip={item.title}>
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel>Documents</SidebarGroupLabel>
          <SidebarMenu>
            {data.documents.map((item) => (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton asChild>
                  <a href={item.url}>
                    <item.icon />
                    <span>{item.name}</span>
                  </a>
                </SidebarMenuButton>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <SidebarMenuAction className="data-[state=open]:bg-accent" showOnHover>
                      <OptionIcon />
                      <span className="sr-only">More</span>
                    </SidebarMenuAction>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align={isMobile ? "end" : "start"}
                    className="w-24 rounded"
                    side={isMobile ? "bottom" : "right"}
                  >
                    <DropdownMenuItem>
                      <FolderIcon />
                      <span>Open</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <ShareIcon />
                      <span>Share</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="error">
                      <TrashIcon />
                      <span>Delete</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </SidebarMenuItem>
            ))}
            <SidebarMenuItem>
              <SidebarMenuButton className="text-sidebar-foreground/70">
                <DotSquareIcon className="text-sidebar-foreground/70" />
                <span>More</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              {data.navSecondary.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                  size="lg"
                >
                  <Avatar className="size-8">
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{data.user.name}</span>
                    <span className="text-muted-foreground truncate text-xs">{data.user.email}</span>
                  </div>
                  <OptionIcon className="ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded"
                side={isMobile ? "bottom" : "right"}
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <Avatar className="size-8">
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="text-foreground truncate font-medium">{data.user.name}</span>
                      <span className="text-muted-foreground truncate text-xs">{data.user.email}</span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <UserCircleIcon />
                    Account
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <CreditCardIcon />
                    Billing
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <MailboxIcon />
                    Notifications
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOutIcon />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

// -- WithSubmenus ----------------------------------------------------------

const submenusData = {
  navMain: [
    {
      items: [
        {
          title: "Installation",
          url: "#"
        },
        {
          title: "Project Structure",
          url: "#"
        }
      ],
      title: "Getting Started",
      url: "#"
    },
    {
      items: [
        {
          title: "Routing",
          url: "#"
        },
        {
          isActive: true,
          title: "Data Fetching",
          url: "#"
        },
        {
          title: "Rendering",
          url: "#"
        },
        {
          title: "Caching",
          url: "#"
        },
        {
          title: "Styling",
          url: "#"
        },
        {
          title: "Optimizing",
          url: "#"
        },
        {
          title: "Configuring",
          url: "#"
        },
        {
          title: "Testing",
          url: "#"
        },
        {
          title: "Authentication",
          url: "#"
        },
        {
          title: "Deploying",
          url: "#"
        },
        {
          title: "Upgrading",
          url: "#"
        },
        {
          title: "Examples",
          url: "#"
        }
      ],
      title: "Build Your Application",
      url: "#"
    },
    {
      items: [
        {
          title: "Components",
          url: "#"
        },
        {
          title: "File Conventions",
          url: "#"
        },
        {
          title: "Functions",
          url: "#"
        },
        {
          title: "next.config.js Options",
          url: "#"
        },
        {
          title: "CLI",
          url: "#"
        },
        {
          title: "Edge Runtime",
          url: "#"
        }
      ],
      title: "API Reference",
      url: "#"
    },
    {
      items: [
        {
          title: "Accessibility",
          url: "#"
        },
        {
          title: "Fast Refresh",
          url: "#"
        },
        {
          title: "Next.js Compiler",
          url: "#"
        },
        {
          title: "Supported Browsers",
          url: "#"
        },
        {
          title: "Turbopack",
          url: "#"
        }
      ],
      title: "Architecture",
      url: "#"
    },
    {
      items: [
        {
          title: "Contribution Guide",
          url: "#"
        }
      ],
      title: "Community",
      url: "#"
    }
  ]
};

export const WithGroups = meta.story({
  render: (args) => (
    <AppShell>
      <GroupsSidebar {...args} />
    </AppShell>
  )
});

function SubmenusSidebar(args: SidebarProps) {
  return (
    <Sidebar {...args}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild size="lg">
              <a href="#">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded">
                  <GalleryVerticalEnd className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-medium">Documentation</span>
                  <span className="">v1.0.0</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {submenusData.navMain.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild>
                  <a className="font-medium" href={item.url}>
                    {item.title}
                  </a>
                </SidebarMenuButton>
                {item.items?.length ? (
                  <SidebarMenuSub>
                    {item.items.map((item) => (
                      <SidebarMenuSubItem key={item.title}>
                        <SidebarMenuSubButton asChild isActive={item.isActive}>
                          <a href={item.url}>{item.title}</a>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                ) : null}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}

export const WithSubmenus = meta.story({
  render: (args) => (
    <AppShell>
      <SubmenusSidebar {...args} />
    </AppShell>
  )
});

WithSubmenus.test("Marks the current sub item", async ({ canvas }) => {
  await expect(canvas.getByRole("link", { name: "Data Fetching" })).toHaveAttribute("data-active", "true");
  await expect(canvas.getByRole("link", { name: "Routing" })).toHaveAttribute("data-active", "false");
});

const collapsibleData = {
  navMain: [
    {
      icon: SquareTerminalIcon,
      isActive: true,
      items: [
        {
          title: "History",
          url: "#"
        },
        {
          title: "Starred",
          url: "#"
        },
        {
          title: "Settings",
          url: "#"
        }
      ],
      title: "Playground",
      url: "#"
    },
    {
      icon: BotIcon,
      items: [
        {
          title: "Genesis",
          url: "#"
        },
        {
          title: "Explorer",
          url: "#"
        },
        {
          title: "Quantum",
          url: "#"
        }
      ],
      title: "Models",
      url: "#"
    },
    {
      icon: BookOpen,
      items: [
        {
          title: "Introduction",
          url: "#"
        },
        {
          title: "Get Started",
          url: "#"
        },
        {
          title: "Tutorials",
          url: "#"
        },
        {
          title: "Changelog",
          url: "#"
        }
      ],
      title: "Documentation",
      url: "#"
    },
    {
      icon: Settings2Icon,
      items: [
        {
          title: "General",
          url: "#"
        },
        {
          title: "Team",
          url: "#"
        },
        {
          title: "Billing",
          url: "#"
        },
        {
          title: "Limits",
          url: "#"
        }
      ],
      title: "Settings",
      url: "#"
    }
  ],
  projects: [
    {
      icon: FrameIcon,
      name: "Design Engineering",
      url: "#"
    },
    {
      icon: PieChartIcon,
      name: "Sales & Marketing",
      url: "#"
    },
    {
      icon: MapIcon,
      name: "Travel",
      url: "#"
    }
  ],
  teams: [
    {
      logo: GalleryVerticalEnd,
      name: "Acme Inc",
      plan: "Enterprise"
    },
    {
      logo: AudioWaveformIcon,
      name: "Acme Corp.",
      plan: "Startup"
    },
    {
      logo: CommandIcon,
      name: "Evil Corp.",
      plan: "Free"
    }
  ],
  user: {
    email: "m@example.com",
    name: "shadcn"
  }
};

function CollapsibleSubmenusSidebar(args: SidebarProps) {
  const { isMobile } = useSidebar();
  const [activeTeam, setActiveTeam] = React.useState(collapsibleData.teams[0]);

  return (
    <Sidebar {...args}>
      <SidebarHeader>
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
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded"
                side={isMobile ? "bottom" : "right"}
                sideOffset={4}
              >
                <DropdownMenuLabel>Teams</DropdownMenuLabel>
                {collapsibleData.teams.map((team, index) => (
                  <DropdownMenuItem className="gap-2 p-2" key={team.name} onClick={() => setActiveTeam(team)}>
                    <div className="flex size-6 items-center justify-center rounded border">
                      <team.logo className="size-3.5 shrink-0" />
                    </div>
                    {team.name}
                    <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="gap-2 p-2">
                  <div className="flex size-6 items-center justify-center rounded border bg-transparent">
                    <PlusIcon className="size-4" />
                  </div>
                  <div className="text-muted-foreground font-medium">Add team</div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarMenu>
            {collapsibleData.navMain.map((item) => (
              <Collapsible asChild className="group/collapsible" defaultOpen={item.isActive} key={item.title}>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton isActive={item.isActive} tooltip={item.title}>
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                      <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items?.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton asChild>
                            <a href={subItem.url}>
                              <span>{subItem.title}</span>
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
        <SidebarSeparator className="mx-0" />
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarMenu>
            {collapsibleData.projects.map((item) => (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton asChild>
                  <a href={item.url}>
                    <item.icon />
                    <span>{item.name}</span>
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
                    className="w-48 rounded"
                    side={isMobile ? "bottom" : "right"}
                  >
                    <DropdownMenuItem>
                      <FolderIcon className="text-muted-foreground" />
                      <span>View Project</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <ForwardIcon className="text-muted-foreground" />
                      <span>Share Project</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Trash2Icon className="text-muted-foreground" />
                      <span>Delete Project</span>
                    </DropdownMenuItem>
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
      </SidebarContent>
    </Sidebar>
  );
}

export const WithCollapsibleSubmenus = meta.story({
  render: (args) => (
    <AppShell>
      <CollapsibleSubmenusSidebar {...args} />
    </AppShell>
  )
});

WithCollapsibleSubmenus.test("Clicking an item expands its submenu", async ({ canvas, userEvent }) => {
  await expect(canvas.queryByRole("link", { name: "Genesis" })).not.toBeInTheDocument();
  await userEvent.click(canvas.getByRole("button", { name: "Models" }));
  await expect(canvas.getByRole("link", { name: "Genesis" })).toBeVisible();
});

export const OutlineMenuButtons = meta.story({
  render: (args) => (
    <AppShell>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu className="gap-2">
              {(["sm", "default", "lg"] as const).map((size) => (
                <SidebarMenuItem key={size}>
                  <SidebarMenuButton size={size} variant="outline">
                    <FileIcon />
                    <span>Outline {size}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </AppShell>
  )
});

OutlineMenuButtons.test("Draws the outline as a box shadow", async ({ canvas }) => {
  const button = canvas.getByRole("button", { name: "Outline default" });
  await expect(button).toHaveAttribute("data-variant", "outline");
  await expect(getComputedStyle(button).boxShadow).toContain("0px 0px 0px 1px");
});

export const WithBadgesAndActions = meta.story({
  render: (args) => (
    <AppShell>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupAction aria-label="Add project">
              <PlusIcon />
            </SidebarGroupAction>
            <SidebarMenu>
              {projects.map((item, index) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton isActive={index === 0}>
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                  <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                </SidebarMenuItem>
              ))}
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SettingsIcon />
                  <span>Settings</span>
                </SidebarMenuButton>
                <SidebarMenuAction aria-label="Settings options" showOnHover>
                  <MoreHorizontalIcon />
                </SidebarMenuAction>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </AppShell>
  )
});

WithBadgesAndActions.test("Only the active item's badge takes the accent colour", async ({ canvas, canvasElement }) => {
  getSlot(canvasElement, "sidebar").style.setProperty("--sidebar-accent-foreground", "rgb(255, 0, 0)");

  await expect(getComputedStyle(canvas.getByText("24")).color).toBe("rgb(255, 0, 0)");
  await expect(getComputedStyle(canvas.getByText("3")).color).not.toBe("rgb(255, 0, 0)");
});

WithBadgesAndActions.test("Action appears when its item has focus", async ({ canvas }) => {
  const action = canvas.getByRole("button", { name: "Settings options" });
  await expect(getComputedStyle(action).opacity).toBe("0");
  canvas.getByRole("button", { name: "Settings" }).focus();
  await expect(getComputedStyle(action).opacity).toBe("1");
});

export const WithSkeleton = meta.story({
  render: (args) => (
    <AppShell>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              {["inbox", "drafts", "sent", "archive", "trash"].map((id) => (
                <SidebarMenuItem key={id}>
                  <SidebarMenuSkeleton showIcon />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </AppShell>
  )
});

WithSkeleton.test("Renders icon and text placeholders", async ({ canvasElement }) => {
  await expect(canvasElement.querySelectorAll('[data-sidebar="menu-skeleton-icon"]')).toHaveLength(5);
  await expect(canvasElement.querySelectorAll('[data-sidebar="menu-skeleton-text"]')).toHaveLength(5);
});

function ControlledShell(args: SidebarProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <SidebarProvider onOpenChange={setOpen} open={open}>
      <NavSidebar {...args} />
      <SidebarInset className="items-start gap-4 p-6">
        <Button onClick={() => setOpen((value) => !value)} variant="outline">
          Toggle from outside
        </Button>
        <SidebarTrigger />
        <p className="text-sm">Sidebar is {open ? "open" : "closed"}</p>
      </SidebarInset>
    </SidebarProvider>
  );
}

export const Controlled = meta.story({
  args: { collapsible: "icon" },
  render: (args) => <ControlledShell {...args} />
});

Controlled.test("Follows the open prop and reports changes", async ({ canvas, canvasElement, userEvent, step }) => {
  const sidebar = getSlot(canvasElement, "sidebar");
  await expect(sidebar).toHaveAttribute("data-state", "collapsed");

  await step("External state opens it", async () => {
    await userEvent.click(canvas.getByRole("button", { name: "Toggle from outside" }));
    await expect(sidebar).toHaveAttribute("data-state", "expanded");
  });

  await step("Trigger reports the next state", async () => {
    await userEvent.click(getSlot(canvasElement, "sidebar-trigger"));
    await expect(canvas.getByText("Sidebar is closed")).toBeVisible();
    await expect(sidebar).toHaveAttribute("data-state", "collapsed");
  });
});

export const RightToLeft = meta.story({
  args: { dir: "rtl", side: "right" },
  render: (args) => (
    <AppShell dir="rtl">
      <NavSidebar {...args} />
    </AppShell>
  )
});

RightToLeft.test("Sits on the right and mirrors the trigger icon", async ({ canvasElement }) => {
  await expect(getSlot(canvasElement, "sidebar")).toHaveAttribute("data-side", "right");
  const icon = getSlot(canvasElement, "sidebar-trigger").querySelector("svg") as SVGElement;
  await expect(getComputedStyle(icon).rotate).toBe("180deg");
});

export const WithInput = meta.story({
  render: (args) => (
    <AppShell>
      <Sidebar {...args}>
        <SidebarHeader>
          <SidebarInput aria-label="Search" placeholder="Search..." />
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Recent</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SearchIcon />
                  <span>Quarterly report</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </AppShell>
  )
});

WithInput.test("Accepts a search query", async ({ canvas, userEvent }) => {
  const input = canvas.getByRole("textbox", { name: "Search" });
  await userEvent.type(input, "report");
  await expect(input).toHaveValue("report");
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1" } },
  render: renderNav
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
