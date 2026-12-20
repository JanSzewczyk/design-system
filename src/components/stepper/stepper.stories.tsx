import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { expect, fn, waitFor } from "storybook/test";
import * as z from "zod";

import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "~/components/field";
import { Input } from "~/components/input";
import { Textarea } from "~/components/textarea";

import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPrev,
  type StepperProps,
  StepperSeparator,
  StepperTitle,
  StepperTrigger
} from "./index";

const meta = preview.meta({
  argTypes: {
    activationMode: { control: "inline-radio", options: ["automatic", "manual"] },
    dir: { control: "inline-radio", options: ["ltr", "rtl"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] }
  },
  component: Stepper,
  subcomponents: {
    StepperContent,
    StepperDescription,
    StepperIndicator,
    StepperItem,
    StepperList,
    StepperNext,
    StepperPrev,
    StepperSeparator,
    StepperTitle,
    StepperTrigger
  },
  tags: ["new", "!autodocs"],
  title: "Components/Stepper"
});

const demoSteps = [
  {
    description: "Create your account and verify email",
    title: "Account Setup",
    value: "account"
  },
  {
    description: "Add your personal details and preferences",
    title: "Profile Information",
    value: "profile"
  },
  {
    description: "Set up billing and payment methods",
    title: "Payment Details",
    value: "payment"
  },
  {
    description: "Review and finish your account setup",
    title: "Complete Setup",
    value: "complete"
  }
];

export const Playground = meta.story({
  args: {
    activationMode: "automatic",
    defaultValue: "account",
    disabled: false,
    loop: false,
    nonInteractive: false,
    onValueChange: fn()
  },
  render(args) {
    return (
      <Stepper {...args} className="w-full max-w-md">
        <StepperList>
          {demoSteps.map((step) => (
            <StepperItem key={step.value} value={step.value}>
              <StepperTrigger>
                <StepperIndicator />
              </StepperTrigger>
              <StepperSeparator />
            </StepperItem>
          ))}
        </StepperList>
        {demoSteps.map((step) => (
          <StepperContent
            className="bg-card text-card-foreground flex flex-col items-center gap-4 rounded border p-4"
            key={step.value}
            value={step.value}
          >
            <div className="flex flex-col items-center gap-px text-center">
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
            <p className="text-sm">Content for {step.title} goes here.</p>
          </StepperContent>
        ))}
      </Stepper>
    );
  }
});

const orderSteps = [
  {
    description: "Your order has been successfully placed",
    title: "Order Placed",
    value: "placed"
  },
  {
    description: "We're preparing your items for shipment",
    title: "Processing",
    value: "processing"
  },
  {
    description: "Your order is on its way to you",
    title: "Shipped",
    value: "shipped"
  },
  {
    description: "Order delivered to your address",
    title: "Delivered",
    value: "delivered"
  }
];

export const Vertical = meta.story({
  render() {
    return (
      <Stepper defaultValue="shipped" orientation="vertical">
        <StepperList>
          {orderSteps.map((step) => (
            <StepperItem key={step.value} value={step.value}>
              <StepperTrigger className="not-last:pb-6">
                <StepperIndicator />
                <div className="flex flex-col gap-1">
                  <StepperTitle>{step.title}</StepperTitle>
                  <StepperDescription>{step.description}</StepperDescription>
                </div>
              </StepperTrigger>
              <StepperSeparator className="absolute inset-y-0 top-5 left-3.5 -z-10 -order-1 h-full -translate-x-1/2" />
            </StepperItem>
          ))}
        </StepperList>
        {orderSteps.map((step) => (
          <StepperContent
            className="bg-card text-card-foreground flex flex-col gap-4 rounded border p-6"
            key={step.value}
            value={step.value}
          >
            <div className="flex flex-col gap-px">
              <h4 className="font-semibold">{step.title}</h4>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </div>
            <p className="text-sm">
              This is the content for {step.title}. You can add forms, information, or any other content here.
            </p>
          </StepperContent>
        ))}
      </Stepper>
    );
  }
});

const shippingSteps = [
  { description: "Where should we ship?", title: "Address", value: "address" },
  { description: "Pick a delivery speed", title: "Delivery", value: "delivery" },
  { description: "Check and confirm", title: "Confirm", value: "confirm" }
];

const onTriggerClick = fn();

