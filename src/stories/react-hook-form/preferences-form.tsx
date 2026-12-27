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
} from "~/components";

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
