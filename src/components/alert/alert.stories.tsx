import { CheckCircle2Icon, CircleAlertIcon, FolderIcon, InfoIcon, TriangleAlertIcon } from "lucide-react";

import { expect, fn } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle
} from "~/components";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "./index";

const onUndo = fn();

const meta = preview.meta({
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "destructive"]
    }
  },
  component: Alert,
  subcomponents: { AlertAction, AlertDescription, AlertTitle },
  tags: ["new", "!autodocs"],
  title: "Components/Alert"
});

export const Playground = meta.story({
  args: {
    className: "max-w-md",
    variant: "default"
  },
  render(args) {
    return (
      <Alert {...args}>
        <InfoIcon />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>You can add components and dependencies to your app using the cli.</AlertDescription>
        <AlertAction>
          <Button size="xs" variant="outline">
            Enable
          </Button>
        </AlertAction>
      </Alert>
    );
  }
});

Playground.test("Every part has its data-slot", async ({ canvas }) => {
  const alert = canvas.getByRole("alert");

  await expect(alert).toHaveAttribute("data-slot", "alert");
  await expect(alert).toHaveAttribute("data-variant", "default");
  await expect(canvas.getByText("Heads up!")).toHaveAttribute("data-slot", "alert-title");
  await expect(canvas.getByText(/You can add components/)).toHaveAttribute("data-slot", "alert-description");
  await expect(canvas.getByRole("button", { name: "Enable" }).parentElement).toHaveAttribute(
    "data-slot",
    "alert-action"
  );
});

export const Demo = meta.story({
  render: () => (
    <div className="grid w-full max-w-md items-start gap-4">
      <Alert>
        <CheckCircle2Icon />
        <AlertTitle>Payment successful</AlertTitle>
        <AlertDescription>
          Your payment of $29.99 has been processed. A receipt has been sent to your email address.
        </AlertDescription>
      </Alert>
      <Alert>
        <InfoIcon />
        <AlertTitle>New feature available</AlertTitle>
        <AlertDescription>
          We&apos;ve added dark mode support. You can enable it in your account settings.
        </AlertDescription>
      </Alert>
    </div>
  )
});

export const DefaultVariant = meta.story({
  render: () => (
    <Alert className="max-w-md">
      <CheckCircle2Icon />
      <AlertTitle>Account updated successfully</AlertTitle>
      <AlertDescription>
        Your profile information has been saved. Changes will be reflected immediately.
      </AlertDescription>
    </Alert>
  )
});

export const DestructiveVariant = meta.story({
  args: {
    className: "max-w-md",
    variant: "destructive"
  },
  render(args) {
    return (
      <Alert {...args}>
        <CircleAlertIcon />
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>
          Your payment could not be processed. Please check your payment method and try again.
        </AlertDescription>
      </Alert>
    );
  }
});

DestructiveVariant.test("The variant is exposed as data-variant", async ({ canvas }) => {
  await expect(canvas.getByRole("alert")).toHaveAttribute("data-variant", "destructive");
});

export const WithAction = meta.story({
  render: () => (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <Alert>
        <AlertTitle>Dark mode is now available</AlertTitle>
        <AlertDescription>Enable it under your profile settings to get started.</AlertDescription>
        <AlertAction>
          <Button size="xs">Enable</Button>
        </AlertAction>
      </Alert>
      <Alert>
        <CircleAlertIcon />
        <AlertTitle>The selected emails have been marked as spam.</AlertTitle>
        <AlertAction>
          <Button onClick={onUndo} size="xs">
            Undo
          </Button>
        </AlertAction>
      </Alert>
      <Alert>
        <CircleAlertIcon />
        <AlertTitle>The selected emails have been marked as spam.</AlertTitle>
        <AlertDescription>
          This is a very long alert title that demonstrates how the component handles extended text content.
        </AlertDescription>
        <AlertAction>
          <Badge variant="secondary">Badge</Badge>
        </AlertAction>
      </Alert>
    </div>
  )
});

WithAction.test("The action can be clicked and does not cover the title", async ({ canvas, userEvent }) => {
  onUndo.mockClear();
  const undo = canvas.getByRole("button", { name: "Undo" });
  const title = undo.closest("[data-slot=alert]")?.querySelector("[data-slot=alert-title]");

  await expect(title?.getBoundingClientRect().right).toBeLessThanOrEqual(undo.getBoundingClientRect().left);
  await userEvent.click(undo);
  await expect(onUndo).toHaveBeenCalledOnce();
});

export const WithIcon = meta.story({
  render: () => (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <Alert>
        <CheckCircle2Icon />
        <AlertTitle>Success! Your changes have been saved</AlertTitle>
        <AlertDescription>This is an alert with icon, title and description.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <TriangleAlertIcon className="size-5" />
        <AlertTitle>Storage almost full</AlertTitle>
        <AlertDescription>Delete old files or upgrade your plan.</AlertDescription>
      </Alert>
    </div>
  )
});

WithIcon.test("An icon is 16px unless it sets its own size", async ({ canvasElement }) => {
  const [defaultIcon, sizedIcon] = canvasElement.querySelectorAll("svg");

  await expect(defaultIcon).toHaveStyle({ width: "16px" });
  await expect(sizedIcon).toHaveStyle({ width: "20px" });
});

