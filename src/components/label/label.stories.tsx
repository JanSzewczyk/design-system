import { expect } from "storybook/test";
import preview from "~/.storybook/preview";
import { Checkbox, Field, FieldLabel, Input, Switch } from "~/components";

import { Label } from "./index";

const meta = preview.meta({
  argTypes: {
    asChild: { control: false },
    children: { control: "text" },
    htmlFor: { control: false }
  },
  component: Label,
  tags: ["new", "!autodocs"],
  title: "Components/Label"
});

export const Playground = meta.story({
  args: {
    children: "Accept terms and conditions",
    htmlFor: "label-terms"
  },
  render(args) {
    return (
      <div className="flex gap-2">
        <Checkbox id="label-terms" />
        <Label {...args} />
      </div>
    );
  }
});

Playground.test("Clicking the label toggles the checkbox it names", async ({ args, canvas, userEvent }) => {
  const checkbox = canvas.getByRole("checkbox", { name: String(args.children) });
  await expect(checkbox).not.toBeChecked();
  await userEvent.click(canvas.getByText(String(args.children)));
  await expect(checkbox).toBeChecked();
});

export const WithInput = meta.story({
  render: () => (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="label-email">Your email address</Label>
      <Input id="label-email" placeholder="name@example.com" type="email" />
    </div>
  )
});

WithInput.test("Clicking the label focuses the input it names", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByText("Your email address"));
  await expect(canvas.getByRole("textbox", { name: "Your email address" })).toHaveFocus();
});

export const WrappingControl = meta.story({
  render: () => (
    <Label>
      <Checkbox />
      Remember this device
    </Label>
  )
});

WrappingControl.test("Clicking the text toggles the nested checkbox", async ({ canvas, userEvent }) => {
  const checkbox = canvas.getByRole("checkbox", { name: "Remember this device" });
  await userEvent.click(canvas.getByText("Remember this device"));
  await expect(checkbox).toBeChecked();
});

export const InField = meta.story({
  render: () => (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="label-field-email">Your email address</FieldLabel>
      <Input id="label-field-email" />
    </Field>
  )
});

export const DisabledControl = meta.story({
  render: () => (
    <div className="grid gap-4">
      <div className="flex gap-2">
        <Checkbox disabled id="label-disabled-checkbox" />
        <Label htmlFor="label-disabled-checkbox">Send a weekly summary</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch disabled id="label-disabled-switch" />
        <Label htmlFor="label-disabled-switch">Two-factor authentication</Label>
      </div>
    </div>
  )
});

DisabledControl.test("Dims the label after a disabled checkbox or switch", async ({ canvas }) => {
  await expect(canvas.getByRole("checkbox", { name: "Send a weekly summary" })).toBeDisabled();
  await expect(canvas.getByText("Send a weekly summary")).toHaveStyle({ cursor: "not-allowed", opacity: "0.5" });
  await expect(canvas.getByRole("switch", { name: "Two-factor authentication" })).toBeDisabled();
  await expect(canvas.getByText("Two-factor authentication")).toHaveStyle({ cursor: "not-allowed", opacity: "0.5" });
});

export const DisabledGroup = meta.story({
  render: () => (
    <div className="group grid max-w-sm gap-2" data-disabled="true">
      <Label htmlFor="label-disabled-group">Workspace URL</Label>
      <Input defaultValue="acme.example.com" disabled id="label-disabled-group" />
    </div>
  )
});

DisabledGroup.test("Dims the label inside a disabled group", async ({ canvas }) => {
  await expect(canvas.getByRole("textbox", { name: "Workspace URL" })).toBeDisabled();
  await expect(canvas.getByText("Workspace URL")).toHaveStyle({ opacity: "0.5", pointerEvents: "none" });
});

export const RightToLeft = meta.story({
  render: () => (
    <div className="flex gap-2" dir="rtl">
      <Checkbox dir="rtl" id="label-terms-rtl" />
      <Label dir="rtl" htmlFor="label-terms-rtl">
        قبول الشروط والأحكام
      </Label>
    </div>
  )
});
