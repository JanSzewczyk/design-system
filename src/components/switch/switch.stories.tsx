import * as React from "react";

import { expect, fn, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldTitle } from "~/components/field";
import { Switch } from "./index";

const meta = preview.meta({
  args: {
    onCheckedChange: fn()
  },
  argTypes: {
    checked: { control: false },
    size: { control: "select", options: ["default", "sm"] }
  },
  component: Switch,
  tags: ["new", "!autodocs"],
  title: "Components/Switch"
});

export const Playground = meta.story({
  args: {
    defaultChecked: false,
    disabled: false,
    name: "airplane-mode",
    required: false,
    size: "default",
    value: "on"
  },
  render(args) {
    return (
      <Field className="mx-auto w-fit" data-disabled={args.disabled} orientation="horizontal">
        <Switch {...args} id="airplane-mode" />
        <FieldLabel htmlFor="airplane-mode">Airplane Mode</FieldLabel>
      </Field>
    );
  }
});

Playground.test("Clicking toggles the switch and reports the new state", async ({ args, canvas, userEvent }) => {
  const control = canvas.getByRole("switch", { name: "Airplane Mode" });
  await expect(control).not.toBeChecked();

  await userEvent.click(control);
  await expect(control).toBeChecked();
  await expect(control).toHaveAttribute("data-state", "checked");
  await expect(args.onCheckedChange).toHaveBeenLastCalledWith(true);

  await userEvent.click(control);
  await expect(control).not.toBeChecked();
  await expect(control).toHaveAttribute("data-state", "unchecked");
  await expect(args.onCheckedChange).toHaveBeenLastCalledWith(false);
});

Playground.test("Clicking the label toggles the switch", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByText("Airplane Mode"));
  await expect(canvas.getByRole("switch")).toBeChecked();
});

Playground.test("Tab focuses the switch, Space and Enter toggle it", async ({ canvas, userEvent }) => {
  const control = canvas.getByRole("switch");
  await userEvent.tab();
  await expect(control).toHaveFocus();
  await userEvent.keyboard(" ");
  await expect(control).toBeChecked();
  await userEvent.keyboard("{Enter}");
  await expect(control).not.toBeChecked();
});

Playground.test("The clickable area extends past the track", async ({ canvas }) => {
  const control = canvas.getByRole("switch");
  const { left, top, height } = control.getBoundingClientRect();
  await expect(document.elementFromPoint(left - 10, top + height / 2)).toBe(control);
});

export const Checked = meta.story({
  args: { defaultChecked: true },
  render(args) {
    return (
      <Field className="mx-auto w-fit" orientation="horizontal">
        <Switch {...args} id="switch-auto-save" />
        <FieldLabel htmlFor="switch-auto-save">Save changes automatically</FieldLabel>
      </Field>
    );
  }
});

Checked.test("Starts on and can be turned off", async ({ canvas, userEvent }) => {
  const control = canvas.getByRole("switch");
  await expect(control).toBeChecked();
  await userEvent.click(control);
  await expect(control).not.toBeChecked();
});

export const Description = meta.story({
  render: () => (
    <Field className="mx-auto max-w-sm" orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="switch-focus-mode">Share across devices</FieldLabel>
        <FieldDescription>Focus is shared across devices, and turns off when you leave the app.</FieldDescription>
      </FieldContent>
      <Switch id="switch-focus-mode" />
    </Field>
  )
});

export const ChoiceCard = meta.story({
  render: () => (
    <FieldGroup className="mx-auto w-full max-w-sm">
      <FieldLabel htmlFor="switch-share">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Share across devices</FieldTitle>
            <FieldDescription>Focus is shared across devices, and turns off when you leave the app.</FieldDescription>
          </FieldContent>
          <Switch id="switch-share" />
        </Field>
      </FieldLabel>
      <FieldLabel htmlFor="switch-notifications">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Enable notifications</FieldTitle>
            <FieldDescription>Receive notifications when focus mode is enabled or disabled.</FieldDescription>
          </FieldContent>
          <Switch defaultChecked id="switch-notifications" />
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
});

ChoiceCard.test("Clicking anywhere on the card toggles its switch", async ({ canvas, userEvent }) => {
  const [share, notifications] = canvas.getAllByRole("switch");
  await userEvent.click(canvas.getByText(/Focus is shared across devices/));
  await expect(share).toBeChecked();
  await expect(notifications).toBeChecked();
});

ChoiceCard.test("Keyboard focus shows a ring on the switch", async ({ canvas, userEvent }) => {
  const [share] = canvas.getAllByRole("switch");
  await userEvent.tab();
  await expect(share).toHaveFocus();
  await waitFor(async () => {
    await expect(getComputedStyle(share as HTMLElement).boxShadow).toContain("3px");
  });
});

export const Controlled = meta.story({
  render: function ControlledSwitch() {
    const [enabled, setEnabled] = React.useState(false);

    return (
      <Field className="mx-auto max-w-sm" orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="switch-two-factor">Two-factor authentication</FieldLabel>
          <FieldDescription role="status">
            {enabled ? "We ask for a code each time you sign in." : "You sign in with your password only."}
          </FieldDescription>
        </FieldContent>
        <Switch checked={enabled} id="switch-two-factor" onCheckedChange={setEnabled} />
      </Field>
    );
  }
});

Controlled.test("The text follows the state of the switch", async ({ canvas, userEvent }) => {
  const control = canvas.getByRole("switch");
  await expect(canvas.getByRole("status")).toHaveTextContent("You sign in with your password only.");
  await userEvent.click(control);
  await expect(control).toBeChecked();
  await expect(canvas.getByRole("status")).toHaveTextContent("We ask for a code each time you sign in.");
  await userEvent.click(control);
  await expect(control).not.toBeChecked();
  await expect(canvas.getByRole("status")).toHaveTextContent("You sign in with your password only.");
});

export const Sizes = meta.story({
  render: () => (
    <FieldGroup className="mx-auto w-full max-w-40">
      <Field orientation="horizontal">
        <Switch id="switch-size-sm" size="sm" />
        <FieldLabel htmlFor="switch-size-sm">Small</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="switch-size-default" size="default" />
        <FieldLabel htmlFor="switch-size-default">Default</FieldLabel>
      </Field>
    </FieldGroup>
  )
});

Sizes.test("Exposes the size and draws the small switch smaller", async ({ canvas }) => {
  const small = canvas.getByRole("switch", { name: "Small" });
  const regular = canvas.getByRole("switch", { name: "Default" });
  await expect(small).toHaveAttribute("data-size", "sm");
  await expect(regular).toHaveAttribute("data-size", "default");
  await expect(small.offsetWidth).toBeLessThan(regular.offsetWidth);
});

export const InForm = meta.story({
  render: function SwitchInForm() {
    const [saved, setSaved] = React.useState<string>();

    return (
      <form
        className="mx-auto w-80"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          setSaved(data.get("digest") === "weekly" ? "with the weekly digest" : "without the weekly digest");
        }}
      >
        <FieldGroup>
          <Field orientation="horizontal">
            <FieldLabel htmlFor="form-digest">Email me a weekly digest</FieldLabel>
            <Switch id="form-digest" name="digest" value="weekly" />
          </Field>
          <Field orientation="horizontal">
            <FieldLabel htmlFor="form-processing">Allow data processing</FieldLabel>
            <Switch id="form-processing" name="processing" required />
          </Field>
          <Button type="submit">Save preferences</Button>
          {saved && <FieldDescription role="status">Preferences saved {saved}.</FieldDescription>}
        </FieldGroup>
      </form>
    );
  }
});

