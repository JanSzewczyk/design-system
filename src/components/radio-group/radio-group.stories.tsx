import * as React from "react";

import { expect, fn, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  Button,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
  Label
} from "~/components";

import { RadioGroup, RadioGroupItem } from "./index";

const meta = preview.meta({
  args: {
    onValueChange: fn()
  },
  argTypes: {
    asChild: { control: false },
    defaultValue: { control: false },
    dir: { control: "inline-radio", options: ["ltr", "rtl"] },
    disabled: { control: "boolean" },
    form: { control: "text" },
    loop: { control: "boolean" },
    name: { control: "text" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    required: { control: "boolean" },
    value: { control: false }
  },
  component: RadioGroup,
  subcomponents: { RadioGroupItem },
  tags: ["new", "!autodocs"],
  title: "Components/Radio Group"
});

export const Playground = meta.story({
  args: {
    className: "w-fit",
    defaultValue: "comfortable",
    disabled: false,
    loop: true,
    required: false
  },
  render(args) {
    return (
      <RadioGroup {...args} aria-label="Density">
        <div className="flex items-center gap-3">
          <RadioGroupItem id="r1" value="default" />
          <Label htmlFor="r1">Default</Label>
        </div>
        <div className="flex items-center gap-3">
          <RadioGroupItem id="r2" value="comfortable" />
          <Label htmlFor="r2">Comfortable</Label>
        </div>
        <div className="flex items-center gap-3">
          <RadioGroupItem id="r3" value="compact" />
          <Label htmlFor="r3">Compact</Label>
        </div>
      </RadioGroup>
    );
  }
});

Playground.test("Clicking a radio checks only that one and reports its value", async ({ args, canvas, userEvent }) => {
  const [first, second, third] = canvas.getAllByRole("radio");
  await expect(second).toBeChecked();

  await userEvent.click(third);
  await expect(third).toBeChecked();
  await expect(third).toHaveAttribute("data-state", "checked");
  await expect(first).not.toBeChecked();
  await expect(second).not.toBeChecked();
  await expect(second).toHaveAttribute("data-state", "unchecked");
  await expect(args.onValueChange).toHaveBeenCalledExactlyOnceWith("compact");
});

Playground.test("Clicking a label checks its radio", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByText("Default"));
  await expect(canvas.getByRole("radio", { name: "Default" })).toBeChecked();
});

Playground.test("Clicking the checked radio keeps it checked", async ({ args, canvas, userEvent }) => {
  const checked = canvas.getByRole("radio", { name: "Comfortable" });
  await userEvent.click(checked);
  await expect(checked).toBeChecked();
  await expect(args.onValueChange).not.toHaveBeenCalled();
});

// Radix checks a radio on focus only while the arrow key is held down, so each test releases it after the check.
Playground.test("Arrow keys check the next radio and wrap at the end", async ({ canvas, userEvent }) => {
  const [first, second, third] = canvas.getAllByRole("radio");
  await userEvent.tab();
  await expect(second).toHaveFocus();

  await userEvent.keyboard("{ArrowDown>}");
  await waitFor(() => expect(third).toBeChecked());
  await userEvent.keyboard("{/ArrowDown}");
  await expect(third).toHaveFocus();

  await userEvent.keyboard("{ArrowRight>}");
  await waitFor(() => expect(first).toBeChecked());
  await userEvent.keyboard("{/ArrowRight}");
  await expect(first).toHaveFocus();
});

Playground.test("Arrow Up and Arrow Left check the previous radio", async ({ canvas, userEvent }) => {
  const [first, , third] = canvas.getAllByRole("radio");
  await userEvent.tab();

  await userEvent.keyboard("{ArrowUp>}");
  await waitFor(() => expect(first).toBeChecked());
  await userEvent.keyboard("{/ArrowUp}");

  await userEvent.keyboard("{ArrowLeft>}");
  await waitFor(() => expect(third).toBeChecked());
  await userEvent.keyboard("{/ArrowLeft}");
});

Playground.test("The clickable area extends past the circle", async ({ canvas }) => {
  const [radio] = canvas.getAllByRole("radio");
  const { right, top, height } = radio.getBoundingClientRect();
  await expect(document.elementFromPoint(right + 10, top + height / 2)).toBe(radio);
});

Playground.test("The dot is dark in the dark theme", async ({ canvas, canvasElement }) => {
  canvasElement.classList.add("dark");
  const dot = canvas.getByRole("radio", { checked: true }).querySelector("[data-slot=radio-group-indicator] > span");
  const background = document.createElement("div");
  background.className = "bg-background";
  canvasElement.append(background);
  try {
    await expect(getComputedStyle(dot as Element).backgroundColor).toBe(getComputedStyle(background).backgroundColor);
  } finally {
    background.remove();
    canvasElement.classList.remove("dark");
  }
});