export const WithoutIcon = meta.story({
  render: () => (
    <Alert className="max-w-md">
      <AlertTitle>Success! Your changes have been saved.</AlertTitle>
      <AlertDescription>This is an alert with title and description.</AlertDescription>
    </Alert>
  )
});

export const TitleOnly = meta.story({
  render: () => (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <Alert>
        <AlertTitle>Success! Your changes have been saved.</AlertTitle>
      </Alert>
      <Alert variant="destructive">
        <CircleAlertIcon />
        <AlertTitle>Connection lost. Attempting to reconnect...</AlertTitle>
      </Alert>
    </div>
  )
});

export const DescriptionOnly = meta.story({
  render: () => (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <Alert>
        <AlertDescription>This one has a description only. No title. No icon.</AlertDescription>
      </Alert>
      <Alert>
        <InfoIcon />
        <AlertDescription>
          Your changes have been saved automatically. You can continue editing or close this page.
        </AlertDescription>
      </Alert>
    </div>
  )
});

export const WithLinks = meta.story({
  render: () => (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <Alert>
        <CircleAlertIcon />
        <AlertTitle>
          Let&apos;s try one with icon, title and a <a href="#title-link">link</a>.
        </AlertTitle>
      </Alert>
      <Alert variant="destructive">
        <CircleAlertIcon />
        <AlertTitle>Unable to process your payment.</AlertTitle>
        <AlertDescription>
          <p>
            Please verify your <a href="#billing">billing information</a> and try again.
          </p>
          <ul className="list-inside list-disc">
            <li>Check your card details</li>
            <li>Ensure sufficient funds</li>
            <li>Verify billing address</li>
          </ul>
        </AlertDescription>
      </Alert>
    </div>
  )
});

WithLinks.test("Links are underlined", async ({ canvas }) => {
  for (const link of canvas.getAllByRole("link")) {
    await expect(getComputedStyle(link).textDecorationLine).toBe("underline");
  }
});

export const LongContent = meta.story({
  render: () => (
    <Alert className="max-w-lg">
      <CircleAlertIcon />
      <AlertTitle>
        This is an extremely long alert title that spans multiple lines to demonstrate how the component handles very
        lengthy headings while maintaining readability and proper text wrapping behavior
      </AlertTitle>
      <AlertDescription>
        <p>
          We have made significant improvements to our platform that will enhance your experience. These changes include
          performance optimizations, new features, and bug fixes.
        </p>
        <p>
          Please note that some features may look or behave differently after the update. We recommend reviewing our
          documentation for detailed information about all the changes.
        </p>
      </AlertDescription>
    </Alert>
  )
});

LongContent.test("A long title wraps instead of being cut", async ({ canvas }) => {
  const title = canvas.getByText(/extremely long alert title/);

  await expect(title.clientHeight).toBeGreaterThan(Number.parseFloat(getComputedStyle(title).lineHeight) * 1.5);
  await expect(title.scrollHeight).toBeLessThanOrEqual(title.clientHeight);
});

export const CustomColors = meta.story({
  render: () => (
    <Alert className="border-warning/50 bg-warning/10 text-warning-text max-w-md">
      <TriangleAlertIcon />
      <AlertTitle>Your subscription will expire in 3 days.</AlertTitle>
      <AlertDescription className="text-foreground">
        Renew now to avoid service interruption or upgrade to a paid plan to continue using the service.
      </AlertDescription>
    </Alert>
  )
});

export const InsideCard = meta.story({
  render: () => (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Fill in the form below to create a new project.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Alert>
          <CircleAlertIcon />
          <AlertTitle>You have reached the limit of 3 free projects.</AlertTitle>
          <AlertDescription>Upgrade to Pro to create unlimited projects.</AlertDescription>
        </Alert>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="project-name">Name</FieldLabel>
            <Input id="project-name" placeholder="My project" />
          </Field>
        </FieldGroup>
        <Item variant="outline">
          <ItemMedia className="border" variant="image">
            <FolderIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Project Alpha</ItemTitle>
            <ItemDescription>Created 2 days ago</ItemDescription>
          </ItemContent>
        </Item>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Create project</Button>
      </CardFooter>
    </Card>
  )
});

export const RightToLeft = meta.story({
  render: () => (
    <div className="grid w-full max-w-md items-start gap-4" dir="rtl">
      <Alert>
        <CheckCircle2Icon />
        <AlertTitle>تم الدفع بنجاح</AlertTitle>
        <AlertDescription>
          تمت معالجة دفعتك البالغة 29.99 دولارًا. تم إرسال إيصال إلى عنوان بريدك الإلكتروني.
        </AlertDescription>
      </Alert>
      <Alert>
        <InfoIcon />
        <AlertTitle>ميزة جديدة متاحة</AlertTitle>
        <AlertDescription>لقد أضفنا دعم الوضع الداكن. يمكنك تفعيله في إعدادات حسابك.</AlertDescription>
        <AlertAction>
          <Button size="xs">تفعيل</Button>
        </AlertAction>
      </Alert>
    </div>
  )
});

RightToLeft.test("The action sits in the left corner", async ({ canvas }) => {
  const action = canvas.getByRole("button", { name: "تفعيل" });
  const alert = action.closest("[data-slot=alert]");
  const gap = action.getBoundingClientRect().left - (alert?.getBoundingClientRect().left ?? 0);

  await expect(gap).toBeLessThan(16);
});
