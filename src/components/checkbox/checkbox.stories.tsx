import * as React from "react";

import { expect, fn } from "storybook/test";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "~/components";

import { Checkbox } from "./index";

const meta = preview.meta({
  args: {
    onCheckedChange: fn()
  },
  argTypes: {
    asChild: { control: false },
    checked: { control: "inline-radio", options: [undefined, true, false, "indeterminate"] },
    defaultChecked: { control: "boolean" },
    disabled: { control: "boolean" },
    form: { control: "text" },
    name: { control: "text" },
    required: { control: "boolean" },
    value: { control: "text" }
  },
  component: Checkbox,
  tags: ["new", "!autodocs"],
  title: "Components/Checkbox"
});

export const Playground = meta.story({
  args: {
    defaultChecked: false,
    disabled: false,
    name: "terms",
    required: false,
    value: "accepted"
  },
  render(args) {
    return (
      <FieldGroup className="mx-auto w-56">
        <Field data-disabled={args.disabled} orientation="horizontal">
          <Checkbox {...args} id="playground-terms" />
          <FieldLabel htmlFor="playground-terms">Accept terms and conditions</FieldLabel>
        </Field>
      </FieldGroup>
    );
  }
});

Playground.test("Clicking toggles the checkbox and reports the new state", async ({ args, canvas, userEvent }) => {
  const checkbox = canvas.getByRole("checkbox", { name: "Accept terms and conditions" });
  await expect(checkbox).not.toBeChecked();

  await userEvent.click(checkbox);
  await expect(checkbox).toBeChecked();
  await expect(checkbox).toHaveAttribute("data-state", "checked");
  await expect(args.onCheckedChange).toHaveBeenLastCalledWith(true);

  await userEvent.click(checkbox);
  await expect(checkbox).not.toBeChecked();
  await expect(checkbox).toHaveAttribute("data-state", "unchecked");
  await expect(args.onCheckedChange).toHaveBeenLastCalledWith(false);
});

Playground.test("Clicking the label toggles the checkbox", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByText("Accept terms and conditions"));
  await expect(canvas.getByRole("checkbox")).toBeChecked();
});

Playground.test("Enter does not toggle the checkbox", async ({ canvas, userEvent }) => {
  const checkbox = canvas.getByRole("checkbox");
  await userEvent.tab();
  await expect(checkbox).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect(checkbox).not.toBeChecked();
});

Playground.test("The clickable area extends past the box", async ({ canvas }) => {
  const checkbox = canvas.getByRole("checkbox");
  const { left, top, height } = checkbox.getBoundingClientRect();
  await expect(document.elementFromPoint(left - 10, top + height / 2)).toBe(checkbox);
});

export const Checked = meta.story({
  args: { defaultChecked: true },
  render(args) {
    return (
      <Field className="mx-auto w-56" orientation="horizontal">
        <Checkbox {...args} id="checked-updates" name="updates" />
        <FieldLabel htmlFor="checked-updates">Install updates automatically</FieldLabel>
      </Field>
    );
  }
});

Checked.test("Starts checked", async ({ canvas }) => {
  await expect(canvas.getByRole("checkbox")).toBeChecked();
});

export const Description = meta.story({
  render: () => (
    <FieldGroup className="mx-auto w-72">
      <Field orientation="horizontal">
        <Checkbox defaultChecked id="description-terms" name="description-terms" />
        <FieldContent>
          <FieldLabel htmlFor="description-terms">Accept terms and conditions</FieldLabel>
          <FieldDescription>By clicking this checkbox, you agree to the terms and conditions.</FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  )
});

export const Controlled = meta.story({
  render: function ControlledCheckbox() {
    const [checked, setChecked] = React.useState(false);

    return (
      <Field className="mx-auto w-72" orientation="horizontal">
        <Checkbox
          checked={checked}
          id="controlled-newsletter"
          onCheckedChange={(value) => setChecked(value === true)}
        />
        <FieldContent>
          <FieldLabel htmlFor="controlled-newsletter">Subscribe to the newsletter</FieldLabel>
          <FieldDescription>
            {checked ? "You will get one email a week." : "You will not get any emails."}
          </FieldDescription>
        </FieldContent>
      </Field>
    );
  }
});

