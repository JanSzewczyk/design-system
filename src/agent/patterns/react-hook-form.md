# Pattern: React Hook Form

Use for a form whose values are validated or submitted by [React Hook Form](https://react-hook-form.com) with a
[Zod](https://zod.dev) schema. A screen's layout and states are in [form.md](form.md). Components: `Field` parts,
`Input`, `Textarea`, `InputGroup`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `Button`, `Alert`.

The design system has no `Form` component: `Controller` from React Hook Form connects each control to the form, and
`Field` lays it out. Adapted from the [shadcn/ui React Hook Form guide](https://ui.shadcn.com/docs/forms/react-hook-form).

```bash
npm install react-hook-form zod @hookform/resolvers
```

The code uses the Zod 4 API.

## Set up the form

Describe the values with a schema, then pass it to `useForm` through `zodResolver`. Give every field a default value:
it keeps the controls controlled and is what `form.reset()` restores.

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

const formSchema = z.object({
  title: z.string().min(5, "Bug title must be at least 5 characters.")
});

type FormValues = z.infer<typeof formSchema>;

const form = useForm<FormValues>({
  defaultValues: { title: "" },
  resolver: zodResolver(formSchema)
});

<form noValidate onSubmit={form.handleSubmit((values) => save(values))}>
  {/* fields */}
</form>;
```

`noValidate` turns off the browser's own validation, so every message comes from the schema.

## A field

```tsx
<Controller
  control={form.control}
  name="title"
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor="bug-title">Bug title</FieldLabel>
      <Input
        {...field}
        aria-describedby={fieldState.invalid ? "bug-title-error" : undefined}
        id="bug-title"
        invalid={fieldState.invalid}
      />
      <FieldError errors={[fieldState.error]} id="bug-title-error" />
    </Field>
  )}
/>;
```

- `data-invalid` on `Field` colors the label; `invalid` or `aria-invalid` on the control sets the error style and tells
  screen readers.
- `FieldError` renders nothing without a message, so it needs no condition.
- `Field` does not connect the description or the error to the control: give them an `id` and list it in
  `aria-describedby`.

## Connect each control

| Control                                                      | Value        | Change            | Invalid                                 | `ref`                   | `onBlur`                 |
| ------------------------------------------------------------ | ------------ | ----------------- | --------------------------------------- | ----------------------- | ------------------------ |
| `Input`, `Textarea`, `InputGroupInput`, `InputGroupTextarea` | `{...field}` | `{...field}`      | `invalid`                               | `{...field}`            | `{...field}`             |
| `Select`                                                     | `value`      | `onValueChange`   | `invalid`                               | on `Select`             | on `Select`, see below   |
| `Checkbox`                                                   | `checked`    | `onCheckedChange` | `aria-invalid`                          | on `Checkbox`           | on `Checkbox`, see below |
| `RadioGroup`                                                 | `value`      | `onValueChange`   | `aria-invalid` on each `RadioGroupItem` | on one `RadioGroupItem` | on `RadioGroup`          |
| `Switch`                                                     | `checked`    | `onCheckedChange` | `aria-invalid`                          | on `Switch`             | on `Switch`              |

- Pass `field.ref` to every control. Without it `handleSubmit` cannot focus the first invalid field.
- Pass `field.onBlur` to every control. Without it the `onBlur` and `onTouched` modes do not validate that field before a submit.
- `useForm({ disabled })` reaches `Input` through `{...field}`; give the other controls `disabled={field.disabled}`.
- **`Select`** moves focus into its list, which blurs the trigger. Call `field.onBlur` only when the list is closed,
  or the error shows as soon as the user opens it:

  ```tsx
  <Select
    onBlur={(event) => {
      if (event.currentTarget.getAttribute("aria-expanded") !== "true") field.onBlur();
    }}
    onValueChange={field.onChange}
    ref={field.ref}
    value={field.value}
  >
  ```

- **Several checkboxes** share one array field: add the value in `onCheckedChange`, or filter it out. Wrap them in a
  `FieldSet` with a `FieldLegend` and a `FieldGroup data-slot="checkbox-group"`, and call `field.onBlur` from the
  group only when focus leaves it, or the error shows while the user moves between the checkboxes:

  ```tsx
  <FieldGroup
    data-slot="checkbox-group"
    onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) field.onBlur();
    }}
  >
  ```
- **`RadioGroup`** does not take its name from the `FieldLegend`: point `aria-labelledby` at the legend.

## When it validates

`mode` sets when a field is first validated:

| `mode`                 | Validates                               |
| ---------------------- | --------------------------------------- |
| `"onSubmit"` (default) | on submit                               |
| `"onBlur"`             | when a field loses focus                |
| `"onChange"`           | on every change                         |
| `"onTouched"`          | on the first blur, then on every change |
| `"all"`                | on blur and on change                   |

After a submit, `reValidateMode` (default `"onChange"`) takes over.

## Submit, reset and server errors

- The submit button needs `type="submit"`, as `Button` is `type="button"` by default. Outside the `<form>`, such as in
  a `CardFooter`, also set `form` to the form's `id`.
- `loading={form.formState.isSubmitting}` shows the spinner while the promise returned by the submit handler is pending.
- `form.reset()` restores the default values.
- Show a failed request with `form.setError("root.server", { message })` and render `form.formState.errors.root?.server`
  in an `Alert variant="destructive"`. Report success with `toast.success(...)` or navigate away.

## Array fields

`useFieldArray` returns `fields`, `append` and `remove` for a list of objects.

- Use `item.id` as the `key`, never the index.
- Name each control `` `emails.${index}.address` `` and give it its own accessible name.
- Errors of the list itself (`.min()`, `.max()`) are in `form.formState.errors.emails?.root`.

## Examples

### Text fields, reset and a server error

```tsx
// bug-report-form.tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea
} from "@szum-tech/design-system";