export const Description = meta.story({
  render: () => (
    <RadioGroup aria-label="Density" className="w-fit" defaultValue="comfortable">
      <Field orientation="horizontal">
        <RadioGroupItem id="desc-r1" value="default" />
        <FieldContent>
          <FieldLabel htmlFor="desc-r1">Default</FieldLabel>
          <FieldDescription>Standard spacing for most use cases.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem id="desc-r2" value="comfortable" />
        <FieldContent>
          <FieldLabel htmlFor="desc-r2">Comfortable</FieldLabel>
          <FieldDescription>More space between elements.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem id="desc-r3" value="compact" />
        <FieldContent>
          <FieldLabel htmlFor="desc-r3">Compact</FieldLabel>
          <FieldDescription>Minimal spacing for dense layouts.</FieldDescription>
        </FieldContent>
      </Field>
    </RadioGroup>
  )
});

export const ChoiceCard = meta.story({
  render: () => (
    <RadioGroup aria-label="Plan" className="max-w-sm" defaultValue="plus">
      <FieldLabel htmlFor="plus-plan">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Plus</FieldTitle>
            <FieldDescription>For individuals and small teams.</FieldDescription>
          </FieldContent>
          <RadioGroupItem id="plus-plan" value="plus" />
        </Field>
      </FieldLabel>
      <FieldLabel htmlFor="pro-plan">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Pro</FieldTitle>
            <FieldDescription>For growing businesses.</FieldDescription>
          </FieldContent>
          <RadioGroupItem id="pro-plan" value="pro" />
        </Field>
      </FieldLabel>
      <FieldLabel htmlFor="enterprise-plan">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Enterprise</FieldTitle>
            <FieldDescription>For large teams and enterprises.</FieldDescription>
          </FieldContent>
          <RadioGroupItem id="enterprise-plan" value="enterprise" />
        </Field>
      </FieldLabel>
    </RadioGroup>
  )
});

ChoiceCard.test("Clicking anywhere on a card checks its radio", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByText("For growing businesses."));
  await expect(canvas.getByRole("radio", { name: /^Pro/ })).toBeChecked();
  await expect(canvas.getByRole("radio", { name: /^Plus/ })).not.toBeChecked();
});

ChoiceCard.test("Keyboard focus is visible on the radio", async ({ canvas, userEvent }) => {
  const radio = canvas.getByRole("radio", { name: /^Plus/ });
  await expect(getComputedStyle(radio).boxShadow).not.toContain("3px");
  await userEvent.tab();
  await expect(radio).toHaveFocus();
  await expect(getComputedStyle(radio).boxShadow).toContain("3px");
});

export const Fieldset = meta.story({
  render: () => (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label">Subscription Plan</FieldLegend>
      <FieldDescription>Yearly and lifetime plans offer significant savings.</FieldDescription>
      <RadioGroup defaultValue="monthly">
        <Field orientation="horizontal">
          <RadioGroupItem id="fieldset-monthly" value="monthly" />
          <FieldLabel className="font-normal" htmlFor="fieldset-monthly">
            Monthly ($9.99/month)
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem id="fieldset-yearly" value="yearly" />
          <FieldLabel className="font-normal" htmlFor="fieldset-yearly">
            Yearly ($99.99/year)
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem id="fieldset-lifetime" value="lifetime" />
          <FieldLabel className="font-normal" htmlFor="fieldset-lifetime">
            Lifetime ($299.99)
          </FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  )
});

const views = [
  { label: "Day", text: "Shows one day with hourly slots.", value: "day" },
  { label: "Week", text: "Shows seven days side by side.", value: "week" },
  { label: "Month", text: "Shows the whole month as a grid.", value: "month" }
];

export const Controlled = meta.story({
  render: function ControlledRadioGroup() {
    const [value, setValue] = React.useState<string | null>("week");

    return (
      <div className="flex max-w-xs flex-col gap-4">
        <RadioGroup aria-label="Calendar view" onValueChange={setValue} value={value}>
          {views.map((view) => (
            <Field key={view.value} orientation="horizontal">
              <RadioGroupItem id={`controlled-${view.value}`} value={view.value} />
              <FieldLabel className="font-normal" htmlFor={`controlled-${view.value}`}>
                {view.label}
              </FieldLabel>
            </Field>
          ))}
        </RadioGroup>
        <FieldDescription role="status">
          {views.find((view) => view.value === value)?.text ?? "No view selected."}
        </FieldDescription>
        <Button onClick={() => setValue(null)} size="sm" variant="outline">
          Clear
        </Button>
      </div>
    );
  }
});