export const Horizontal = meta.story({
  args: { onValueChange: fn() },
  render(args) {
    const [step, setStep] = React.useState("address");
    const stepIndex = shippingSteps.findIndex((s) => s.value === step);

    return (
      <Stepper
        onValueChange={(value) => {
          setStep(value);
          args.onValueChange?.(value);
        }}
        value={step}
      >
        <StepperList>
          {shippingSteps.map((step) => (
            <StepperItem key={step.value} value={step.value}>
              <StepperTrigger onClick={onTriggerClick}>
                <StepperIndicator />
                <div className="flex flex-col gap-1">
                  <StepperTitle>{step.title}</StepperTitle>
                  <StepperDescription>{step.description}</StepperDescription>
                </div>
              </StepperTrigger>
              <StepperSeparator className="mx-4" />
            </StepperItem>
          ))}
        </StepperList>
        {shippingSteps.map((step) => (
          <StepperContent
            className="bg-card text-card-foreground rounded border p-4"
            key={step.value}
            value={step.value}
          >
            <p className="text-sm">{step.description}.</p>
          </StepperContent>
        ))}
        <div className="flex items-center justify-between">
          <StepperPrev asChild>
            <Button variant="outline">Previous</Button>
          </StepperPrev>
          <div className="text-muted-foreground text-sm">
            Step {stepIndex + 1} of {shippingSteps.length} · active: {step}
          </div>
          <StepperNext asChild>
            <Button>Next</Button>
          </StepperNext>
        </div>
      </Stepper>
    );
  }
});

