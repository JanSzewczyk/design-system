import * as React from "react";

import { expect, fn } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button, Field, FieldDescription, FieldError, FieldLabel } from "~/components";

import { Textarea } from "./index";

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
    rows: { control: "number" }
  },
  component: Textarea,
  tags: ["new", "!autodocs"],
  title: "Components/Textarea"
});

export const Playground = meta.story({
  args: {
    "aria-label": "Message",
    disabled: false,
    invalid: false,
    placeholder: "Type your message here.",
    readOnly: false,
    required: false
  },
  render(args) {
    return <Textarea {...args} />;
  }
});

Playground.test("Typing fills the textarea and Enter starts a new line", async ({ args, canvas, userEvent }) => {
  const textarea = canvas.getByRole("textbox", { name: "Message" });
  await userEvent.type(textarea, "First line{enter}Second line");
  await expect(textarea).toHaveValue("First line\nSecond line");
  await expect(args.onChange).toHaveBeenCalled();
});

Playground.test("Tab moves focus in and out and does not insert a tab", async ({ canvas, userEvent }) => {
  const textarea = canvas.getByRole("textbox");

  await userEvent.tab();
  await expect(textarea).toHaveFocus();

  await userEvent.tab();
  await expect(textarea).not.toHaveFocus();
  await expect(textarea).toHaveValue("");
});

Playground.test("Is not announced as invalid by default", async ({ canvas }) => {
  await expect(canvas.getByRole("textbox")).toBeValid();
});

export const InField = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="textarea-message">Message</FieldLabel>
      <FieldDescription>Enter your message below.</FieldDescription>
      <Textarea id="textarea-message" placeholder="Type your message here." />
    </Field>
  )
});

InField.test("Clicking the label focuses the textarea", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByText("Message"));
  await expect(canvas.getByRole("textbox", { name: "Message" })).toHaveFocus();
});

export const Disabled = meta.story({
  render: () => (
    <Field data-disabled>
      <FieldLabel htmlFor="textarea-disabled">Message</FieldLabel>
      <Textarea disabled id="textarea-disabled" placeholder="Type your message here." />
    </Field>
  )
});

Disabled.test("Is disabled and skipped by Tab", async ({ canvas, userEvent }) => {
  const textarea = canvas.getByRole("textbox");
  await expect(textarea).toBeDisabled();
  await userEvent.tab();
  await expect(textarea).not.toHaveFocus();
});

export const Invalid = meta.story({
  render: () => (
    <Field data-invalid>
      <FieldLabel htmlFor="textarea-invalid">Message</FieldLabel>
      <Textarea
        aria-describedby="textarea-invalid-error"
        id="textarea-invalid"
        invalid
        placeholder="Type your message here."
      />
      <FieldError id="textarea-invalid-error">Please enter a valid message.</FieldError>
    </Field>
  )
});

Invalid.test("Is announced as invalid with its error message", async ({ canvas }) => {
  const textarea = canvas.getByRole("textbox");
  await expect(textarea).toBeInvalid();
  await expect(textarea).toHaveAccessibleDescription("Please enter a valid message.");
});

Invalid.test("Shows the error ring", async ({ canvas }) => {
  await expect(getComputedStyle(canvas.getByRole("textbox")).boxShadow).toContain("3px");
});

export const ReadOnly = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="textarea-read-only">Delivery note</FieldLabel>
      <Textarea defaultValue="Leave the parcel with the neighbour at number 12." id="textarea-read-only" readOnly />
      <FieldDescription>The order has shipped, so the note can no longer be changed.</FieldDescription>
    </Field>
  )
});

ReadOnly.test("Takes focus but keeps its text", async ({ canvas, userEvent }) => {
  const textarea = canvas.getByRole("textbox");
  await userEvent.type(textarea, "Ring the bell.");
  await expect(textarea).toHaveFocus();
  await expect(textarea).toHaveValue("Leave the parcel with the neighbour at number 12.");
});

const BIO_LIMIT = 80;

export const CharacterLimit = meta.story({
  render: function TextareaWithCharacterLimit() {
    const [bio, setBio] = React.useState("Front-end developer.");

    return (
      <Field>
        <FieldLabel htmlFor="textarea-bio">Bio</FieldLabel>
        <Textarea
          aria-describedby="textarea-bio-count"
          id="textarea-bio"
          maxLength={BIO_LIMIT}
          onChange={(event) => setBio(event.target.value)}
          value={bio}
        />
        <FieldDescription id="textarea-bio-count">
          {BIO_LIMIT - bio.length} of {BIO_LIMIT} characters left
        </FieldDescription>
      </Field>
    );
  }
});

CharacterLimit.test("The count follows the text", async ({ canvas, userEvent }) => {
  const textarea = canvas.getByRole("textbox", { name: "Bio" });
  await userEvent.clear(textarea);
  await expect(canvas.getByText("80 of 80 characters left")).toBeVisible();
  await userEvent.type(textarea, "Designer");
  await expect(canvas.getByText("72 of 80 characters left")).toBeVisible();
});

CharacterLimit.test("Text past the limit is cut off", async ({ canvas, userEvent }) => {
  const textarea = canvas.getByRole("textbox", { name: "Bio" });
  await userEvent.clear(textarea);
  await userEvent.click(textarea);
  await userEvent.paste("a".repeat(BIO_LIMIT + 5));
  await expect(textarea).toHaveValue("a".repeat(BIO_LIMIT));
  await expect(canvas.getByText("0 of 80 characters left")).toBeVisible();
});

export const MaxHeight = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="textarea-release-notes">Release notes</FieldLabel>
      <Textarea className="max-h-32" id="textarea-release-notes" placeholder="List what changed." />
    </Field>
  )
});

MaxHeight.test("Grows with its text, then scrolls", async ({ canvas, userEvent }) => {
  const textarea = canvas.getByRole("textbox");
  const emptyHeight = textarea.offsetHeight;

  await userEvent.click(textarea);
  await userEvent.paste("Line\n".repeat(4));
  await expect(textarea.offsetHeight).toBeGreaterThan(emptyHeight);
  await expect(textarea.offsetHeight).toBeLessThan(128);

  await userEvent.paste("Line\n".repeat(20));
  await expect(textarea.offsetHeight).toBe(128);
  await expect(textarea.scrollHeight).toBeGreaterThan(textarea.clientHeight);
});

export const WithButton = meta.story({
  render: () => (
    <div className="grid w-full gap-2">
      <Textarea aria-label="Message" placeholder="Type your message here." />
      <Button>Send message</Button>
    </div>
  )
});

export const RightToLeft = meta.story({
  render: () => (
    <Field className="w-full max-w-xs" dir="rtl" lang="ar">
      <FieldLabel dir="rtl" htmlFor="textarea-feedback">
        التعليقات
      </FieldLabel>
      <Textarea dir="rtl" id="textarea-feedback" placeholder="تعليقاتك تساعدنا على التحسين..." rows={4} />
      <FieldDescription dir="rtl">شاركنا أفكارك حول خدمتنا.</FieldDescription>
    </Field>
  )
});