Controlled.test("The text follows the checked radio", async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("status")).toHaveTextContent("Shows seven days side by side.");
  await userEvent.click(canvas.getByRole("radio", { name: "Month" }));
  await expect(canvas.getByRole("radio", { name: "Month" })).toBeChecked();
  await expect(canvas.getByRole("status")).toHaveTextContent("Shows the whole month as a grid.");
});

Controlled.test("Setting the value to null unchecks every radio", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Clear" }));
  for (const radio of canvas.getAllByRole("radio")) {
    await expect(radio).not.toBeChecked();
  }
});

export const Horizontal = meta.story({
  render: () => (
    <RadioGroup aria-label="Text size" className="flex gap-6" defaultValue="medium" orientation="horizontal">
      <div className="flex items-center gap-2">
        <RadioGroupItem id="horizontal-small" value="small" />
        <Label htmlFor="horizontal-small">Small</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem id="horizontal-medium" value="medium" />
        <Label htmlFor="horizontal-medium">Medium</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem id="horizontal-large" value="large" />
        <Label htmlFor="horizontal-large">Large</Label>
      </div>
    </RadioGroup>
  )
});

Horizontal.test("Is announced as horizontal with the radios in one row", async ({ canvas }) => {
  await expect(canvas.getByRole("radiogroup")).toHaveAttribute("aria-orientation", "horizontal");
  const [first, second, third] = canvas.getAllByRole("radio").map((radio) => radio.getBoundingClientRect().top);
  await expect(second).toBe(first);
  await expect(third).toBe(first);
});

export const InForm = meta.story({
  render: function RadioGroupInForm() {
    const [submitted, setSubmitted] = React.useState<string>();

    return (
      <form
        className="max-w-xs"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(String(new FormData(event.currentTarget).get("delivery")));
        }}
      >
        <FieldGroup>
          <FieldSet>
            <FieldLegend variant="label">Delivery</FieldLegend>
            <RadioGroup name="delivery" required>
              <Field orientation="horizontal">
                <RadioGroupItem id="form-courier" value="courier" />
                <FieldLabel className="font-normal" htmlFor="form-courier">
                  Courier
                </FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <RadioGroupItem id="form-pickup" value="pickup" />
                <FieldLabel className="font-normal" htmlFor="form-pickup">
                  Store pickup
                </FieldLabel>
              </Field>
            </RadioGroup>
          </FieldSet>
          <Button type="submit">Continue</Button>
          {submitted && <FieldDescription role="status">Selected delivery: {submitted}</FieldDescription>}
        </FieldGroup>
      </form>
    );
  }
});

InForm.test("The form is not submitted until a radio is checked", async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("radiogroup")).toBeRequired();
  await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
  await expect(canvas.queryByRole("status")).not.toBeInTheDocument();
});

InForm.test("The form submits the value of the checked radio", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("radio", { name: "Store pickup" }));
  await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
  await expect(await canvas.findByRole("status")).toHaveTextContent("Selected delivery: pickup");
});

InForm.test("Space checks the focused radio and Enter does not", async ({ canvas, userEvent }) => {
  const courier = canvas.getByRole("radio", { name: "Courier" });
  await userEvent.tab();
  await expect(courier).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect(courier).not.toBeChecked();
  await userEvent.keyboard(" ");
  await expect(courier).toBeChecked();
});

InForm.test("Tab leaves the group after one radio", async ({ canvas, userEvent }) => {
  await userEvent.tab();
  await expect(canvas.getByRole("radio", { name: "Courier" })).toHaveFocus();
  await userEvent.tab();
  await expect(canvas.getByRole("button", { name: "Continue" })).toHaveFocus();
});

export const Invalid = meta.story({
  render: () => (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label">Notification Preferences</FieldLegend>
      <FieldDescription>Choose how you want to receive notifications.</FieldDescription>
      <RadioGroup aria-describedby="invalid-error" defaultValue="email">
        <Field data-invalid orientation="horizontal">
          <RadioGroupItem aria-invalid id="invalid-email" value="email" />
          <FieldLabel className="font-normal" htmlFor="invalid-email">
            Email only
          </FieldLabel>
        </Field>
        <Field data-invalid orientation="horizontal">
          <RadioGroupItem aria-invalid id="invalid-sms" value="sms" />
          <FieldLabel className="font-normal" htmlFor="invalid-sms">
            SMS only
          </FieldLabel>
        </Field>
        <Field data-invalid orientation="horizontal">
          <RadioGroupItem aria-invalid id="invalid-both" value="both" />
          <FieldLabel className="font-normal" htmlFor="invalid-both">
            Both Email & SMS
          </FieldLabel>
        </Field>
      </RadioGroup>
      <FieldError id="invalid-error">Email notifications are not available for this account.</FieldError>
    </FieldSet>
  )
});

