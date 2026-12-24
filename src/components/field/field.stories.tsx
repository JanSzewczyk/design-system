import * as React from "react";

import { expect } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  Button,
  Checkbox,
  Input,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  Slider,
  Switch,
  Textarea
} from "~/components";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle
} from "./index";

const meta = preview.meta({
  argTypes: {
    orientation: { control: "inline-radio", options: ["vertical", "horizontal", "responsive"] }
  },
  component: Field,
  subcomponents: {
    FieldContent,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
    FieldTitle
  },
  tags: ["new", "!autodocs"],
  title: "Components/Field"
});

export const Playground = meta.story({
  args: { orientation: "vertical" },
  render: (args) => (
    <div className="w-full max-w-md">
      <form>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Payment Method</FieldLegend>
            <FieldDescription>All transactions are secure and encrypted</FieldDescription>
            <FieldGroup>
              <Field {...args}>
                <FieldLabel htmlFor="card-name">Name on Card</FieldLabel>
                <Input id="card-name" placeholder="Evil Rabbit" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="card-number">Card Number</FieldLabel>
                <Input id="card-number" placeholder="1234 5678 9012 3456" required />
                <FieldDescription>Enter your 16-digit card number</FieldDescription>
              </Field>
              <div className="grid grid-cols-3 gap-4">
                <Field>
                  <FieldLabel htmlFor="expiry-month">Month</FieldLabel>
                  <Select id="expiry-month" placeholder="MM">
                    <SelectContent>
                      <SelectItem value="01">01</SelectItem>
                      <SelectItem value="02">02</SelectItem>
                      <SelectItem value="03">03</SelectItem>
                      <SelectItem value="04">04</SelectItem>
                      <SelectItem value="05">05</SelectItem>
                      <SelectItem value="06">06</SelectItem>
                      <SelectItem value="07">07</SelectItem>
                      <SelectItem value="08">08</SelectItem>
                      <SelectItem value="09">09</SelectItem>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="11">11</SelectItem>
                      <SelectItem value="12">12</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="expiry-year">Year</FieldLabel>
                  <Select id="expiry-year" placeholder="YYYY">
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2025">2025</SelectItem>
                      <SelectItem value="2026">2026</SelectItem>
                      <SelectItem value="2027">2027</SelectItem>
                      <SelectItem value="2028">2028</SelectItem>
                      <SelectItem value="2029">2029</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="cvv">CVV</FieldLabel>
                  <Input id="cvv" placeholder="123" required />
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend>Billing Address</FieldLegend>
            <FieldDescription>The billing address associated with your payment method</FieldDescription>
            <FieldGroup>
              <Field orientation="horizontal">
                <Checkbox defaultChecked id="same-as-shipping" />
                <FieldLabel className="font-normal" htmlFor="same-as-shipping">
                  Same as shipping address
                </FieldLabel>
              </Field>
            </FieldGroup>
          </FieldSet>
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="comments">Comments</FieldLabel>
                <Textarea className="resize-none" id="comments" placeholder="Add any additional comments" />
              </Field>
            </FieldGroup>
          </FieldSet>
          <Field orientation="horizontal">
            <Button type="submit">Submit</Button>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
});

Playground.test("A label names its control", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByText("Name on Card"));
  await expect(canvas.getByRole("textbox", { name: "Name on Card" })).toHaveFocus();
  await expect(canvas.getByRole("combobox", { name: "Month" })).toBeVisible();
});

Playground.test("A legend names its fieldset", async ({ canvas }) => {
  await expect(canvas.getByRole("group", { name: "Payment Method" })).toHaveAttribute("data-slot", "field-set");
});

export const WithInput = meta.story({
  render: () => (
    <FieldSet className="w-full max-w-xs">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="input-username">Username</FieldLabel>
          <Input id="input-username" placeholder="Max Leiter" type="text" />
          <FieldDescription>Choose a unique username for your account.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-password">Password</FieldLabel>
          <FieldDescription>Must be at least 8 characters long.</FieldDescription>
          <Input id="input-password" placeholder="••••••••" type="password" />
        </Field>
      </FieldGroup>
    </FieldSet>
  )
});