const validationSchema = z.object({
  bio: z.string().min(10, "Bio must be at least 10 characters"),
  email: z.email("Please enter a valid email address"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores")
});

type ValidationSchema = z.infer<typeof validationSchema>;

const validationSteps = [
  {
    description: "Create your account",
    fields: ["username", "email"] as const,
    title: "Account Setup",
    value: "account"
  },
  {
    description: "Complete your profile",
    fields: ["firstName", "lastName", "bio"] as const,
    title: "Profile Info",
    value: "profile"
  },
  {
    description: "Review your information",
    fields: [] as const,
    title: "Review",
    value: "review"
  }
];

export const WithValidation = meta.story({
  render() {
    const [step, setStep] = React.useState("account");

    const form = useForm<ValidationSchema>({
      defaultValues: {
        bio: "",
        email: "",
        firstName: "",
        lastName: "",
        username: ""
      },
      resolver: zodResolver(validationSchema)
    });
    const values = useWatch({ control: form.control });

    const stepIndex = React.useMemo(() => validationSteps.findIndex((s) => s.value === step), [step]);

    const onValidate: NonNullable<StepperProps["onValidate"]> = React.useCallback(
      async (_value, direction) => {
        if (direction === "prev") return true;

        const stepData = validationSteps.find((s) => s.value === step);
        if (!stepData) return true;

        const isValid = await form.trigger(stepData.fields);

        if (!isValid) {
          toast.info("Please complete all required fields to continue", {
            description: "Fix the validation errors and try again."
          });
        }

        return isValid;
      },
      [form, step]
    );

    const onSubmit = React.useCallback((input: ValidationSchema) => {
      toast.success(<pre className="w-full">{JSON.stringify(input, null, 2)}</pre>);
    }, []);

    return (
      <form className="w-full" onSubmit={form.handleSubmit(onSubmit)}>
        <Stepper onValidate={onValidate} onValueChange={setStep} value={step}>
          <StepperList>
            {validationSteps.map((step) => (
              <StepperItem key={step.value} value={step.value}>
                <StepperTrigger>
                  <StepperIndicator />
                  <div className="flex flex-col gap-1">
                    <StepperTitle>{step.title}</StepperTitle>
                    <StepperDescription>{step.description}</StepperDescription>
                  </div>
                </StepperTrigger>
                <StepperSeparator className="mx-4" />
              </StepperItem>
            ))}
          </StepperList>
          <StepperContent
            className="bg-card text-card-foreground flex flex-col gap-4 rounded border p-4"
            value="account"
          >
            <Controller
              control={form.control}
              name="username"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="validation-username">Username</FieldLabel>
                  <Input
                    id="validation-username"
                    invalid={fieldState.invalid}
                    placeholder="Enter username"
                    {...field}
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
            <Controller
              control={form.control}
              name="email"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="validation-email">Email</FieldLabel>
                  <Input
                    id="validation-email"
                    invalid={fieldState.invalid}
                    placeholder="Enter email"
                    type="email"
                    {...field}
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          </StepperContent>
          <StepperContent
            className="bg-card text-card-foreground flex flex-col gap-4 rounded border p-4"
            value="profile"
          >
            <div className="grid grid-cols-2 gap-4">
              <Controller
                control={form.control}
                name="firstName"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="validation-first-name">First Name</FieldLabel>
                    <Input
                      id="validation-first-name"
                      invalid={fieldState.invalid}
                      placeholder="Enter first name"
                      {...field}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="lastName"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="validation-last-name">Last Name</FieldLabel>
                    <Input
                      id="validation-last-name"
                      invalid={fieldState.invalid}
                      placeholder="Enter last name"
                      {...field}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            </div>
            <Controller
              control={form.control}
              name="bio"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="validation-bio">Bio</FieldLabel>
                  <Textarea
                    aria-invalid={fieldState.invalid}
                    className="min-h-[80px]"
                    id="validation-bio"
                    placeholder="Tell us about yourself..."
                    {...field}
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          </StepperContent>
          <StepperContent
            className="bg-card text-card-foreground grid grid-cols-2 gap-4 rounded border p-4 lg:grid-cols-3"
            value="review"
          >
            <div className="flex flex-col gap-1 rounded border p-2">
              <span className="text-sm font-medium">Username</span>
              <p className="text-sm">{values.username ?? "Not provided"}</p>
            </div>
            <div className="flex flex-col gap-1 rounded border p-2">
              <span className="text-sm font-medium">Email</span>
              <p className="text-sm">{values.email ?? "Not provided"}</p>
            </div>
            <div className="flex flex-col gap-1 rounded border p-2">
              <span className="text-sm font-medium">First Name</span>
              <p className="text-sm">{values.firstName ?? "Not provided"}</p>
            </div>
            <div className="flex flex-col gap-1 rounded border p-2">
              <span className="text-sm font-medium">Last Name</span>
              <p className="text-sm">{values.lastName ?? "Not provided"}</p>
            </div>
            <div className="flex flex-col gap-1 rounded border p-2">
              <span className="text-sm font-medium">Bio</span>
              <p className="text-sm">{values.bio ?? "Not provided"}</p>
            </div>
          </StepperContent>
          <div className="flex justify-between">
            <StepperPrev asChild>
              <Button type="button" variant="outline">
                Previous
              </Button>
            </StepperPrev>
            <div className="text-muted-foreground text-sm">
              Step {stepIndex + 1} of {validationSteps.length}
            </div>
            {stepIndex === validationSteps.length - 1 ? (
              <Button type="submit">Complete Setup</Button>
            ) : (
              <StepperNext asChild>
                <Button>Next</Button>
              </StepperNext>
            )}
          </div>
        </Stepper>
      </form>
    );
  }
});

const formSchema = z.object({
  bio: z.string().min(10, "Bio must be at least 10 characters"),
  company: z.string().min(2, "Company name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  website: z.url("Please enter a valid URL").optional().or(z.literal(""))
});

type FormSchema = z.infer<typeof formSchema>;

const formSteps = [
  {
    description: "Enter your basic information",
    fields: ["firstName", "lastName", "email"] as const,
    title: "Personal Details",
    value: "personal"
  },
  {
    description: "Tell us more about yourself",
    fields: ["bio"] as const,
    title: "About You",
    value: "about"
  },
  {
    description: "Add your professional details",
    fields: ["company", "website"] as const,
    title: "Professional Info",
    value: "professional"
  }
];

export const WithForm = meta.story({
  render() {
    const [step, setStep] = React.useState("personal");

    const form = useForm<FormSchema>({
      defaultValues: {
        bio: "",
        company: "",
        email: "",
        firstName: "",
        lastName: "",
        website: ""
      },
      resolver: zodResolver(formSchema)
    });

    const stepIndex = formSteps.findIndex((s) => s.value === step);

    const onValidate: NonNullable<StepperProps["onValidate"]> = React.useCallback(
      async (_value, direction) => {
        if (direction === "prev") return true;

        const stepData = formSteps.find((s) => s.value === step);
        if (!stepData) return true;

        const isValid = await form.trigger(stepData.fields);

        if (!isValid) {
          toast.info("Please complete all required fields to continue");
        }

        return isValid;
      },
      [form, step]
    );

    const onSubmit = React.useCallback((input: FormSchema) => {
      toast.success(<pre className="w-full">{JSON.stringify(input, null, 2)}</pre>);
    }, []);

    return (
      <form className="w-full" onSubmit={form.handleSubmit(onSubmit)}>
        <Stepper onValidate={onValidate} onValueChange={setStep} value={step}>
          <StepperList>
            {formSteps.map((step) => (
              <StepperItem key={step.value} value={step.value}>
                <StepperTrigger>
                  <StepperIndicator />
                  <div className="flex flex-col gap-px">
                    <StepperTitle>{step.title}</StepperTitle>
                    <StepperDescription>{step.description}</StepperDescription>
                  </div>
                </StepperTrigger>
                <StepperSeparator className="mx-4" />
              </StepperItem>
            ))}
          </StepperList>
          <StepperContent value="personal">
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <Controller
                  control={form.control}
                  name="firstName"
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-first-name">First Name</FieldLabel>
                      <Input id="form-first-name" invalid={fieldState.invalid} placeholder="John" {...field} />
                      <FieldError errors={[fieldState.error]} />
                    </Field>
                  )}
                />
                <Controller
                  control={form.control}
                  name="lastName"
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-last-name">Last Name</FieldLabel>
                      <Input id="form-last-name" invalid={fieldState.invalid} placeholder="Doe" {...field} />
                      <FieldError errors={[fieldState.error]} />
                    </Field>
                  )}
                />
              </div>
              <Controller
                control={form.control}
                name="email"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-email">Email</FieldLabel>
                    <Input id="form-email" invalid={fieldState.invalid} placeholder="john.doe@example.com" {...field} />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            </div>
          </StepperContent>
          <StepperContent value="about">
            <Controller
              control={form.control}
              name="bio"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-bio">Bio</FieldLabel>
                  <Textarea
                    aria-invalid={fieldState.invalid}
                    className="min-h-[120px]"
                    id="form-bio"
                    placeholder="Tell us about yourself..."
                    {...field}
                  />
                  <FieldDescription>Write a brief description about yourself.</FieldDescription>
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          </StepperContent>
          <StepperContent value="professional">
            <div className="flex flex-col gap-4">
              <Controller
                control={form.control}
                name="company"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-company">Company</FieldLabel>
                    <Input id="form-company" invalid={fieldState.invalid} placeholder="Acme Inc." {...field} />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="website"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-website">Website</FieldLabel>
                    <Input
                      id="form-website"
                      invalid={fieldState.invalid}
                      placeholder="https://example.com"
                      {...field}
                    />
                    <FieldDescription>Optional: Your personal or company website.</FieldDescription>
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            </div>
          </StepperContent>
          <div className="mt-4 flex justify-between">
            <StepperPrev asChild>
              <Button variant="outline">Previous</Button>
            </StepperPrev>
            <div className="text-muted-foreground text-sm">
              Step {stepIndex + 1} of {formSteps.length}
            </div>
            {stepIndex === formSteps.length - 1 ? (
              <Button type="submit">Complete</Button>
            ) : (
              <StepperNext asChild>
                <Button>Next</Button>
              </StepperNext>
            )}
          </div>
        </Stepper>
      </form>
    );
  }
});