Invalid.test("Shows the error ring on every radio", async ({ canvas }) => {
  for (const radio of canvas.getAllByRole("radio")) {
    await expect(radio).toBeInvalid();
    await expect(getComputedStyle(radio).boxShadow).toContain("3px");
  }
});

Invalid.test("The group is described by its error message", async ({ canvas }) => {
  await expect(canvas.getByRole("radiogroup")).toHaveAccessibleDescription(
    "Email notifications are not available for this account."
  );
});

export const Disabled = meta.story({
  render: () => (
    <RadioGroup aria-label="Options" className="w-fit" defaultValue="option2">
      <Field data-disabled orientation="horizontal">
        <RadioGroupItem disabled id="disabled-1" value="option1" />
        <FieldLabel className="font-normal" htmlFor="disabled-1">
          Disabled
        </FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem id="disabled-2" value="option2" />
        <FieldLabel className="font-normal" htmlFor="disabled-2">
          Option 2
        </FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem id="disabled-3" value="option3" />
        <FieldLabel className="font-normal" htmlFor="disabled-3">
          Option 3
        </FieldLabel>
      </Field>
    </RadioGroup>
  )
});

Disabled.test("Arrow keys skip the disabled radio", async ({ canvas, userEvent }) => {
  const [disabled, second, third] = canvas.getAllByRole("radio");
  await expect(disabled).toBeDisabled();

  await userEvent.click(third);
  await userEvent.keyboard("{ArrowDown>}");
  await waitFor(() => expect(second).toBeChecked());
  await userEvent.keyboard("{/ArrowDown}");
  await expect(disabled).not.toBeChecked();
});

export const DisabledGroup = meta.story({
  args: { defaultValue: "standard", disabled: true },
  render(args) {
    return (
      <RadioGroup {...args} aria-label="Support level">
        <div className="flex items-center gap-2">
          <RadioGroupItem id="disabled-group-standard" value="standard" />
          <Label htmlFor="disabled-group-standard">Standard support</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem id="disabled-group-priority" value="priority" />
          <Label htmlFor="disabled-group-priority">Priority support</Label>
        </div>
      </RadioGroup>
    );
  }
});

DisabledGroup.test("Every radio is disabled and the group keeps its value", async ({ canvas }) => {
  const [standard, priority] = canvas.getAllByRole("radio");
  await expect(standard).toBeDisabled();
  await expect(standard).toBeChecked();
  await expect(priority).toBeDisabled();
});

DisabledGroup.test("Labels next to disabled radios are dimmed", async ({ canvas }) => {
  await expect(getComputedStyle(canvas.getByText("Standard support")).opacity).toBe("0.5");
  await expect(getComputedStyle(canvas.getByText("Priority support")).opacity).toBe("0.5");
});

export const RightToLeft = meta.story({
  render: () => (
    <RadioGroup aria-label="الكثافة" className="w-fit" defaultValue="comfortable" dir="rtl" lang="ar">
      <Field orientation="horizontal">
        <RadioGroupItem dir="rtl" id="r1-rtl" value="default" />
        <FieldContent>
          <FieldLabel dir="rtl" htmlFor="r1-rtl">
            افتراضي
          </FieldLabel>
          <FieldDescription dir="rtl">تباعد قياسي لمعظم حالات الاستخدام.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem dir="rtl" id="r2-rtl" value="comfortable" />
        <FieldContent>
          <FieldLabel dir="rtl" htmlFor="r2-rtl">
            مريح
          </FieldLabel>
          <FieldDescription dir="rtl">مساحة أكبر بين العناصر.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem dir="rtl" id="r3-rtl" value="compact" />
        <FieldContent>
          <FieldLabel dir="rtl" htmlFor="r3-rtl">
            مضغوط
          </FieldLabel>
          <FieldDescription dir="rtl">تباعد أدنى للتخطيطات الكثيفة.</FieldDescription>
        </FieldContent>
      </Field>
    </RadioGroup>
  )
});

RightToLeft.test("Arrow Left checks the next radio", async ({ canvas, userEvent }) => {
  const [, , third] = canvas.getAllByRole("radio");
  await userEvent.tab();
  await userEvent.keyboard("{ArrowLeft>}");
  await waitFor(() => expect(third).toBeChecked());
  await userEvent.keyboard("{/ArrowLeft}");
});
