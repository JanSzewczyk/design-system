import { expect } from "storybook/test";

import preview from "~/.storybook/preview";
import { Avatar, AvatarFallback } from "~/components/avatar";
import { Status, StatusIndicator, StatusLabel } from "./index";

const meta = preview.meta({
  argTypes: {
    asChild: { control: false },
    variant: { control: "select", options: ["default", "success", "error", "warning", "primary"] }
  },
  component: Status,
  subcomponents: { StatusIndicator, StatusLabel },
  tags: ["new", "!autodocs"],
  title: "Components/Status"
});

export const Playground = meta.story({
  args: { asChild: false, variant: "success" },
  render: (args) => (
    <Status {...args}>
      <StatusIndicator />
      <StatusLabel>Online</StatusLabel>
    </Status>
  )
});

Playground.test("Every part has its data-slot", async ({ canvas }) => {
  const label = canvas.getByText("Online");
  await expect(label).toHaveAttribute("data-slot", "status-label");
  await expect(label.previousElementSibling).toHaveAttribute("data-slot", "status-indicator");
  await expect(label.parentElement).toHaveAttribute("data-slot", "status");
});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium">Success Variants</h3>
        <div className="flex flex-wrap items-center gap-2.5">
          <Status variant="success">
            <StatusIndicator />
            <StatusLabel>Online</StatusLabel>
          </Status>
          <Status variant="success">
            <StatusIndicator />
            <StatusLabel>Active</StatusLabel>
          </Status>
          <Status className="hidden sm:inline-flex" variant="success">
            <StatusIndicator />
            <StatusLabel>Connected</StatusLabel>
          </Status>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium">Error Variants</h3>
        <div className="flex flex-wrap items-center gap-2.5">
          <Status variant="error">
            <StatusIndicator />
            <StatusLabel>Offline</StatusLabel>
          </Status>
          <Status variant="error">
            <StatusIndicator />
            <StatusLabel>Disconnected</StatusLabel>
          </Status>
          <Status className="hidden sm:inline-flex" variant="error">
            <StatusIndicator />
            <StatusLabel>Failed</StatusLabel>
          </Status>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium">Warning Variants</h3>
        <div className="flex flex-wrap items-center gap-2.5">
          <Status variant="warning">
            <StatusIndicator />
            <StatusLabel>Away</StatusLabel>
          </Status>
          <Status variant="warning">
            <StatusIndicator />
            <StatusLabel>Busy</StatusLabel>
          </Status>
          <Status className="hidden sm:inline-flex" variant="warning">
            <StatusIndicator />
            <StatusLabel>Pending</StatusLabel>
          </Status>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium">Primary Variants</h3>
        <div className="flex flex-wrap items-center gap-2.5">
          <Status variant="primary">
            <StatusIndicator />
            <StatusLabel>Idle</StatusLabel>
          </Status>
          <Status variant="primary">
            <StatusIndicator />
            <StatusLabel>In Progress</StatusLabel>
          </Status>
          <Status className="hidden sm:inline-flex" variant="primary">
            <StatusIndicator />
            <StatusLabel>Syncing</StatusLabel>
          </Status>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium">Default Variants</h3>
        <div className="flex flex-wrap items-center gap-2.5">
          <Status variant="default">
            <StatusIndicator />
            <StatusLabel>Unknown</StatusLabel>
          </Status>
          <Status variant="default">
            <StatusIndicator />
            <StatusLabel>Not Set</StatusLabel>
          </Status>
          <Status className="hidden sm:inline-flex" variant="default">
            <StatusIndicator />
            <StatusLabel>N/A</StatusLabel>
          </Status>
        </div>
      </div>
    </div>
  )
});

export const DefaultVariant = meta.story({
  args: { variant: "default" },
  render: (args) => (
    <Status {...args}>
      <StatusIndicator />
      <StatusLabel>Unknown</StatusLabel>
    </Status>
  )
});

DefaultVariant.test("Exposes the variant as a data attribute", async ({ canvas }) => {
  await expect(canvas.getByText("Unknown").parentElement).toHaveAttribute("data-variant", "default");
});

export const SuccessVariant = meta.story({
  args: { variant: "success" },
  render: (args) => (
    <Status {...args}>
      <StatusIndicator />
      <StatusLabel>Online</StatusLabel>
    </Status>
  )
});

SuccessVariant.test("Exposes the variant as a data attribute", async ({ canvas }) => {
  await expect(canvas.getByText("Online").parentElement).toHaveAttribute("data-variant", "success");
});

export const ErrorVariant = meta.story({
  args: { variant: "error" },
  render: (args) => (
    <Status {...args}>
      <StatusIndicator />
      <StatusLabel>Offline</StatusLabel>
    </Status>
  )
});

ErrorVariant.test("Exposes the variant as a data attribute", async ({ canvas }) => {
  await expect(canvas.getByText("Offline").parentElement).toHaveAttribute("data-variant", "error");
});

export const WarningVariant = meta.story({
  args: { variant: "warning" },
  render: (args) => (
    <Status {...args}>
      <StatusIndicator />
      <StatusLabel>Away</StatusLabel>
    </Status>
  )
});

WarningVariant.test("Exposes the variant as a data attribute", async ({ canvas }) => {
  await expect(canvas.getByText("Away").parentElement).toHaveAttribute("data-variant", "warning");
});

export const PrimaryVariant = meta.story({
  args: { variant: "primary" },
  render: (args) => (
    <Status {...args}>
      <StatusIndicator />
      <StatusLabel>New</StatusLabel>
    </Status>
  )
});

PrimaryVariant.test("Exposes the variant as a data attribute", async ({ canvas }) => {
  await expect(canvas.getByText("New").parentElement).toHaveAttribute("data-variant", "primary");
});

