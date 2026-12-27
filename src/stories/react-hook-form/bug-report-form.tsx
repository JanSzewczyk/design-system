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
} from "~/components";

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
