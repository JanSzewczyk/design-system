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
} from "~/components";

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