const formSchema = z.object({
  description: z
    .string()
    .min(20, "Description must be at least 20 characters.")
    .max(100, "Description must be at most 100 characters."),
  title: z
    .string()
    .min(5, "Bug title must be at least 5 characters.")
    .max(32, "Bug title must be at most 32 characters.")
});

export type BugReportValues = z.infer<typeof formSchema>;

export interface BugReportFormProps {
  /** Receives the validated values. A rejected promise shows the error above the buttons. */
  onSubmit: (values: BugReportValues) => void | Promise<void>;
}

export function BugReportForm({ onSubmit }: BugReportFormProps) {
  const form = useForm<BugReportValues>({
    defaultValues: { description: "", title: "" },
    resolver: zodResolver(formSchema)
  });
  const { errors, isSubmitting } = form.formState;

  async function handleValid(values: BugReportValues) {
    try {
      await onSubmit(values);
    } catch {
      form.setError("root.server", { message: "The report was not sent. Try again." });
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Bug report</CardTitle>
        <CardDescription>Help us improve by reporting bugs you encounter.</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="bug-report" noValidate onSubmit={form.handleSubmit(handleValid)}>
          <FieldGroup>
            <Controller
              control={form.control}
              name="title"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="bug-report-title">Bug title</FieldLabel>
                  <Input
                    {...field}
                    aria-describedby={fieldState.invalid ? "bug-report-title-error" : undefined}
                    autoComplete="off"
                    id="bug-report-title"
                    invalid={fieldState.invalid}
                    placeholder="Login button not working on mobile"
                  />
                  <FieldError errors={[fieldState.error]} id="bug-report-title-error" />
                </Field>
              )}
            />
            <Controller
              control={form.control}
              name="description"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="bug-report-description">Description</FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      aria-describedby={
                        fieldState.invalid
                          ? "bug-report-description-hint bug-report-description-error"
                          : "bug-report-description-hint"
                      }
                      className="min-h-24"
                      id="bug-report-description"
                      invalid={fieldState.invalid}
                      placeholder="I'm having an issue with the login button on mobile."
                      rows={6}
                    />
                    <InputGroupAddon align="block-end">
                      <InputGroupText className="tabular-nums">{field.value.length}/100 characters</InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldDescription id="bug-report-description-hint">
                    Include steps to reproduce, expected behavior, and what actually happened.
                  </FieldDescription>
                  <FieldError errors={[fieldState.error]} id="bug-report-description-error" />
                </Field>
              )}
            />
            {errors.root?.server ? (
              <Alert variant="destructive">
                <AlertDescription>{errors.root.server.message}</AlertDescription>
              </Alert>
            ) : null}
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button onClick={() => form.reset()} variant="outline">
            Reset
          </Button>
          <Button form="bug-report" loading={isSubmitting} type="submit">
            Submit
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
```

### Select, checkboxes, radio group and switch

```tsx
// preferences-form.tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  Switch
} from "@szum-tech/design-system";