const releaseSteps = [
  { completed: true, title: "Plan", value: "plan" },
  { completed: true, title: "Build", value: "build" },
  { completed: false, title: "Test", value: "test" },
  { completed: false, title: "Release", value: "release" }
];

export const WithCompletedSteps = meta.story({
  args: { onValueComplete: fn() },
  render(args) {
    const [completed, setCompleted] = React.useState(() =>
      Object.fromEntries(releaseSteps.map((step) => [step.value, step.completed]))
    );

    return (
      <Stepper defaultValue="test" onValueComplete={args.onValueComplete}>
        <StepperList>
          {releaseSteps.map((step) => (
            <StepperItem completed={completed[step.value]} key={step.value} value={step.value}>
              <StepperTrigger>
                <StepperIndicator />
                <StepperTitle>{step.title}</StepperTitle>
              </StepperTrigger>
              <StepperSeparator className="mx-4" />
            </StepperItem>
          ))}
        </StepperList>
        {releaseSteps.map((step) => (
          <StepperContent
            className="bg-card text-card-foreground rounded border p-4"
            key={step.value}
            value={step.value}
          >
            <Button
              onClick={() => setCompleted((prev) => ({ ...prev, [step.value]: !prev[step.value] }))}
              size="sm"
              variant="outline"
            >
              {completed[step.value] ? `Reopen ${step.title}` : `Mark ${step.title} as done`}
            </Button>
          </StepperContent>
        ))}
      </Stepper>
    );
  }
});

