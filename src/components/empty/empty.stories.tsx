import {
  ArrowUpRightIcon,
  BellIcon,
  CloudIcon,
  FolderCodeIcon,
  PlusIcon,
  RefreshCcwIcon,
  SearchIcon
} from "lucide-react";

import { expect } from "storybook/test";

import preview from "~/.storybook/preview";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Kbd
} from "~/components";

import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./index";

const meta = preview.meta({
  component: Empty,
  subcomponents: { EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle },
  tags: ["new", "!autodocs"],
  title: "Components/Empty"
});

function ProjectsEmptyContent() {
  return (
    <>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderCodeIcon />
        </EmptyMedia>
        <EmptyTitle>No Projects Yet</EmptyTitle>
        <EmptyDescription>
          You haven&apos;t created any projects yet. Get started by creating your first project.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row justify-center gap-2">
        <Button>Create Project</Button>
        <Button variant="outline">Import Project</Button>
      </EmptyContent>
      <Button asChild className="text-muted-foreground" size="sm" variant="link">
        <a href="#">
          Learn More <ArrowUpRightIcon />
        </a>
      </Button>
    </>
  );
}

export const Playground = meta.story({
  args: { className: "" },
  render(args) {
    return (
      <Empty {...args}>
        <ProjectsEmptyContent />
      </Empty>
    );
  }
});

export const ProjectsEmpty = meta.story({
  render: () => (
    <Empty>
      <ProjectsEmptyContent />
    </Empty>
  )
});

ProjectsEmpty.test("Every part exposes its data-slot", async ({ canvasElement }) => {
  for (const slot of ["empty", "empty-header", "empty-icon", "empty-title", "empty-description", "empty-content"]) {
    await expect(canvasElement.querySelector(`[data-slot="${slot}"]`)).toBeInTheDocument();
  }
});

ProjectsEmpty.test("Icon media is marked with its variant", async ({ canvasElement }) => {
  const media = canvasElement.querySelector('[data-slot="empty-icon"]');
  await expect(media).toHaveAttribute("data-variant", "icon");
  await expect(media).toHaveStyle({ height: "32px", width: "32px" });
});

ProjectsEmpty.test("Shows the actions and the link", async ({ canvas }) => {
  await expect(canvas.getByRole("button", { name: "Create Project" })).toBeVisible();
  await expect(canvas.getByRole("button", { name: "Import Project" })).toBeVisible();
  await expect(canvas.getByRole("link", { name: "Learn More" })).toHaveAttribute("href", "#");
});

ProjectsEmpty.test("Has no border until one is added", async ({ canvasElement }) => {
  const empty = canvasElement.querySelector('[data-slot="empty"]');
  await expect(empty).toHaveStyle({ borderTopWidth: "0px" });
});

export const Outline = meta.story({
  render: () => (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CloudIcon />
        </EmptyMedia>
        <EmptyTitle>Cloud Storage Empty</EmptyTitle>
        <EmptyDescription>Upload files to your cloud storage to access them anywhere.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm" variant="outline">
          Upload Files
        </Button>
      </EmptyContent>
    </Empty>
  )
});

Outline.test("The border class draws a dashed outline", async ({ canvasElement }) => {
  const empty = canvasElement.querySelector('[data-slot="empty"]');
  await expect(empty).toHaveStyle({ borderTopStyle: "dashed", borderTopWidth: "1px" });
});

export const Background = meta.story({
  render: () => (
    <Empty className="bg-muted/30 h-full">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BellIcon />
        </EmptyMedia>
        <EmptyTitle>No Notifications</EmptyTitle>
        <EmptyDescription className="max-w-xs text-pretty">
          You&apos;re all caught up. New notifications will appear here.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline">
          <RefreshCcwIcon data-icon="inline-start" />
          Refresh
        </Button>
      </EmptyContent>
    </Empty>
  )
});

export const WithAvatar = meta.story({
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="default">
          <Avatar className="size-12">
            <AvatarImage className="grayscale" src="https://github.com/shadcn.png" />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>User Offline</EmptyTitle>
        <EmptyDescription>
          This user is currently offline. You can leave a message to notify them or try again later.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Leave Message</Button>
      </EmptyContent>
    </Empty>
  )
});

WithAvatar.test("Media uses the default variant", async ({ canvasElement }) => {
  const media = canvasElement.querySelector('[data-slot="empty-icon"]');
  await expect(media).toHaveAttribute("data-variant", "default");
});

export const WithAvatarGroup = meta.story({
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:size-12 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
            <Avatar>
              <AvatarImage alt="@shadcn" src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage alt="@maxleiter" src="https://github.com/maxleiter.png" />
              <AvatarFallback>LR</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage alt="@evilrabbit" src="https://github.com/evilrabbit.png" />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </div>
        </EmptyMedia>
        <EmptyTitle>No Team Members</EmptyTitle>
        <EmptyDescription>Invite your team to collaborate on this project.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">
          <PlusIcon />
          Invite Members
        </Button>
      </EmptyContent>
    </Empty>
  )
});

export const WithInputGroup = meta.story({
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>404 - Not Found</EmptyTitle>
        <EmptyDescription>
          The page you&apos;re looking for doesn&apos;t exist. Try searching for what you need below.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <InputGroup className="sm:w-3/4">
          <InputGroupInput placeholder="Try searching for pages..." />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Kbd>/</Kbd>
          </InputGroupAddon>
        </InputGroup>
        <EmptyDescription>
          Need help? <a href="#">Contact support</a>
        </EmptyDescription>
      </EmptyContent>
    </Empty>
  )
});

WithInputGroup.test("Accepts a search query", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText("Try searching for pages...");
  await userEvent.type(input, "pricing");
  await expect(input).toHaveValue("pricing");
});

WithInputGroup.test("Renders the link inside the description", async ({ canvas }) => {
  await expect(canvas.getByRole("link", { name: "Contact support" })).toBeVisible();
});

export const RightToLeft = meta.story({
  render: () => (
    <Empty dir="rtl">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderCodeIcon />
        </EmptyMedia>
        <EmptyTitle>لا توجد مشاريع بعد</EmptyTitle>
        <EmptyDescription>لم تقم بإنشاء أي مشاريع بعد. ابدأ بإنشاء مشروعك الأول.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row justify-center gap-2">
        <Button>إنشاء مشروع</Button>
        <Button variant="outline">استيراد مشروع</Button>
      </EmptyContent>
      <Button asChild className="text-muted-foreground" size="sm" variant="link">
        <a href="#">
          تعرف على المزيد <ArrowUpRightIcon className="rtl:rotate-270" data-icon="inline-end" />
        </a>
      </Button>
    </Empty>
  )
});