const plans = [
  { description: "For individuals and small teams", id: "basic", title: "Basic" },
  { description: "For businesses with higher demands", id: "pro", title: "Pro" }
];

const addons = [
  { description: "Advanced analytics and reporting", id: "analytics", title: "Analytics" },
  { description: "Automated daily backups", id: "backup", title: "Backup" },
  { description: "24/7 premium customer support", id: "support", title: "Priority support" }
];

const formSchema = z.object({
  addons: z.array(z.string()).min(1, "Select at least one add-on.").max(2, "Select up to 2 add-ons."),
  billingPeriod: z.string().min(1, "Select a billing period."),
  plan: z.string().min(1, "Select a subscription plan."),
  twoFactor: z.boolean().refine((value) => value, "Enable multi-factor authentication to continue.")
});

export type PreferencesValues = z.infer<typeof formSchema>;

export interface PreferencesFormProps {
  /** Receives the validated values. */
  onSubmit: (values: PreferencesValues) => void | Promise<void>;
}

export function PreferencesForm({ onSubmit }: PreferencesFormProps) {
  const form = useForm<PreferencesValues>({
    defaultValues: { addons: [], billingPeriod: "", plan: "", twoFactor: false },
    mode: "onTouched",
    resolver: zodResolver(formSchema)
  });

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>You're almost there</CardTitle>
        <CardDescription>Choose your subscription plan and billing period.</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="preferences" noValidate onSubmit={form.handleSubmit((values) => onSubmit(values))}>
          <FieldGroup>
            <Controller
              control={form.control}
              name="plan"
              render={({ field, fieldState }) => (
                <FieldSet>
                  <FieldLegend id="preferences-plan-legend" variant="label">
                    Subscription plan
                  </FieldLegend>
                  <RadioGroup
                    aria-describedby={fieldState.invalid ? "preferences-plan-error" : undefined}
                    aria-labelledby="preferences-plan-legend"
                    name={field.name}
                    onBlur={field.onBlur}
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    {plans.map((plan, index) => (
                      <FieldLabel htmlFor={`preferences-plan-${plan.id}`} key={plan.id}>
                        <Field data-invalid={fieldState.invalid} orientation="horizontal">
                          <FieldContent>
                            <FieldTitle>{plan.title}</FieldTitle>
                            <FieldDescription>{plan.description}</FieldDescription>
                          </FieldContent>
                          <RadioGroupItem
                            aria-invalid={fieldState.invalid}
                            id={`preferences-plan-${plan.id}`}
                            ref={index === 0 ? field.ref : undefined}
                            value={plan.id}
                          />
                        </Field>
                      </FieldLabel>
                    ))}
                  </RadioGroup>
                  <FieldError errors={[fieldState.error]} id="preferences-plan-error" />
                </FieldSet>
              )}
            />
            <Controller
              control={form.control}
              name="billingPeriod"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="preferences-billing-period">Billing period</FieldLabel>
                  <Select
                    aria-describedby={fieldState.invalid ? "preferences-billing-period-error" : undefined}
                    id="preferences-billing-period"
                    invalid={fieldState.invalid}
                    name={field.name}
                    // Opening the list moves focus into it, which is not yet a blur of the field.
                    onBlur={(event) => {
                      if (event.currentTarget.getAttribute("aria-expanded") !== "true") field.onBlur();
                    }}
                    onValueChange={field.onChange}
                    placeholder="Select"
                    ref={field.ref}
                    value={field.value}
                  >
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                  <FieldError errors={[fieldState.error]} id="preferences-billing-period-error" />
                </Field>
              )}
            />
            <FieldSeparator />
            <Controller
              control={form.control}
              name="addons"
              render={({ field, fieldState }) => (
                <FieldSet aria-describedby={fieldState.invalid ? "preferences-addons-error" : undefined}>
                  <FieldLegend variant="label">Add-ons</FieldLegend>
                  <FieldGroup
                    data-slot="checkbox-group"
                    // Moving between the checkboxes is not yet a blur of the field.
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) field.onBlur();
                    }}
                  >
                    {addons.map((addon, index) => (
                      <Field data-invalid={fieldState.invalid} key={addon.id} orientation="horizontal">
                        <Checkbox
                          aria-invalid={fieldState.invalid}
                          checked={field.value.includes(addon.id)}
                          id={`preferences-addon-${addon.id}`}
                          name={field.name}
                          onCheckedChange={(checked) =>
                            field.onChange(
                              checked ? [...field.value, addon.id] : field.value.filter((id) => id !== addon.id)
                            )
                          }
                          ref={index === 0 ? field.ref : undefined}
                        />
                        <FieldContent>
                          <FieldLabel htmlFor={`preferences-addon-${addon.id}`}>{addon.title}</FieldLabel>
                          <FieldDescription>{addon.description}</FieldDescription>
                        </FieldContent>
                      </Field>
                    ))}
                  </FieldGroup>
                  <FieldError errors={[fieldState.error]} id="preferences-addons-error" />
                </FieldSet>
              )}
            />
            <FieldSeparator />
            <Controller
              control={form.control}
              name="twoFactor"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor="preferences-two-factor">Multi-factor authentication</FieldLabel>
                    <FieldDescription id="preferences-two-factor-hint">
                      Required to protect your subscription.
                    </FieldDescription>
                    <FieldError errors={[fieldState.error]} id="preferences-two-factor-error" />
                  </FieldContent>
                  <Switch
                    aria-describedby={
                      fieldState.invalid
                        ? "preferences-two-factor-hint preferences-two-factor-error"
                        : "preferences-two-factor-hint"
                    }
                    aria-invalid={fieldState.invalid}
                    checked={field.value}
                    id="preferences-two-factor"
                    name={field.name}
                    onBlur={field.onBlur}
                    onCheckedChange={field.onChange}
                    ref={field.ref}
                  />
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button onClick={() => form.reset()} variant="outline">
            Reset
          </Button>
          <Button form="preferences" loading={form.formState.isSubmitting} type="submit">
            Save preferences
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
```

### Array fields

```tsx
// email-list-form.tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { XIcon } from "lucide-react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import * as z from "zod";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSet,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput
} from "@szum-tech/design-system";