export const WithDisabledSteps = meta.story({
  render() {
    return (
      <Stepper defaultValue="cart">
        <StepperList>
          <StepperItem value="cart">
            <StepperTrigger>
              <StepperIndicator />
              <StepperTitle>Cart</StepperTitle>
            </StepperTrigger>
            <StepperSeparator className="mx-4" />
          </StepperItem>
          <StepperItem disabled value="shipping">
            <StepperTrigger>
              <StepperIndicator />
              <StepperTitle>Shipping</StepperTitle>
            </StepperTrigger>
            <StepperSeparator className="mx-4" />
          </StepperItem>
          <StepperItem value="payment">
            <StepperTrigger>
              <StepperIndicator />
              <StepperTitle>Payment</StepperTitle>
            </StepperTrigger>
          </StepperItem>
        </StepperList>
        <StepperContent className="bg-card text-card-foreground rounded border p-4" value="cart">
          3 items in your cart.
        </StepperContent>
        <StepperContent className="bg-card text-card-foreground rounded border p-4" value="shipping">
          Shipping is not available for digital products.
        </StepperContent>
        <StepperContent className="bg-card text-card-foreground rounded border p-4" value="payment">
          Pay with a saved card.
        </StepperContent>
      </Stepper>
    );
  }
});

export const ManualActivation = meta.story({
  render() {
    return (
      <Stepper activationMode="manual" defaultValue="account">
        <StepperList>
          {demoSteps.map((step) => (
            <StepperItem key={step.value} value={step.value}>
              <StepperTrigger aria-label={step.title}>
                <StepperIndicator />
              </StepperTrigger>
              <StepperSeparator />
            </StepperItem>
          ))}
        </StepperList>
        {demoSteps.map((step) => (
          <StepperContent
            className="bg-card text-card-foreground rounded border p-4"
            key={step.value}
            value={step.value}
          >
            {step.title}: arrow keys move focus, Enter or Space opens the step.
          </StepperContent>
        ))}
      </Stepper>
    );
  }
});

export const WithCustomIndicator = meta.story({
  render() {
    return (
      <Stepper defaultValue="profile">
        <StepperList>
          {demoSteps.map((step) => (
            <StepperItem key={step.value} value={step.value}>
              <StepperTrigger aria-label={step.title}>
                <StepperIndicator>
                  {(dataState) => (dataState === "completed" ? "✓" : dataState === "active" ? "●" : "○")}
                </StepperIndicator>
              </StepperTrigger>
              <StepperSeparator />
            </StepperItem>
          ))}
        </StepperList>
        {demoSteps.map((step) => (
          <StepperContent
            className="bg-card text-card-foreground rounded border p-4"
            key={step.value}
            value={step.value}
          >
            {step.description}
          </StepperContent>
        ))}
      </Stepper>
    );
  }
});

export const NonInteractive = meta.story({
  render() {
    return (
      <Stepper defaultValue="shipped" nonInteractive>
        <StepperList>
          {orderSteps.map((step) => (
            <StepperItem key={step.value} value={step.value}>
              <StepperTrigger>
                <StepperIndicator />
                <StepperTitle>{step.title}</StepperTitle>
              </StepperTrigger>
              <StepperSeparator className="mx-4" />
            </StepperItem>
          ))}
        </StepperList>
        {orderSteps.map((step) => (
          <StepperContent
            className="bg-card text-card-foreground rounded border p-4"
            key={step.value}
            value={step.value}
          >
            {step.description}
          </StepperContent>
        ))}
      </Stepper>
    );
  }
});

export const RightToLeft = meta.story({
  render() {
    return (
      <Stepper defaultValue="account" dir="rtl" loop>
        <StepperList>
          {demoSteps.map((step) => (
            <StepperItem key={step.value} value={step.value}>
              <StepperTrigger aria-label={step.title}>
                <StepperIndicator />
              </StepperTrigger>
              <StepperSeparator />
            </StepperItem>
          ))}
        </StepperList>
        {demoSteps.map((step) => (
          <StepperContent
            className="bg-card text-card-foreground rounded border p-4"
            key={step.value}
            value={step.value}
          >
            {step.title}
          </StepperContent>
        ))}
      </Stepper>
    );
  }
});

