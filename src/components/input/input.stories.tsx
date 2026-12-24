import { InfoIcon } from "lucide-react";
import * as React from "react";

import { expect, fn } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  Badge,
  Button,
  ButtonGroup,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  Select,
  SelectContent,
  SelectItem
} from "~/components";

import { Input } from "./index";

const meta = preview.meta({
  args: {
    onChange: fn()
  },
  argTypes: {
    disabled: { control: "boolean" },
    invalid: { control: "boolean" },
    placeholder: { control: "text" },
    readOnly: { control: "boolean" },
    required: { control: "boolean" },
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "search", "tel", "url", "date", "time", "file"]
    }
  },
  component: Input,
  decorators: [(story) => <div className="max-w-lg">{story()}</div>],
  tags: ["new", "!autodocs"],
  title: "Components/Input"
});

export const Playground = meta.story({
  args: {
    disabled: false,
    invalid: false,
    placeholder: "sk-...",
    readOnly: false,
    required: false,
    type: "password"
  },
  render(args) {
    return (
      <Field>
        <FieldLabel htmlFor="input-demo-api-key">API Key</FieldLabel>
        <Input {...args} id="input-demo-api-key" />
        <FieldDescription>Your API key is encrypted and stored securely.</FieldDescription>
      </Field>
    );
  }
});

Playground.test("Typing fills the input and calls onChange", async ({ args, canvas, userEvent }) => {
  const input = canvas.getByLabelText("API Key");
  await userEvent.type(input, "sk-123");
  await expect(input).toHaveValue("sk-123");
  await expect(args.onChange).toHaveBeenCalledTimes("sk-123".length);
});

Playground.test("Tab moves focus in and out", async ({ canvas, userEvent }) => {
  const input = canvas.getByLabelText("API Key");

  await userEvent.tab();
  await expect(input).toHaveFocus();

  await userEvent.tab();
  await expect(input).not.toHaveFocus();
});

Playground.test("Is not announced as invalid by default", async ({ canvas }) => {
  await expect(canvas.getByLabelText("API Key")).toHaveAttribute("aria-invalid", "false");
});

export const InField = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="input-field-username">Username</FieldLabel>
      <Input id="input-field-username" placeholder="Enter your username" type="text" />
      <FieldDescription>Choose a unique username for your account.</FieldDescription>
    </Field>
  )
});

InField.test("Clicking the label focuses the input", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByText("Username"));
  await expect(canvas.getByRole("textbox", { name: "Username" })).toHaveFocus();
});

export const InFieldGroup = meta.story({
  render: () => (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="fieldgroup-name">Name</FieldLabel>
        <Input id="fieldgroup-name" placeholder="Jordan Lee" />
      </Field>
      <Field>
        <FieldLabel htmlFor="fieldgroup-email">Email</FieldLabel>
        <Input id="fieldgroup-email" placeholder="name@example.com" type="email" />
        <FieldDescription>We&apos;ll send updates to this address.</FieldDescription>
      </Field>
      <Field orientation="horizontal">
        <Button type="reset" variant="outline">
          Reset
        </Button>
        <Button type="submit">Submit</Button>
      </Field>
    </FieldGroup>
  )
});

export const Disabled = meta.story({
  render: () => (
    <Field data-disabled>
      <FieldLabel htmlFor="input-demo-disabled">Email</FieldLabel>
      <Input disabled id="input-demo-disabled" placeholder="Email" type="email" />
      <FieldDescription>This field is currently disabled.</FieldDescription>
    </Field>
  )
});

Disabled.test("Is disabled and skipped by Tab", async ({ canvas, userEvent }) => {
  const input = canvas.getByRole("textbox", { name: "Email" });
  await expect(input).toBeDisabled();
  await userEvent.tab();
  await expect(input).not.toHaveFocus();
});

export const Invalid = meta.story({
  render: () => (
    <Field data-invalid>
      <FieldLabel htmlFor="input-invalid">Email</FieldLabel>
      <Input
        aria-describedby="input-invalid-error"
        defaultValue="jordan@"
        id="input-invalid"
        invalid
        placeholder="name@example.com"
      />
      <FieldError id="input-invalid-error">Enter a complete email address.</FieldError>
    </Field>
  )
});

Invalid.test("Is announced as invalid with its error message", async ({ canvas }) => {
  const input = canvas.getByRole("textbox", { name: "Email" });
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(input).toHaveAccessibleDescription("Enter a complete email address.");
});

Invalid.test("Shows the error ring", async ({ canvas }) => {
  await expect(getComputedStyle(canvas.getByRole("textbox")).boxShadow).toContain("3px");
});

export const File = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="picture">Picture</FieldLabel>
      <Input id="picture" type="file" />
      <FieldDescription>Select a picture to upload.</FieldDescription>
    </Field>
  )
});

File.test("Takes the picked file", async ({ canvas, userEvent }) => {
  const input = canvas.getByLabelText<HTMLInputElement>("Picture");
  const picture = new globalThis.File(["pixels"], "avatar.png", { type: "image/png" });
  await userEvent.upload(input, picture);
  await expect(input.files?.[0]?.name).toBe(picture.name);
});

