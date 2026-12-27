import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { toast } from "~/components";

import { BugReportForm } from "./bug-report-form";
import { EmailListForm } from "./email-list-form";
import { PreferencesForm } from "./preferences-form";

const onBugReport = fn(() => {
  toast.success("Bug report sent");
});
const onPreferences = fn(() => {
  toast.success("Preferences saved");
});
const onEmails = fn(() => {
  toast.success("Emails saved");
});

const meta = preview.meta({
  args: { onSubmit: onBugReport },
  beforeEach: () => {
    onBugReport.mockClear();
    onPreferences.mockClear();
    onEmails.mockClear();
  },
  component: BugReportForm,
  title: "Patterns/React Hook Form"
});

export const Playground = meta.story({});

Playground.test("Shows errors and focuses the first invalid field", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Submit" }));

  const title = canvas.getByRole("textbox", { name: "Bug title" });
  await waitFor(() => expect(title).toHaveFocus());
  await expect(title).toHaveAttribute("aria-invalid", "true");
  await expect(title).toHaveAccessibleDescription("Bug title must be at least 5 characters.");
  await expect(canvas.getByText("Description must be at least 20 characters.")).toBeVisible();
  await expect(onBugReport).not.toHaveBeenCalled();
});

Playground.test("Submits the validated values", async ({ canvas, userEvent }) => {
  await userEvent.type(canvas.getByRole("textbox", { name: "Bug title" }), "Login fails");
  await userEvent.type(canvas.getByRole("textbox", { name: "Description" }), "The login button does nothing.");
  await userEvent.click(canvas.getByRole("button", { name: "Submit" }));

  await waitFor(() =>
    expect(onBugReport).toHaveBeenCalledWith({ description: "The login button does nothing.", title: "Login fails" })
  );
});

Playground.test("Reset restores the default values", async ({ canvas, userEvent }) => {
  const title = canvas.getByRole("textbox", { name: "Bug title" });
  await userEvent.type(title, "Login fails");
  await userEvent.click(canvas.getByRole("button", { name: "Reset" }));

  await expect(title).toHaveValue("");
});

export const ServerError = meta.story({
  args: { onSubmit: fn(() => Promise.reject(new Error("Network error"))) }
});

ServerError.test("Shows the error of a rejected submit", async ({ canvas, userEvent }) => {
  await userEvent.type(canvas.getByRole("textbox", { name: "Bug title" }), "Login fails");
  await userEvent.type(canvas.getByRole("textbox", { name: "Description" }), "The login button does nothing.");
  await userEvent.click(canvas.getByRole("button", { name: "Submit" }));

  await expect(await canvas.findByText("The report was not sent. Try again.")).toBeVisible();
});

export const ChoiceControls = meta.story({
  render: () => <PreferencesForm onSubmit={onPreferences} />
});

ChoiceControls.test("Focuses the first invalid choice control", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Save preferences" }));

  const basic = canvas.getByRole("radio", { name: /basic/i });
  await waitFor(() => expect(basic).toHaveFocus());
  await expect(basic).toHaveAttribute("aria-invalid", "true");
  await expect(canvas.getByText("Select a billing period.")).toBeVisible();
  await expect(canvas.getByText("Enable multi-factor authentication to continue.")).toBeVisible();
  await expect(onPreferences).not.toHaveBeenCalled();
});

ChoiceControls.test("Validates a select after focus leaves it", async ({ canvas, userEvent, step }) => {
  const trigger = canvas.getByRole("combobox", { name: "Billing period" });

  await step("Opening the list shows no error", async () => {
    await userEvent.click(trigger);
    await expect(await screen.findByRole("listbox")).toBeInTheDocument();
    await expect(canvas.queryByText("Select a billing period.")).not.toBeInTheDocument();
  });

  await step("Leaving it empty shows the error", async () => {
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.tab();
    await expect(await canvas.findByText("Select a billing period.")).toBeVisible();
  });
});

ChoiceControls.test("Validates the checkboxes after focus leaves the group", async ({ canvas, userEvent, step }) => {
  const analytics = canvas.getByRole("checkbox", { name: "Analytics" });

  await step("Moving inside the group shows no error", async () => {
    analytics.focus();
    await userEvent.tab();
    await expect(canvas.getByRole("checkbox", { name: "Backup" })).toHaveFocus();
    await expect(canvas.queryByText("Select at least one add-on.")).not.toBeInTheDocument();
  });

  await step("Leaving it empty shows the error", async () => {
    await userEvent.tab();
    await userEvent.tab();
    await expect(await canvas.findByText("Select at least one add-on.")).toBeVisible();
  });
});

ChoiceControls.test("Submits the chosen values", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("radio", { name: /pro/i }));
  await userEvent.click(canvas.getByRole("combobox", { name: "Billing period" }));
  await userEvent.click(await screen.findByRole("option", { name: "Yearly" }));
  // The page is hidden from the accessibility tree until the list has closed.
  await userEvent.click(await canvas.findByRole("checkbox", { name: "Backup" }));
  await userEvent.click(canvas.getByRole("switch", { name: "Multi-factor authentication" }));
  await userEvent.click(canvas.getByRole("button", { name: "Save preferences" }));

  await waitFor(() =>
    expect(onPreferences).toHaveBeenCalledWith({
      addons: ["backup"],
      billingPeriod: "yearly",
      plan: "pro",
      twoFactor: true
    })
  );
});

ChoiceControls.test("Limits the number of add-ons", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("checkbox", { name: "Analytics" }));
  await userEvent.click(canvas.getByRole("checkbox", { name: "Backup" }));
  await userEvent.click(canvas.getByRole("checkbox", { name: "Priority support" }));
  await userEvent.click(canvas.getByRole("button", { name: "Save preferences" }));

  await expect(await canvas.findByText("Select up to 2 add-ons.")).toBeVisible();
});

export const ArrayFields = meta.story({
  render: () => <EmailListForm onSubmit={onEmails} />
});

ArrayFields.test("Adds and removes fields up to the limit", async ({ canvas, userEvent, step }) => {
  const add = canvas.getByRole("button", { name: "Add email address" });

  await step("Add up to five", async () => {
    for (let count = 1; count < 5; count++) await userEvent.click(add);
    await expect(canvas.getAllByRole("textbox")).toHaveLength(5);
    await expect(add).toBeDisabled();
  });

  await step("Remove one", async () => {
    await userEvent.click(canvas.getByRole("button", { name: "Remove email 5" }));
    await expect(canvas.getAllByRole("textbox")).toHaveLength(4);
    await expect(add).toBeEnabled();
  });
});

ArrayFields.test("Validates and submits every item", async ({ canvas, userEvent, step }) => {
  const email = canvas.getByRole("textbox", { name: "Email 1" });

  await step("Invalid address", async () => {
    await userEvent.type(email, "jan");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(await canvas.findByText("Enter a valid email address.")).toBeVisible();
    await expect(onEmails).not.toHaveBeenCalled();
  });

  await step("Valid address", async () => {
    await userEvent.type(email, "@example.com");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(onEmails).toHaveBeenCalledWith({ emails: [{ address: "jan@example.com" }] }));
  });
});
