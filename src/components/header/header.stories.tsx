import { expect } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  Avatar,
  AvatarFallback,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "~/components";

import { Header } from "./index";

const RELEASES = [
  { description: "New date range filter on the invoice list.", version: "5.4.0" },
  { description: "Faster search across projects and clients.", version: "5.3.0" },
  { description: "Export reports to CSV and PDF.", version: "5.2.0" },
  { description: "Invite teammates with a shared link.", version: "5.1.0" },
  { description: "Redesigned dashboard and navigation.", version: "5.0.0" }
];

const meta = preview.meta({
  args: { variant: "container" },
  argTypes: {
    children: { control: false },
    variant: { control: "inline-radio", options: ["container", "full"] }
  },
  component: Header,
  parameters: { layout: "fullscreen" },
  tags: ["new", "!autodocs"],
  title: "Components/Header"
});

export const Playground = meta.story({
  render(args) {
    return (
      <Header {...args}>
        <a className="text-heading-h4" href="#home">
          Acme
        </a>
        <div className="ms-auto flex items-center gap-4">
          <nav aria-label="Main" className="flex items-center">
            <Button asChild variant="ghost">
              <a href="#docs">Docs</a>
            </Button>
            <Button asChild variant="ghost">
              <a href="#pricing">Pricing</a>
            </Button>
          </nav>
          <Avatar>
            <AvatarFallback>ML</AvatarFallback>
          </Avatar>
        </div>
      </Header>
    );
  }
});

Playground.test("Is the page banner and holds the navigation", async ({ canvas }) => {
  const banner = canvas.getByRole("banner");
  await expect(banner).toBeVisible();
  await expect(banner).toHaveAttribute("data-slot", "header");
  await expect(banner).toContainElement(canvas.getByRole("navigation", { name: "Main" }));
});

export const ContainerVariant = meta.story({
  args: { variant: "container" },
  render(args) {
    return (
      <Header {...args}>
        <a className="text-heading-h4" href="#home">
          Acme
        </a>
        <Button className="ms-auto" size="sm">
          Sign in
        </Button>
      </Header>
    );
  }
});

ContainerVariant.test("Exposes the variant as a data attribute", async ({ canvas }) => {
  await expect(canvas.getByRole("banner")).toHaveAttribute("data-variant", "container");
});

ContainerVariant.test("Limits the width of the content to the page container", async ({ canvas }) => {
  const content = canvas.getByRole("banner").firstElementChild;
  await expect(content).toHaveStyle({ maxWidth: "1280px" });
});

export const FullVariant = meta.story({
  args: { variant: "full" },
  render(args) {
    return (
      <Header {...args}>
        <a className="text-heading-h4" href="#home">
          Acme
        </a>
        <Button className="ms-auto" size="sm">
          Sign in
        </Button>
      </Header>
    );
  }
});

FullVariant.test("Exposes the variant as a data attribute", async ({ canvas }) => {
  await expect(canvas.getByRole("banner")).toHaveAttribute("data-variant", "full");
});

FullVariant.test("Lets the content fill the header, with padding at the edges", async ({ canvas }) => {
  const content = canvas.getByRole("banner").firstElementChild;
  await expect(content).toHaveStyle({ maxWidth: "none" });
  await expect(content).not.toHaveStyle({ paddingLeft: "0px" });
  await expect(content).not.toHaveStyle({ paddingRight: "0px" });
});

export const StickyOnScroll = meta.story({
  render(args) {
    return (
      <div className="h-80 overflow-y-auto" data-testid="page">
        <Header {...args}>
          <a className="text-heading-h4" href="#home">
            Acme
          </a>
          <Button className="ms-auto" size="sm">
            Sign in
          </Button>
        </Header>
        <main className="container flex flex-col gap-4 py-6">
          <h1 className="text-heading-h1">Changelog</h1>
          {RELEASES.map(({ description, version }) => (
            <Card key={version}>
              <CardHeader>
                <CardTitle>{version}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
              <CardContent>Available to every workspace.</CardContent>
            </Card>
          ))}
        </main>
      </div>
    );
  }
});

StickyOnScroll.test("Stays at the top while the content scrolls", async ({ canvas }) => {
  const page = canvas.getByTestId("page");
  const banner = canvas.getByRole("banner");
  const title = canvas.getByRole("heading", { name: "Changelog" });
  const top = page.getBoundingClientRect().top;

  page.scrollTo({ behavior: "instant", top: 200 });

  await expect(page.scrollTop).toBe(200);
  await expect(title.getBoundingClientRect().top).toBeLessThan(top);
  await expect(Math.round(banner.getBoundingClientRect().top)).toBe(Math.round(top));
});