Playground.test("Renders the list, the steps and the active content", async ({ canvas }) => {
  const root = canvas.getByRole("tablist").closest("[data-slot=stepper]");
  await expect(root).toHaveAttribute("data-orientation", "horizontal");
  await expect(canvas.getAllByRole("tab")).toHaveLength(4);
  await expect(canvas.getAllByRole("tab")[0]).toHaveAttribute("aria-selected", "true");
  await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Account Setup");
});

Playground.test("Clicking a trigger activates its step", async ({ args, canvas, userEvent }) => {
  const tabs = canvas.getAllByRole("tab");
  await userEvent.click(tabs[2] as HTMLElement);
  await expect(args.onValueChange).toHaveBeenCalledWith("payment");
  await expect(tabs[2]).toHaveAttribute("aria-current", "step");
  await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Payment Details");
});

Playground.test("Earlier steps show as completed with a check", async ({ canvas, canvasElement, userEvent }) => {
  await userEvent.click(canvas.getAllByRole("tab")[2] as HTMLElement);
  const indicators = canvasElement.querySelectorAll("[data-slot=stepper-indicator]");
  await expect(indicators[0]).toHaveAttribute("data-state", "completed");
  await expect(indicators[0]?.querySelector("svg")).not.toBeNull();
  await expect(indicators[2]).toHaveAttribute("data-state", "active");
  await expect(indicators[3]).toHaveTextContent("4");
});

Playground.test(
  "Separators follow progress and the last step has none",
  async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getAllByRole("tab")[1] as HTMLElement);
    const separators = canvasElement.querySelectorAll("[data-slot=stepper-separator]");
    await expect(separators).toHaveLength(3);
    await expect(separators[0]).toHaveAttribute("data-state", "completed");
    await expect(separators[1]).toHaveAttribute("data-state", "inactive");
    await expect(separators[2]).toHaveAttribute("data-state", "inactive");
  }
);

Playground.test("Arrow keys, Home and End move focus and activate steps", async ({ canvas, userEvent }) => {
  const tabs = canvas.getAllByRole("tab");
  await userEvent.tab();
  await waitFor(() => expect(tabs[0]).toHaveFocus());
  await userEvent.keyboard("{ArrowRight}");
  await waitFor(() => expect(tabs[1]).toHaveFocus());
  await expect(tabs[1]).toHaveAttribute("aria-selected", "true");
  await userEvent.keyboard("{End}");
  await waitFor(() => expect(tabs[3]).toHaveFocus());
  await userEvent.keyboard("{Home}");
  await waitFor(() => expect(tabs[0]).toHaveFocus());
  await expect(tabs[0]).toHaveAttribute("aria-selected", "true");
});

Vertical.test("Arrow Down moves to the next step, Arrow Right does not", async ({ canvas, userEvent }) => {
  const tabs = canvas.getAllByRole("tab");
  await userEvent.tab();
  await waitFor(() => expect(tabs[2]).toHaveFocus());
  await userEvent.keyboard("{ArrowRight}");
  await expect(tabs[2]).toHaveFocus();
  await userEvent.keyboard("{ArrowDown}");
  await waitFor(() => expect(tabs[3]).toHaveFocus());
  await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Delivered");
});

Horizontal.test("Next and Previous move a controlled stepper", async ({ args, canvas, userEvent, step }) => {
  const previous = canvas.getByRole("button", { name: "Previous" });
  const next = canvas.getByRole("button", { name: "Next" });
  await expect(previous).toBeDisabled();

  await step("Next goes to Delivery", async () => {
    await userEvent.click(next);
    await expect(args.onValueChange).toHaveBeenLastCalledWith("delivery");
    await expect(canvas.getByText(/active: delivery/)).toBeInTheDocument();
  });

  await step("Next on the last step is disabled", async () => {
    await userEvent.click(next);
    await expect(next).toBeDisabled();
  });

  await step("Previous goes back", async () => {
    await userEvent.click(previous);
    await expect(canvas.getByText(/active: delivery/)).toBeInTheDocument();
  });
});

Horizontal.test("A consumer onClick on a trigger keeps navigation working", async ({ canvas, userEvent }) => {
  onTriggerClick.mockClear();
  await userEvent.click(canvas.getByRole("tab", { name: /Confirm/ }));
  await expect(onTriggerClick).toHaveBeenCalledTimes(1);
  await expect(canvas.getByText(/active: confirm/)).toBeInTheDocument();
});

