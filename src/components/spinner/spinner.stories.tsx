import { ArrowUpIcon } from "lucide-react";
import { expect } from "storybook/test";
import preview from "~/.storybook/preview";
import { Badge } from "~/components/badge";
import { Button } from "~/components/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "~/components/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea
} from "~/components/input-group";
import { Item, ItemContent, ItemMedia, ItemTitle } from "~/components/item";
import { Spinner } from "./index";

const meta = preview.meta({
  argTypes: {
    className: {
      control: "text"
    }
  },
  component: Spinner,
  tags: ["new", "!autodocs"],
  title: "Components/Spinner"
});

export const Playground = meta.story({
  render(args) {
    return (
      <div className="flex w-full max-w-xs flex-col gap-4">
        <Item variant="muted">
          <ItemMedia>
            <Spinner {...args} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle className="line-clamp-1">Processing payment...</ItemTitle>
          </ItemContent>
          <ItemContent className="flex-none justify-end">
            <span className="text-sm tabular-nums">$100.00</span>
          </ItemContent>
        </Item>
      </div>
    );
  }
});

Playground.test("Is a status named Loading", async ({ canvas }) => {
  await expect(canvas.getByRole("status", { name: "Loading" })).toBeVisible();
});

Playground.test("Rotates", async ({ canvas }) => {
  await expect(canvas.getByRole("status")).toHaveStyle({ animationName: "spin" });
});

export const Sizes = meta.story({
  render() {
    return (
      <div className="flex items-center gap-6">
        <Spinner className="size-3" />
        <Spinner className="size-4" />
        <Spinner className="size-6" />
        <Spinner className="size-8" />
      </div>
    );
  }
});

Sizes.test("A size class replaces the default size", async ({ canvas }) => {
  const [small, , , large] = canvas.getAllByRole("status");
  await expect(small).toHaveStyle({ height: "12px", width: "12px" });
  await expect(large).toHaveStyle({ height: "32px", width: "32px" });
});

export const InButton = meta.story({
  render() {
    return (
      <div className="flex flex-col items-center gap-4">
        <Button disabled size="sm">
          <Spinner data-icon="inline-start" />
          Loading...
        </Button>
        <Button disabled size="sm" variant="outline">
          <Spinner data-icon="inline-start" />
          Please wait
        </Button>
        <Button disabled size="sm" variant="secondary">
          <Spinner data-icon="inline-start" />
          Processing
        </Button>
      </div>
    );
  }
});

export const InBadge = meta.story({
  render() {
    return (
      <div className="flex items-center gap-4">
        <Badge>
          <Spinner data-icon="inline-start" />
          Syncing
        </Badge>
        <Badge variant="secondary">
          <Spinner data-icon="inline-start" />
          Updating
        </Badge>
        <Badge variant="outline">
          <Spinner data-icon="inline-start" />
          Processing
        </Badge>
      </div>
    );
  }
});

export const InInputGroup = meta.story({
  render() {
    return (
      <div className="flex w-full max-w-md flex-col gap-4">
        <InputGroup>
          <InputGroupInput disabled placeholder="Send a message..." />
          <InputGroupAddon align="inline-end">
            <Spinner />
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupTextarea disabled placeholder="Send a message..." />
          <InputGroupAddon align="block-end">
            <Spinner /> Validating...
            <InputGroupButton className="ml-auto" variant="default">
              <ArrowUpIcon />
              <span className="sr-only">Send</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
    );
  }
});

export const InEmpty = meta.story({
  render() {
    return (
      <Empty className="w-full">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Spinner />
          </EmptyMedia>
          <EmptyTitle>Processing your request</EmptyTitle>
          <EmptyDescription>Please wait while we process your request. Do not refresh the page.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm" variant="outline">
            Cancel
          </Button>
        </EmptyContent>
      </Empty>
    );
  }
});

export const Colors = meta.story({
  render() {
    return (
      <div className="flex items-center gap-6">
        <Spinner className="size-6" />
        <Spinner className="text-muted-foreground size-6" />
        <Spinner className="text-primary size-6" />
        <Spinner className="text-success size-6" />
        <Spinner className="text-warning size-6" />
        <Spinner className="text-error size-6" />
      </div>
    );
  }
});

export const CustomLabel = meta.story({
  args: {
    "aria-label": "Loading invoices"
  }
});

CustomLabel.test("aria-label replaces the default name", async ({ args, canvas }) => {
  await expect(canvas.getByRole("status")).toHaveAccessibleName(args["aria-label"]);
});

export const RightToLeft = meta.story({
  render() {
    return (
      <div className="flex w-full max-w-xs flex-col gap-4" dir="rtl">
        <Item dir="rtl" variant="muted">
          <ItemMedia>
            <Spinner />
          </ItemMedia>
          <ItemContent>
            <ItemTitle className="line-clamp-1">جاري معالجة الدفع...</ItemTitle>
          </ItemContent>
          <ItemContent className="flex-none justify-end">
            <span className="text-sm tabular-nums">١٠٠.٠٠ دولار</span>
          </ItemContent>
        </Item>
      </div>
    );
  }
});