const MAX_EMAILS = 5;

const formSchema = z.object({
  emails: z
    .array(z.object({ address: z.email("Enter a valid email address.") }))
    .min(1, "Add at least one email address.")
    .max(MAX_EMAILS, `You can add up to ${MAX_EMAILS} email addresses.`)
});

export type EmailListValues = z.infer<typeof formSchema>;

export interface EmailListFormProps {
  /** Receives the validated values. */
  onSubmit: (values: EmailListValues) => void | Promise<void>;
}

export function EmailListForm({ onSubmit }: EmailListFormProps) {
  const form = useForm<EmailListValues>({
    defaultValues: { emails: [{ address: "" }] },
    resolver: zodResolver(formSchema)
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "emails" });
  const rootError = form.formState.errors.emails?.root;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Contact emails</CardTitle>
        <CardDescription>Manage your contact email addresses.</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="email-list" noValidate onSubmit={form.handleSubmit((values) => onSubmit(values))}>
          <FieldSet>
            <FieldLegend variant="label">Email addresses</FieldLegend>
            <FieldDescription>Add up to {MAX_EMAILS} addresses where we can contact you.</FieldDescription>
            <FieldGroup className="gap-4">
              {fields.map((item, index) => (
                <Controller
                  control={form.control}
                  key={item.id}
                  name={`emails.${index}.address`}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <InputGroup>
                        <InputGroupInput
                          {...field}
                          aria-describedby={fieldState.invalid ? `email-list-${index}-error` : undefined}
                          aria-label={`Email ${index + 1}`}
                          autoComplete="email"
                          invalid={fieldState.invalid}
                          placeholder="name@example.com"
                          type="email"
                        />
                        {fields.length > 1 ? (
                          <InputGroupAddon align="inline-end">
                            <InputGroupButton
                              aria-label={`Remove email ${index + 1}`}
                              onClick={() => remove(index)}
                              size="icon-xs"
                            >
                              <XIcon />
                            </InputGroupButton>
                          </InputGroupAddon>
                        ) : null}
                      </InputGroup>
                      <FieldError errors={[fieldState.error]} id={`email-list-${index}-error`} />
                    </Field>
                  )}
                />
              ))}
              <Button
                disabled={fields.length >= MAX_EMAILS}
                onClick={() => append({ address: "" })}
                size="sm"
                variant="outline"
              >
                Add email address
              </Button>
            </FieldGroup>
            <FieldError errors={[rootError]} />
          </FieldSet>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button onClick={() => form.reset()} variant="outline">
            Reset
          </Button>
          <Button form="email-list" loading={form.formState.isSubmitting} type="submit">
            Save
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
```