export const WithTextarea = meta.story({
  render: () => (
    <FieldSet className="w-full max-w-xs">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="textarea-feedback">Feedback</FieldLabel>
          <Textarea id="textarea-feedback" placeholder="Your feedback helps us improve..." rows={4} />
          <FieldDescription>Share your thoughts about our service.</FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
});

export const WithSelect = meta.story({
  render: () => (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="select-department">Department</FieldLabel>
      <Select id="select-department" placeholder="Choose department">
        <SelectContent>
          <SelectItem value="engineering">Engineering</SelectItem>
          <SelectItem value="design">Design</SelectItem>
          <SelectItem value="marketing">Marketing</SelectItem>
          <SelectItem value="sales">Sales</SelectItem>
          <SelectItem value="support">Customer Support</SelectItem>
          <SelectItem value="hr">Human Resources</SelectItem>
          <SelectItem value="finance">Finance</SelectItem>
          <SelectItem value="operations">Operations</SelectItem>
        </SelectContent>
      </Select>
      <FieldDescription>Select your department or area of work.</FieldDescription>
    </Field>
  )
});

function PriceRangeField() {
  const [value, setValue] = React.useState([200, 800]);

  return (
    <Field className="w-full max-w-xs">
      <FieldTitle>Price Range</FieldTitle>
      <FieldDescription>
        Set your budget range ($
        <span className="font-medium tabular-nums">{value[0]}</span> -{" "}
        <span className="font-medium tabular-nums">{value[1]}</span>).
      </FieldDescription>
      <Slider
        className="mt-2 w-full"
        max={1000}
        min={0}
        onValueChange={setValue}
        step={10}
        thumbLabels={["Minimum price", "Maximum price"]}
        value={value}
      />
    </Field>
  );
}

export const WithSlider = meta.story({
  render: () => <PriceRangeField />
});

WithSlider.test("The description follows the slider", async ({ canvas, userEvent }) => {
  await userEvent.tab();
  await userEvent.keyboard("{ArrowRight}");
  await expect(canvas.getByRole("slider", { name: "Minimum price" })).toHaveAttribute("aria-valuenow", "210");
  await expect(canvas.getByText("210")).toBeVisible();
});

export const AddressFieldset = meta.story({
  render: () => (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Address Information</FieldLegend>
      <FieldDescription>We need your address to deliver your order.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="address-street">Street Address</FieldLabel>
          <Input id="address-street" placeholder="123 Main St" type="text" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="address-city">City</FieldLabel>
            <Input id="address-city" placeholder="New York" type="text" />
          </Field>
          <Field>
            <FieldLabel htmlFor="address-zip">Postal Code</FieldLabel>
            <Input id="address-zip" placeholder="90502" type="text" />
          </Field>
        </div>
      </FieldGroup>
    </FieldSet>
  )
});

export const WithCheckboxes = meta.story({
  render: () => (
    <FieldGroup className="w-full max-w-xs">
      <FieldSet>
        <FieldLegend variant="label">Show these items on the desktop</FieldLegend>
        <FieldDescription>Select the items you want to show on the desktop.</FieldDescription>
        <FieldGroup className="gap-3">
          <Field orientation="horizontal">
            <Checkbox id="desktop-hard-disks" />
            <FieldLabel className="font-normal" htmlFor="desktop-hard-disks">
              Hard disks
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="desktop-external-disks" />
            <FieldLabel className="font-normal" htmlFor="desktop-external-disks">
              External disks
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="desktop-cds" />
            <FieldLabel className="font-normal" htmlFor="desktop-cds">
              CDs, DVDs, and iPods
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="desktop-servers" />
            <FieldLabel className="font-normal" htmlFor="desktop-servers">
              Connected servers
            </FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
      <FieldSeparator />
      <Field orientation="horizontal">
        <Checkbox defaultChecked id="desktop-sync" />
        <FieldContent>
          <FieldLabel htmlFor="desktop-sync">Sync Desktop & Documents folders</FieldLabel>
          <FieldDescription>
            Your Desktop & Documents folders are being synced with iCloud Drive. You can access them from other devices.
          </FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  )
});

export const WithRadioGroup = meta.story({
  render: () => (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label">Subscription Plan</FieldLegend>
      <FieldDescription>Yearly and lifetime plans offer significant savings.</FieldDescription>
      <RadioGroup aria-label="Subscription Plan" defaultValue="monthly">
        <Field orientation="horizontal">
          <RadioGroupItem id="plan-monthly" value="monthly" />
          <FieldLabel className="font-normal" htmlFor="plan-monthly">
            Monthly ($9.99/month)
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem id="plan-yearly" value="yearly" />
          <FieldLabel className="font-normal" htmlFor="plan-yearly">
            Yearly ($99.99/year)
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem id="plan-lifetime" value="lifetime" />
          <FieldLabel className="font-normal" htmlFor="plan-lifetime">
            Lifetime ($299.99)
          </FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  )
});

export const WithSwitch = meta.story({
  render: () => (
    <Field className="w-fit" orientation="horizontal">
      <FieldLabel htmlFor="switch-2fa">Multi-factor authentication</FieldLabel>
      <Switch id="switch-2fa" />
    </Field>
  )
});

export const RadioChoiceCards = meta.story({
  render: () => (
    <FieldGroup className="w-full max-w-xs">
      <FieldSet>
        <FieldLegend variant="label">Compute Environment</FieldLegend>
        <FieldDescription>Select the compute environment for your cluster.</FieldDescription>
        <RadioGroup aria-label="Compute Environment" defaultValue="kubernetes">
          <FieldLabel htmlFor="radio-card-kubernetes">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>Kubernetes</FieldTitle>
                <FieldDescription>Run GPU workloads on a K8s cluster.</FieldDescription>
              </FieldContent>
              <RadioGroupItem id="radio-card-kubernetes" value="kubernetes" />
            </Field>
          </FieldLabel>
          <FieldLabel htmlFor="radio-card-vm">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>Virtual Machine</FieldTitle>
                <FieldDescription>Access a cluster to run GPU workloads.</FieldDescription>
              </FieldContent>
              <RadioGroupItem id="radio-card-vm" value="vm" />
            </Field>
          </FieldLabel>
        </RadioGroup>
      </FieldSet>
    </FieldGroup>
  )
});

RadioChoiceCards.test("Clicking anywhere on a card selects its radio", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByText("Access a cluster to run GPU workloads."));
  await expect(canvas.getByRole("radio", { name: /Virtual Machine/ })).toBeChecked();
  await expect(canvas.getByRole("radio", { name: /Kubernetes/ })).not.toBeChecked();
});