Controlled.test("The text next to the checkbox follows its state", async ({ canvas, userEvent }) => {
  const checkbox = canvas.getByRole("checkbox");
  await expect(canvas.getByText("You will not get any emails.")).toBeVisible();

  await userEvent.click(checkbox);
  await expect(checkbox).toBeChecked();
  await expect(canvas.getByText("You will get one email a week.")).toBeVisible();

  await userEvent.click(checkbox);
  await expect(checkbox).not.toBeChecked();
  await expect(canvas.getByText("You will not get any emails.")).toBeVisible();
});

const desktopItems = [
  { defaultChecked: true, id: "group-hard-disks", label: "Hard disks" },
  { defaultChecked: true, id: "group-external-disks", label: "External disks" },
  { defaultChecked: false, id: "group-cds-dvds", label: "CDs, DVDs, and iPods" },
  { defaultChecked: false, id: "group-connected-servers", label: "Connected servers" }
];

export const Group = meta.story({
  render: () => (
    <FieldSet>
      <FieldLegend variant="label">Show these items on the desktop:</FieldLegend>
      <FieldDescription>Select the items you want to show on the desktop.</FieldDescription>
      <FieldGroup className="gap-3">
        {desktopItems.map(({ defaultChecked, id, label }) => (
          <Field key={id} orientation="horizontal">
            <Checkbox defaultChecked={defaultChecked} id={id} name={id} />
            <FieldLabel className="font-normal" htmlFor={id}>
              {label}
            </FieldLabel>
          </Field>
        ))}
      </FieldGroup>
    </FieldSet>
  )
});

Group.test("Toggling one checkbox leaves the others alone", async ({ canvas, userEvent }) => {
  const [hardDisks, externalDisks, cds, servers] = canvas.getAllByRole("checkbox");
  await userEvent.click(cds);
  await expect(cds).toBeChecked();
  await expect(hardDisks).toBeChecked();
  await expect(externalDisks).toBeChecked();
  await expect(servers).not.toBeChecked();
});

Group.test("Tab moves between the checkboxes and Space toggles the focused one", async ({ canvas, userEvent }) => {
  const [hardDisks, externalDisks] = canvas.getAllByRole("checkbox");

  await userEvent.tab();
  await expect(hardDisks).toHaveFocus();
  await userEvent.keyboard(" ");
  await expect(hardDisks).not.toBeChecked();
  await userEvent.keyboard(" ");
  await expect(hardDisks).toBeChecked();

  await userEvent.tab();
  await expect(externalDisks).toHaveFocus();
  await userEvent.keyboard(" ");
  await expect(externalDisks).not.toBeChecked();
});

const channels = [
  { id: "email", label: "Email" },
  { id: "push", label: "Push notifications" },
  { id: "sms", label: "Text messages" }
];

export const Indeterminate = meta.story({
  render: function IndeterminateCheckbox() {
    const [selected, setSelected] = React.useState<string[]>(["email"]);

    const allSelected = selected.length === channels.length;

    return (
      <FieldSet className="mx-auto w-56">
        <FieldLegend variant="label">Notify me by</FieldLegend>
        <FieldGroup className="gap-3">
          <Field orientation="horizontal">
            <Checkbox
              checked={selected.length > 0 && !allSelected ? "indeterminate" : allSelected}
              id="indeterminate-all"
              onCheckedChange={(checked) => setSelected(checked ? channels.map(({ id }) => id) : [])}
            />
            <FieldLabel htmlFor="indeterminate-all">All channels</FieldLabel>
          </Field>
          <FieldGroup className="gap-3 pl-6">
            {channels.map(({ id, label }) => (
              <Field key={id} orientation="horizontal">
                <Checkbox
                  checked={selected.includes(id)}
                  id={`indeterminate-${id}`}
                  onCheckedChange={(checked) =>
                    setSelected((current) => (checked ? [...current, id] : current.filter((item) => item !== id)))
                  }
                />
                <FieldLabel className="font-normal" htmlFor={`indeterminate-${id}`}>
                  {label}
                </FieldLabel>
              </Field>
            ))}
          </FieldGroup>
        </FieldGroup>
      </FieldSet>
    );
  }
});