InForm.test("The form is not submitted while a required switch is off", async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("switch", { name: "Allow data processing" })).toHaveAttribute("aria-required", "true");
  await userEvent.click(canvas.getByRole("button", { name: "Save preferences" }));
  await expect(canvas.queryByRole("status")).not.toBeInTheDocument();
});

InForm.test("The form submits the value of a switch that is on", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("switch", { name: "Email me a weekly digest" }));
  await userEvent.click(canvas.getByRole("switch", { name: "Allow data processing" }));
  await userEvent.click(canvas.getByRole("button", { name: "Save preferences" }));
  await expect(await canvas.findByRole("status")).toHaveTextContent("with the weekly digest");
});

export const Invalid = meta.story({
  render: () => (
    <Field className="mx-auto max-w-sm" data-invalid orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="switch-terms">Accept terms and conditions</FieldLabel>
        <FieldDescription id="switch-terms-description">
          You must accept the terms and conditions to continue.
        </FieldDescription>
      </FieldContent>
      <Switch aria-describedby="switch-terms-description" aria-invalid id="switch-terms" />
    </Field>
  )
});

Invalid.test("Is announced as invalid with its description", async ({ canvas }) => {
  const control = canvas.getByRole("switch");
  await expect(control).toBeInvalid();
  await expect(control).toHaveAccessibleDescription("You must accept the terms and conditions to continue.");
});

Invalid.test("Shows the error ring", async ({ canvas }) => {
  await expect(getComputedStyle(canvas.getByRole("switch")).boxShadow).toContain("3px");
});

export const Disabled = meta.story({
  render: () => (
    <FieldGroup className="mx-auto w-fit">
      <Field data-disabled orientation="horizontal">
        <Switch disabled id="switch-disabled-unchecked" />
        <FieldLabel htmlFor="switch-disabled-unchecked">Disabled</FieldLabel>
      </Field>
      <Field data-disabled orientation="horizontal">
        <Switch defaultChecked disabled id="switch-disabled-checked" />
        <FieldLabel htmlFor="switch-disabled-checked">Disabled checked</FieldLabel>
      </Field>
    </FieldGroup>
  )
});

Disabled.test("Is disabled and keeps its state", async ({ canvas }) => {
  const [off, on] = canvas.getAllByRole("switch");
  await expect(off).toBeDisabled();
  await expect(off).not.toBeChecked();
  await expect(on).toBeDisabled();
  await expect(on).toBeChecked();
});

export const RightToLeft = meta.story({
  render: () => (
    <FieldGroup className="mx-auto max-w-sm" dir="rtl" lang="ar">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="switch-focus-mode-rtl">المشاركة عبر الأجهزة</FieldLabel>
          <FieldDescription>يتم مشاركة التركيز عبر الأجهزة، ويتم إيقاف تشغيله عند مغادرة التطبيق.</FieldDescription>
        </FieldContent>
        <Switch defaultChecked id="switch-focus-mode-rtl" />
      </Field>
      <Field orientation="horizontal">
        <FieldLabel htmlFor="switch-notifications-rtl">تفعيل الإشعارات</FieldLabel>
        <Switch defaultChecked id="switch-notifications-rtl" size="sm" />
      </Field>
    </FieldGroup>
  )
});

RightToLeft.test("The thumb of a checked switch sits at the left end of its track", async ({ canvas }) => {
  for (const control of canvas.getAllByRole("switch")) {
    const track = control.getBoundingClientRect();
    const thumb = (control.firstElementChild as HTMLElement).getBoundingClientRect();
    await expect(thumb.left).toBeGreaterThanOrEqual(track.left);
    await expect(thumb.right).toBeLessThan(track.right - 4);
  }
});