export const CheckboxChoiceCards = meta.story({
  render: () => (
    <FieldGroup className="w-full max-w-xs">
      <FieldSet>
        <FieldLegend variant="label">Compute Environment</FieldLegend>
        <FieldDescription>Select every environment your cluster can use.</FieldDescription>
        <FieldGroup data-slot="checkbox-group">
          <FieldLabel htmlFor="checkbox-card-kubernetes">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>Kubernetes</FieldTitle>
                <FieldDescription>Run GPU workloads on a K8s cluster.</FieldDescription>
              </FieldContent>
              <Checkbox defaultChecked id="checkbox-card-kubernetes" />
            </Field>
          </FieldLabel>
          <FieldLabel htmlFor="checkbox-card-vm">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>Virtual Machine</FieldTitle>
                <FieldDescription>Access a cluster to run GPU workloads.</FieldDescription>
              </FieldContent>
              <Checkbox id="checkbox-card-vm" />
            </Field>
          </FieldLabel>
        </FieldGroup>
      </FieldSet>
    </FieldGroup>
  )
});

CheckboxChoiceCards.test("The card shows the keyboard focus of its checkbox", async ({ canvas, userEvent }) => {
  const checkbox = canvas.getByRole("checkbox", { name: /Kubernetes/ });
  const card = checkbox.closest("label") as HTMLLabelElement;
  await expect(getComputedStyle(card).boxShadow).not.toContain("3px");
  await userEvent.tab();
  await expect(checkbox).toHaveFocus();
  await expect(getComputedStyle(card).boxShadow).toContain("3px");
  await expect(getComputedStyle(card).borderColor).toBe(getComputedStyle(card).getPropertyValue("--ring"));
  card.parentElement?.classList.add("dark");
  await expect(getComputedStyle(card).borderColor).toBe(getComputedStyle(card).getPropertyValue("--ring"));
});