Indeterminate.test("The parent is mixed while only some children are checked", async ({ canvas, userEvent }) => {
  const [all, , push, text] = canvas.getAllByRole("checkbox");
  await expect(all).toBePartiallyChecked();
  await expect(all).toHaveAttribute("data-state", "indeterminate");

  await userEvent.click(push);
  await userEvent.click(text);
  await expect(all).toBeChecked();
});

Indeterminate.test("The parent checks and clears every child", async ({ canvas, userEvent }) => {
  const [all, ...children] = canvas.getAllByRole("checkbox");

  await userEvent.click(all);
  for (const child of children) {
    await expect(child).toBeChecked();
  }

  await userEvent.click(all);
  await expect(all).not.toBeChecked();
  for (const child of children) {
    await expect(child).not.toBeChecked();
  }
});

export const ChoiceCard = meta.story({
  render: () => (
    <FieldGroup className="mx-auto max-w-sm">
      <FieldLabel>
        <Field orientation="horizontal">
          <Checkbox id="choice-card-notifications" name="choice-card-notifications" />
          <FieldContent>
            <FieldTitle>Enable notifications</FieldTitle>
            <FieldDescription>You can enable or disable notifications at any time.</FieldDescription>
          </FieldContent>
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
});

ChoiceCard.test("Clicking anywhere on the card toggles the checkbox", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByText("You can enable or disable notifications at any time."));
  await expect(canvas.getByRole("checkbox")).toBeChecked();
});

ChoiceCard.test("Keyboard focus is visible on the checkbox", async ({ canvas, userEvent }) => {
  const checkbox = canvas.getByRole("checkbox");
  await expect(getComputedStyle(checkbox).boxShadow).not.toContain("3px");
  await userEvent.tab();
  await expect(checkbox).toHaveFocus();
  await expect(getComputedStyle(checkbox).boxShadow).toContain("3px");
});

const members = [
  { email: "sarah.chen@example.com", id: "1", name: "Sarah Chen", role: "Admin" },
  { email: "marcus.rodriguez@example.com", id: "2", name: "Marcus Rodriguez", role: "User" },
  { email: "priya.patel@example.com", id: "3", name: "Priya Patel", role: "User" },
  { email: "david.kim@example.com", id: "4", name: "David Kim", role: "Editor" }
];

export const InTable = meta.story({
  render: function CheckboxInTable() {
    const [selectedRows, setSelectedRows] = React.useState<Set<string>>(new Set(["1"]));

    const selectAll = selectedRows.size === members.length;

    const handleSelectAll = (checked: boolean) => {
      if (checked) {
        setSelectedRows(new Set(members.map((row) => row.id)));
      } else {
        setSelectedRows(new Set());
      }
    };

    const handleSelectRow = (id: string, checked: boolean) => {
      const newSelected = new Set(selectedRows);
      if (checked) {
        newSelected.add(id);
      } else {
        newSelected.delete(id);
      }
      setSelectedRows(newSelected);
    };

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-8">
              <Checkbox
                aria-label="Select all members"
                checked={selectAll}
                id="table-select-all"
                name="table-select-all"
                onCheckedChange={handleSelectAll}
              />
            </TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((row) => (
            <TableRow data-state={selectedRows.has(row.id) ? "selected" : undefined} key={row.id}>
              <TableCell>
                <Checkbox
                  aria-label={`Select ${row.name}`}
                  checked={selectedRows.has(row.id)}
                  id={`table-row-${row.id}`}
                  name={`table-row-${row.id}`}
                  onCheckedChange={(checked) => handleSelectRow(row.id, checked === true)}
                />
              </TableCell>
              <TableCell className="font-medium">{row.name}</TableCell>
              <TableCell>{row.email}</TableCell>
              <TableCell>{row.role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }
});

InTable.test("The header checkbox selects and clears every row", async ({ canvas, userEvent }) => {
  const all = canvas.getByRole("checkbox", { name: "Select all members" });
  const rows = canvas.getAllByRole("checkbox").filter((checkbox) => checkbox !== all);

  await userEvent.click(all);
  for (const row of rows) {
    await expect(row).toBeChecked();
  }

  await userEvent.click(all);
  for (const row of rows) {
    await expect(row).not.toBeChecked();
  }
});

export const InForm = meta.story({
  render: function CheckboxInForm() {
    const [submitted, setSubmitted] = React.useState<string>();

    return (
      <form
        className="mx-auto w-72"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          setSubmitted(data.get("newsletter") === "subscribed" ? "with the newsletter" : "without the newsletter");
        }}
      >
        <FieldGroup>
          <Field orientation="horizontal">
            <Checkbox id="form-newsletter" name="newsletter" value="subscribed" />
            <FieldLabel htmlFor="form-newsletter">Subscribe to the newsletter</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="form-terms" name="terms" required />
            <FieldLabel htmlFor="form-terms">I agree to the terms and conditions</FieldLabel>
          </Field>
          <Button type="submit">Create account</Button>
          {submitted && <FieldDescription role="status">Account created {submitted}.</FieldDescription>}
        </FieldGroup>
      </form>
    );
  }
});

InForm.test("The form is not submitted while a required checkbox is unchecked", async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("checkbox", { name: "I agree to the terms and conditions" })).toBeRequired();
  await userEvent.click(canvas.getByRole("button", { name: "Create account" }));
  await expect(canvas.queryByRole("status")).not.toBeInTheDocument();
});