export const Inline = meta.story({
  render: () => (
    <Field orientation="horizontal">
      <Input aria-label="Search" placeholder="Search..." type="search" />
      <Button>Search</Button>
    </Field>
  )
});

export const Grid = meta.story({
  render: () => (
    <FieldGroup className="grid max-w-sm grid-cols-2">
      <Field>
        <FieldLabel htmlFor="first-name">First Name</FieldLabel>
        <Input id="first-name" placeholder="Jordan" />
      </Field>
      <Field>
        <FieldLabel htmlFor="last-name">Last Name</FieldLabel>
        <Input id="last-name" placeholder="Lee" />
      </Field>
    </FieldGroup>
  )
});

export const Required = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="input-required">
        Required Field <span className="text-error">*</span>
      </FieldLabel>
      <Input id="input-required" placeholder="This field is required" required />
      <FieldDescription>This field must be filled out.</FieldDescription>
    </Field>
  )
});

Required.test("Is announced as required", async ({ canvas }) => {
  await expect(canvas.getByRole("textbox")).toBeRequired();
});

export const ReadOnly = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="input-read-only">Account ID</FieldLabel>
      <Input defaultValue="acme-4821" id="input-read-only" readOnly />
      <FieldDescription>You need this ID when you contact support.</FieldDescription>
    </Field>
  )
});

ReadOnly.test("Takes focus but keeps its text", async ({ canvas, userEvent }) => {
  const input = canvas.getByRole("textbox", { name: "Account ID" });
  await userEvent.type(input, "99");
  await expect(input).toHaveFocus();
  await expect(input).toHaveValue("acme-4821");
});

export const WithBadge = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="input-badge">
        Webhook URL{" "}
        <Badge className="ml-auto" variant="secondary">
          Beta
        </Badge>
      </FieldLabel>
      <Input id="input-badge" placeholder="https://api.example.com/webhook" type="url" />
    </Field>
  )
});

export const InInputGroup = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="input-group-url">Website URL</FieldLabel>
      <InputGroup>
        <InputGroupInput id="input-group-url" placeholder="example.com" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InfoIcon />
        </InputGroupAddon>
      </InputGroup>
    </Field>
  )
});

export const InButtonGroup = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="input-button-group">Search</FieldLabel>
      <ButtonGroup>
        <Input id="input-button-group" placeholder="Type to search..." />
        <Button variant="outline">Search</Button>
      </ButtonGroup>
    </Field>
  )
});

export const Form = meta.story({
  render: function InputForm() {
    const [savedName, setSavedName] = React.useState<string>();

    return (
      <form
        className="w-full max-w-sm"
        onSubmit={(event) => {
          event.preventDefault();
          setSavedName(String(new FormData(event.currentTarget).get("name")));
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="form-name">Name</FieldLabel>
            <Input id="form-name" name="name" placeholder="Evil Rabbit" required type="text" />
          </Field>
          <Field>
            <FieldLabel htmlFor="form-email">Email</FieldLabel>
            <Input id="form-email" name="email" placeholder="john@example.com" type="email" />
            <FieldDescription>We&apos;ll never share your email with anyone.</FieldDescription>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="form-phone">Phone</FieldLabel>
              <Input id="form-phone" name="phone" placeholder="+1 (555) 123-4567" type="tel" />
            </Field>
            <Field>
              <FieldLabel htmlFor="form-country">Country</FieldLabel>
              <Select defaultValue="us" id="form-country" name="country">
                <SelectContent>
                  <SelectItem value="us">United States</SelectItem>
                  <SelectItem value="uk">United Kingdom</SelectItem>
                  <SelectItem value="ca">Canada</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor="form-address">Address</FieldLabel>
            <Input id="form-address" name="address" placeholder="123 Main St" type="text" />
          </Field>
          <Field orientation="horizontal">
            <Button type="button" variant="outline">
              Cancel
            </Button>
            <Button type="submit">Submit</Button>
          </Field>
          {savedName && <p role="status">Saved {savedName}.</p>}
        </FieldGroup>
      </form>
    );
  }
});

Form.test("Enter in an input submits the form", async ({ canvas, userEvent }) => {
  await userEvent.type(canvas.getByRole("textbox", { name: "Name" }), "Jordan Lee{enter}");
  await expect(await canvas.findByRole("status")).toHaveTextContent("Saved Jordan Lee.");
});

Form.test("An empty required input blocks the submit", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Submit" }));
  await expect(canvas.getByRole("textbox", { name: "Name" })).toHaveFocus();
  await expect(canvas.queryByRole("status")).not.toBeInTheDocument();
});

export const RightToLeft = meta.story({
  render: () => (
    <Field dir="rtl" lang="ar">
      <FieldLabel dir="rtl" htmlFor="input-rtl-api-key">
        مفتاح API
      </FieldLabel>
      <Input dir="rtl" id="input-rtl-api-key" placeholder="sk-..." type="password" />
      <FieldDescription dir="rtl">مفتاح API الخاص بك مشفر ومخزن بأمان.</FieldDescription>
    </Field>
  )
});