export const SwitchChoiceCards = meta.story({
  render: () => (
    <FieldGroup className="w-full max-w-xs">
      <FieldLabel htmlFor="switch-card-share">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Share across devices</FieldTitle>
            <FieldDescription>Focus is shared across devices, and turns off when you leave the app.</FieldDescription>
          </FieldContent>
          <Switch id="switch-card-share" />
        </Field>
      </FieldLabel>
      <FieldLabel htmlFor="switch-card-notifications">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Enable notifications</FieldTitle>
            <FieldDescription>Receive notifications when focus mode is on or off.</FieldDescription>
          </FieldContent>
          <Switch defaultChecked id="switch-card-notifications" />
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
});

export const GroupedFields = meta.story({
  render: () => (
    <FieldGroup className="w-full max-w-xs">
      <FieldSet>
        <FieldLegend variant="label">Responses</FieldLegend>
        <FieldDescription>
          Get notified when a request that takes time is ready, like research or image generation.
        </FieldDescription>
        <FieldGroup data-slot="checkbox-group">
          <Field orientation="horizontal">
            <Checkbox defaultChecked disabled id="responses-push" />
            <FieldLabel className="font-normal" htmlFor="responses-push">
              Push notifications
            </FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
      <FieldSeparator />
      <FieldSet>
        <FieldLegend variant="label">Tasks</FieldLegend>
        <FieldDescription>
          Get notified when tasks you&apos;ve created have updates. <a href="#tasks">Manage tasks</a>
        </FieldDescription>
        <FieldGroup data-slot="checkbox-group">
          <Field orientation="horizontal">
            <Checkbox id="tasks-push" />
            <FieldLabel className="font-normal" htmlFor="tasks-push">
              Push notifications
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="tasks-email" />
            <FieldLabel className="font-normal" htmlFor="tasks-email">
              Email notifications
            </FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
    </FieldGroup>
  )
});

export const WithSeparatorAndLegend = meta.story({
  render: () => (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend>Sign in</FieldLegend>
      <FieldGroup>
        <Field>
          <Button variant="outline">Continue with single sign-on</Button>
        </Field>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Field>
          <FieldLabel htmlFor="sign-in-email">Email</FieldLabel>
          <Input id="sign-in-email" placeholder="name@example.com" type="email" />
        </Field>
      </FieldGroup>
    </FieldSet>
  )
});

export const Horizontal = meta.story({
  render: () => (
    <Field className="max-w-md" orientation="horizontal">
      <FieldLabel htmlFor="horizontal-name">Name</FieldLabel>
      <FieldContent>
        <Input id="horizontal-name" placeholder="John Doe" />
      </FieldContent>
    </Field>
  )
});

Horizontal.test("Lays the label and the control out in a row", async ({ canvas }) => {
  const field = canvas.getByRole("group");
  await expect(field).toHaveAttribute("data-orientation", "horizontal");
  await expect(getComputedStyle(field).flexDirection).toBe("row");
});

export const Responsive = meta.story({
  render: () => (
    <form className="w-full max-w-lg">
      <FieldSet>
        <FieldLegend>Profile</FieldLegend>
        <FieldDescription>Fill in your profile information.</FieldDescription>
        <FieldGroup data-testid="profile-fields">
          <Field orientation="responsive">
            <FieldContent>
              <FieldLabel htmlFor="responsive-name">Name</FieldLabel>
              <FieldDescription>Provide your full name for identification</FieldDescription>
            </FieldContent>
            <Input id="responsive-name" placeholder="Evil Rabbit" required />
          </Field>
          <Field orientation="responsive">
            <Button type="submit">Submit</Button>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  )
});

Responsive.test("Changes from a column to a row with the width of its group", async ({ canvas }) => {
  const group = canvas.getByTestId("profile-fields");
  const field = group.querySelector("[data-slot=field]") as HTMLElement;
  group.style.width = "320px";
  await expect(getComputedStyle(field).flexDirection).toBe("column");
  group.style.width = "480px";
  await expect(getComputedStyle(field).flexDirection).toBe("row");
});

export const Invalid = meta.story({
  render: () => (
    <Field className="max-w-xs" data-invalid>
      <FieldLabel htmlFor="invalid-email">Email</FieldLabel>
      <Input aria-describedby="invalid-email-error" id="invalid-email" invalid type="email" />
      <FieldError id="invalid-email-error">Enter a valid email address.</FieldError>
    </Field>
  )
});

Invalid.test("The error describes the invalid input", async ({ canvas }) => {
  const input = canvas.getByRole("textbox", { name: "Email" });
  await expect(input).toBeInvalid();
  await expect(input).toHaveAccessibleDescription("Enter a valid email address.");
  await expect(canvas.getByRole("alert")).toHaveTextContent("Enter a valid email address.");
});

export const ErrorDeduplication = meta.story({
  render: () => (
    <Field className="max-w-xs" data-invalid>
      <FieldLabel htmlFor="errors-password">Password</FieldLabel>
      <Input aria-describedby="errors-password-error" id="errors-password" invalid type="password" />
      <FieldError
        errors={[
          { message: "Password is required" },
          undefined,
          { message: "Password is required" },
          { message: "Password must be at least 8 characters" }
        ]}
        id="errors-password-error"
      />
    </Field>
  )
});

ErrorDeduplication.test("Lists each distinct message once", async ({ canvas }) => {
  const items = canvas.getAllByRole("listitem");
  await expect(items.map((item) => item.textContent)).toEqual([
    "Password is required",
    "Password must be at least 8 characters"
  ]);
});

function UsernameForm() {
  const [errors, setErrors] = React.useState<{ message: string }[]>([]);
  const isInvalid = errors.length > 0;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const username = String(new FormData(event.currentTarget).get("username"));
    setErrors(username.length < 3 ? [{ message: "Use at least 3 characters." }] : []);
  }

  return (
    <form className="w-full max-w-xs" onSubmit={handleSubmit}>
      <FieldGroup>
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor="validation-username">Username</FieldLabel>
          <Input
            aria-describedby={isInvalid ? "validation-username-error" : undefined}
            id="validation-username"
            invalid={isInvalid}
            name="username"
          />
          <FieldError errors={errors} id="validation-username-error" />
        </Field>
        <Button type="submit">Save</Button>
      </FieldGroup>
    </form>
  );
}