InForm.test("The form submits the value of a checked checkbox", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("checkbox", { name: "Subscribe to the newsletter" }));
  await userEvent.click(canvas.getByRole("checkbox", { name: "I agree to the terms and conditions" }));
  await userEvent.click(canvas.getByRole("button", { name: "Create account" }));
  await expect(await canvas.findByRole("status")).toHaveTextContent("with the newsletter");
});

export const Invalid = meta.story({
  render: () => (
    <FieldGroup className="mx-auto w-56">
      <Field data-invalid orientation="horizontal">
        <Checkbox aria-describedby="invalid-terms-error" aria-invalid id="invalid-terms" name="invalid-terms" />
        <FieldContent>
          <FieldLabel htmlFor="invalid-terms">Accept terms and conditions</FieldLabel>
          <FieldError id="invalid-terms-error">Accept the terms to continue.</FieldError>
        </FieldContent>
      </Field>
    </FieldGroup>
  )
});

Invalid.test("Is announced as invalid with its error message", async ({ canvas }) => {
  const checkbox = canvas.getByRole("checkbox");
  await expect(checkbox).toBeInvalid();
  await expect(checkbox).toHaveAccessibleDescription("Accept the terms to continue.");
});

Invalid.test("Shows the error ring", async ({ canvas }) => {
  await expect(getComputedStyle(canvas.getByRole("checkbox")).boxShadow).toContain("3px");
});

export const Disabled = meta.story({
  render: () => (
    <FieldGroup className="mx-auto w-56">
      <Field data-disabled orientation="horizontal">
        <Checkbox disabled id="disabled-notifications" name="disabled-notifications" />
        <FieldLabel htmlFor="disabled-notifications">Enable notifications</FieldLabel>
      </Field>
      <Field data-disabled orientation="horizontal">
        <Checkbox defaultChecked disabled id="disabled-security" name="disabled-security" />
        <FieldLabel htmlFor="disabled-security">Send security alerts</FieldLabel>
      </Field>
    </FieldGroup>
  )
});

Disabled.test("Is disabled and keeps its state", async ({ canvas }) => {
  const [notifications, security] = canvas.getAllByRole("checkbox");
  await expect(notifications).toBeDisabled();
  await expect(notifications).not.toBeChecked();
  await expect(security).toBeDisabled();
  await expect(security).toBeChecked();
});

export const RightToLeft = meta.story({
  render: () => (
    <FieldGroup className="mx-auto max-w-sm" dir="rtl" lang="ar">
      <Field orientation="horizontal">
        <Checkbox defaultChecked id="rtl-terms" name="rtl-terms" />
        <FieldContent>
          <FieldLabel htmlFor="rtl-terms">قبول الشروط والأحكام</FieldLabel>
          <FieldDescription>بالنقر على هذا المربع، فإنك توافق على الشروط.</FieldDescription>
        </FieldContent>
      </Field>
      <Field data-disabled orientation="horizontal">
        <Checkbox disabled id="rtl-notifications" name="rtl-notifications" />
        <FieldLabel htmlFor="rtl-notifications">تفعيل الإشعارات</FieldLabel>
      </Field>
    </FieldGroup>
  )
});