WithValidation.test(
  "Next waits for a valid step and Previous skips validation",
  async ({ canvas, userEvent, step }) => {
    await step("Invalid fields keep the step", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Next" }));
      await expect(await canvas.findByText("Username must be at least 3 characters")).toBeInTheDocument();
      await expect(canvas.getByLabelText("Username")).toBeInTheDocument();
    });

    await step("Valid fields move to the next step", async () => {
      await userEvent.type(canvas.getByLabelText("Username"), "jan_s");
      await userEvent.type(canvas.getByLabelText("Email"), "jan@example.com");
      await userEvent.click(canvas.getByRole("button", { name: "Next" }));
      await expect(await canvas.findByLabelText("Bio")).toBeInTheDocument();
    });

    await step("Previous goes back without validating the empty profile", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Previous" }));
      await expect(await canvas.findByLabelText("Username")).toHaveValue("jan_s");
    });
  }
);

WithForm.test("Next shows the errors of the current step", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Next" }));
  await expect(await canvas.findByText("First name must be at least 2 characters")).toBeInTheDocument();
  await expect(canvas.getByText("Step 1 of 3")).toBeInTheDocument();
});

WithCompletedSteps.test(
  "Toggling completed calls onValueComplete and keeps the step order",
  async ({ args, canvas, canvasElement, userEvent }) => {
    const items = canvasElement.querySelectorAll("[data-slot=stepper-item]");
    await expect(items[0]).toHaveAttribute("data-state", "completed");
    await expect(items[2]).toHaveAttribute("data-state", "active");
    await userEvent.click(canvas.getByRole("button", { name: "Mark Test as done" }));
    await expect(items[2]).toHaveAttribute("data-state", "completed");
    await expect(args.onValueComplete).toHaveBeenCalledWith("test", true);
    await expect(canvas.getAllByRole("tab")[2]).toHaveAttribute("aria-posinset", "3");
  }
);

WithDisabledSteps.test("A disabled step cannot be reached", async ({ canvas, userEvent }) => {
  const tabs = canvas.getAllByRole("tab");
  await expect(tabs[1]).toBeDisabled();
  await expect(tabs[1]?.closest("[data-slot=stepper-item]")).toHaveAttribute("data-disabled");
  await userEvent.tab();
  await waitFor(() => expect(tabs[0]).toHaveFocus());
  await userEvent.keyboard("{ArrowRight}");
  await waitFor(() => expect(tabs[2]).toHaveFocus());
});

ManualActivation.test("Arrow keys only move focus; Enter activates", async ({ canvas, userEvent }) => {
  const tabs = canvas.getAllByRole("tab");
  await userEvent.tab();
  await waitFor(() => expect(tabs[0]).toHaveFocus());
  await userEvent.keyboard("{ArrowRight}");
  await waitFor(() => expect(tabs[1]).toHaveFocus());
  await expect(tabs[1]).toHaveAttribute("aria-selected", "false");
  await userEvent.keyboard("{Enter}");
  await expect(tabs[1]).toHaveAttribute("aria-selected", "true");
});

WithCustomIndicator.test("Indicator children receive the step state", async ({ canvasElement }) => {
  const indicators = canvasElement.querySelectorAll("[data-slot=stepper-indicator]");
  await expect(indicators[0]).toHaveTextContent("✓");
  await expect(indicators[1]).toHaveTextContent("●");
  await expect(indicators[2]).toHaveTextContent("○");
});

NonInteractive.test("Clicking a trigger does not change the step", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("tab", { name: /Placed/ }));
  await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Your order is on its way to you");
});

RightToLeft.test("Arrow Left moves forward and focus loops", async ({ canvas, userEvent }) => {
  const tabs = canvas.getAllByRole("tab");
  await userEvent.tab();
  await waitFor(() => expect(tabs[0]).toHaveFocus());
  await userEvent.keyboard("{ArrowLeft}");
  await waitFor(() => expect(tabs[1]).toHaveFocus());
  await userEvent.keyboard("{End}");
  await waitFor(() => expect(tabs[3]).toHaveFocus());
  await userEvent.keyboard("{ArrowLeft}");
  await waitFor(() => expect(tabs[0]).toHaveFocus());
});
