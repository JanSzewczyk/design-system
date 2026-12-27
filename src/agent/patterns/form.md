# Pattern: form

Use for create/edit screens, settings and sign-in. Components: `Card`, `Field` parts, `Input`, `Textarea`, `Select`,
`Checkbox`, `RadioGroup`, `Switch`, `Button`, `Alert`.

## Structure

- Wrap the form in a `Card` when it stands alone on the page (sign-in, a settings section); a full-page editor can
  go without one.
- `FieldGroup` holds the fields; each field is a `Field` with `FieldLabel` (its `htmlFor` matches the control `id`),
  the control, an optional `FieldDescription` and a `FieldError`.
- Related fields go in a `FieldSet` with a `FieldLegend`.
- Two short fields on one row: a `grid grid-cols-2 gap-4` wrapper around two `Field`s.
- Actions at the end: the primary `Button type="submit"` and at most one secondary action (`variant="outline"` or
  `"ghost"`).

## States

- Invalid field: `data-invalid` on `Field`, `invalid` on `Input` and a `FieldError` with the message under it.
- Submitting: `loading` on the submit `Button`.
- Form-level error (request failed): an `Alert variant="destructive"` above the actions.
- Success: `toast.success(...)` or navigate away.

## Form library

With React Hook Form and Zod, connect the controls as in [react-hook-form.md](react-hook-form.md).

## Example

```tsx
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input
} from "@szum-tech/design-system";

// `errors`, `isSubmitting` and `onSubmit` come from your form library.
export function SignInCard({ errors, isSubmitting, onSubmit }: SignInCardProps) {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>Use the email you registered with.</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="sign-in" onSubmit={onSubmit}>
          <FieldGroup>
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input id="email" invalid={!!errors.email} type="email" />
              <FieldError errors={[errors.email]} />
            </Field>
            <Field data-invalid={!!errors.password}>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input id="password" invalid={!!errors.password} type="password" />
              <FieldError errors={[errors.password]} />
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Button form="sign-in" fullWidth loading={isSubmitting} type="submit">
          Sign in
        </Button>
      </CardFooter>
    </Card>
  );
}
```