export const ValidationOnSubmit = meta.story({
  render: () => <UsernameForm />
});

ValidationOnSubmit.test("Shows the error on submit and removes it once fixed", async ({ canvas, step, userEvent }) => {
  const input = canvas.getByRole("textbox", { name: "Username" });
  const save = canvas.getByRole("button", { name: "Save" });
  await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
  await step("Submit a short username", async () => {
    await userEvent.type(input, "ab");
    await userEvent.click(save);
    await expect(canvas.getByRole("alert")).toHaveTextContent("Use at least 3 characters.");
    await expect(input).toBeInvalid();
  });
  await step("Submit a valid username", async () => {
    await userEvent.type(input, "c");
    await userEvent.click(save);
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
    await expect(input).toBeValid();
  });
});

export const Disabled = meta.story({
  render: () => (
    <FieldGroup className="w-full max-w-xs">
      <Field data-disabled>
        <FieldLabel htmlFor="disabled-workspace">Workspace</FieldLabel>
        <Input defaultValue="Acme Inc." disabled id="disabled-workspace" />
      </Field>
      <FieldLabel htmlFor="disabled-card">
        <Field data-disabled orientation="horizontal">
          <FieldContent>
            <FieldTitle>Virtual Machine</FieldTitle>
            <FieldDescription>Not available on your plan.</FieldDescription>
          </FieldContent>
          <Checkbox disabled id="disabled-card" />
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
});

Disabled.test("Dims the label and the title of a disabled field", async ({ canvas }) => {
  await expect(canvas.getByRole("textbox", { name: "Workspace" })).toBeDisabled();
  await expect(getComputedStyle(canvas.getByText("Workspace")).opacity).toBe("0.5");
  await expect(getComputedStyle(canvas.getByText("Virtual Machine")).opacity).toBe("0.5");
});

export const RightToLeft = meta.story({
  render: () => (
    <div className="w-full max-w-md" dir="rtl" lang="ar">
      <form>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>طريقة الدفع</FieldLegend>
            <FieldDescription>جميع المعاملات آمنة ومشفرة</FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="card-name-rtl">الاسم على البطاقة</FieldLabel>
                <Input id="card-name-rtl" placeholder="Evil Rabbit" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="card-number-rtl">رقم البطاقة</FieldLabel>
                <Input id="card-number-rtl" placeholder="1234 5678 9012 3456" required />
                <FieldDescription>أدخل رقم البطاقة المكون من 16 رقمًا</FieldDescription>
              </Field>
              <div className="grid grid-cols-3 gap-4">
                <Field>
                  <FieldLabel htmlFor="expiry-month-rtl">الشهر</FieldLabel>
                  <Select dir="rtl" id="expiry-month-rtl" placeholder="ش.ش">
                    <SelectContent>
                      <SelectItem value="01">٠١</SelectItem>
                      <SelectItem value="02">٠٢</SelectItem>
                      <SelectItem value="03">٠٣</SelectItem>
                      <SelectItem value="04">٠٤</SelectItem>
                      <SelectItem value="05">٠٥</SelectItem>
                      <SelectItem value="06">٠٦</SelectItem>
                      <SelectItem value="07">٠٧</SelectItem>
                      <SelectItem value="08">٠٨</SelectItem>
                      <SelectItem value="09">٠٩</SelectItem>
                      <SelectItem value="10">١٠</SelectItem>
                      <SelectItem value="11">١١</SelectItem>
                      <SelectItem value="12">١٢</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="expiry-year-rtl">السنة</FieldLabel>
                  <Select dir="rtl" id="expiry-year-rtl" placeholder="YYYY">
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2025">2025</SelectItem>
                      <SelectItem value="2026">2026</SelectItem>
                      <SelectItem value="2027">2027</SelectItem>
                      <SelectItem value="2028">2028</SelectItem>
                      <SelectItem value="2029">2029</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="cvv-rtl">CVV</FieldLabel>
                  <Input id="cvv-rtl" placeholder="123" required />
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend>عنوان الفوترة</FieldLegend>
            <FieldDescription>عنوان الفوترة المرتبط بطريقة الدفع الخاصة بك</FieldDescription>
            <FieldGroup>
              <Field orientation="horizontal">
                <Checkbox defaultChecked id="same-as-shipping-rtl" />
                <FieldLabel className="font-normal" htmlFor="same-as-shipping-rtl">
                  نفس عنوان الشحن
                </FieldLabel>
              </Field>
            </FieldGroup>
          </FieldSet>
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="comments-rtl">تعليقات</FieldLabel>
                <Textarea className="resize-none" id="comments-rtl" placeholder="أضف أي تعليقات إضافية" />
              </Field>
            </FieldGroup>
          </FieldSet>
          <Field orientation="horizontal">
            <Button type="submit">إرسال</Button>
            <Button type="button" variant="outline">
              إلغاء
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
});

RightToLeft.test("Aligns the description to the right", async ({ canvas }) => {
  await expect(getComputedStyle(canvas.getByText("أدخل رقم البطاقة المكون من 16 رقمًا")).textAlign).toBe("start");
});