export const TextOnly = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-2.5">
      <Status variant="success">
        <StatusLabel>Active</StatusLabel>
      </Status>
      <Status variant="error">
        <StatusLabel>Inactive</StatusLabel>
      </Status>
      <Status variant="warning">
        <StatusLabel>Pending</StatusLabel>
      </Status>
      <Status variant="primary">
        <StatusLabel>Processing</StatusLabel>
      </Status>
      <Status variant="default">
        <StatusLabel>Draft</StatusLabel>
      </Status>
    </div>
  )
});

const services = [
  { label: "Operational", name: "API Server", status: "success" as const, uptime: "99.9%" },
  { label: "Degraded", name: "Cache Service", status: "warning" as const, uptime: "98.5%" },
  { label: "Operational", name: "Message Queue", status: "success" as const, uptime: "99.8%" },
  { label: "Outage", name: "CDN", status: "error" as const, uptime: "95.2%" },
  { label: "Maintenance", name: "Email Service", status: "primary" as const, uptime: "Updating..." }
];

export const ServiceList = meta.story({
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-2">
      {services.map((service) => (
        <div className="bg-card flex items-center justify-between rounded border p-3" key={service.name}>
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">{service.name}</span>
            <span className="text-muted-foreground text-xs">Uptime: {service.uptime}</span>
          </div>
          <Status variant={service.status}>
            <StatusIndicator />
            <StatusLabel>{service.label}</StatusLabel>
          </Status>
        </div>
      ))}
    </div>
  )
});

export const IndicatorOnly = meta.story({
  render: () => (
    <div className="flex items-center gap-4">
      <Status variant="success">
        <StatusIndicator />
        <StatusLabel className="sr-only">Online</StatusLabel>
      </Status>
      <Status variant="error">
        <StatusIndicator />
        <StatusLabel className="sr-only">Offline</StatusLabel>
      </Status>
      <Status variant="warning">
        <StatusIndicator />
        <StatusLabel className="sr-only">Away</StatusLabel>
      </Status>
      <Status variant="primary">
        <StatusIndicator />
        <StatusLabel className="sr-only">Idle</StatusLabel>
      </Status>
      <Status variant="default">
        <StatusIndicator />
        <StatusLabel className="sr-only">Unknown</StatusLabel>
      </Status>
    </div>
  )
});

export const UserStatus = meta.story({
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Avatar size="lg">
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium">John Doe</span>
          <Status variant="success">
            <StatusIndicator />
            <StatusLabel>Online</StatusLabel>
          </Status>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Avatar size="lg">
          <AvatarFallback>AS</AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium">Alice Smith</span>
          <Status variant="warning">
            <StatusIndicator />
            <StatusLabel>Away</StatusLabel>
          </Status>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Avatar size="lg">
          <AvatarFallback>BW</AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium">Bob Wilson</span>
          <Status variant="error">
            <StatusIndicator />
            <StatusLabel>Offline</StatusLabel>
          </Status>
        </div>
      </div>
    </div>
  )
});

export const OrderStatus = meta.story({
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-2">
      <div className="bg-card flex items-center justify-between rounded border p-3">
        <div className="flex flex-col">
          <span className="text-sm font-medium">Order #12345</span>
          <span className="text-muted-foreground text-xs">Placed on Jan 15, 2024</span>
        </div>
        <Status variant="success">
          <StatusLabel>Delivered</StatusLabel>
        </Status>
      </div>
      <div className="bg-card flex items-center justify-between rounded border p-3">
        <div className="flex flex-col">
          <span className="text-sm font-medium">Order #12346</span>
          <span className="text-muted-foreground text-xs">Placed on Jan 18, 2024</span>
        </div>
        <Status variant="primary">
          <StatusIndicator />
          <StatusLabel>In Transit</StatusLabel>
        </Status>
      </div>
      <div className="bg-card flex items-center justify-between rounded border p-3">
        <div className="flex flex-col">
          <span className="text-sm font-medium">Order #12347</span>
          <span className="text-muted-foreground text-xs">Placed on Jan 19, 2024</span>
        </div>
        <Status variant="warning">
          <StatusIndicator />
          <StatusLabel>Processing</StatusLabel>
        </Status>
      </div>
      <div className="bg-card flex items-center justify-between rounded border p-3">
        <div className="flex flex-col">
          <span className="text-sm font-medium">Order #12348</span>
          <span className="text-muted-foreground text-xs">Placed on Jan 10, 2024</span>
        </div>
        <Status variant="error">
          <StatusLabel>Cancelled</StatusLabel>
        </Status>
      </div>
    </div>
  )
});

export const AsLink = meta.story({
  args: { asChild: true, variant: "success" },
  render: (args) => (
    <Status {...args}>
      <a href="#status">
        <StatusIndicator />
        <StatusLabel>All systems operational</StatusLabel>
      </a>
    </Status>
  )
});

AsLink.test("Renders the child link with the status props", async ({ canvas }) => {
  const link = canvas.getByRole("link", { name: "All systems operational" });
  await expect(link).toHaveAttribute("data-slot", "status");
  await expect(link).toHaveAttribute("data-variant", "success");
});

export const CustomStyling = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Status className="px-4 py-2" variant="success">
        <StatusIndicator />
        <StatusLabel>Larger Padding</StatusLabel>
      </Status>
      <Status className="rounded" variant="primary">
        <StatusIndicator />
        <StatusLabel>Less Rounded</StatusLabel>
      </Status>
      <Status className="border-2" variant="warning">
        <StatusIndicator />
        <StatusLabel>Thicker Border</StatusLabel>
      </Status>
    </div>
  )
});
