import * as React from "react";
import { expect, fn, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./index";

const meta = preview.meta({
  component: Accordion,
  subcomponents: { AccordionContent, AccordionItem, AccordionTrigger },
  tags: ["new", "!autodocs"],
  title: "Components/Accordion"
});

export const Playground = meta.story({
  args: {
    className: "max-w-lg",
    collapsible: true,
    defaultValue: "shipping",
    disabled: false,
    onValueChange: fn(),
    orientation: "vertical",
    type: "single"
  },
  render(args) {
    return (
      <Accordion {...args}>
        <AccordionItem value="shipping">
          <AccordionTrigger>What are your shipping options?</AccordionTrigger>
          <AccordionContent>
            We offer standard (5-7 days), express (2-3 days), and overnight shipping. Free shipping on international
            orders.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns">
          <AccordionTrigger>What is your return policy?</AccordionTrigger>
          <AccordionContent>
            Returns accepted within 30 days. Items must be unused and in original packaging. Refunds processed within
            5-7 business days.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="support">
          <AccordionTrigger>How can I contact customer support?</AccordionTrigger>
          <AccordionContent>
            Reach us via email, live chat, or phone. We respond within 24 hours during business days.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }
});

Playground.test("Clicking the open trigger closes its content", async ({ args, canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "What are your shipping options?" });
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await userEvent.click(trigger);
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await waitFor(() => expect(canvas.queryByText(/we offer standard/i)).not.toBeInTheDocument());
  await expect(args.onValueChange).toHaveBeenLastCalledWith("");
});

Playground.test("Opening an item closes the one that was open", async ({ args, canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "What is your return policy?" }));
  const region = canvas.getByRole("region", { name: "What is your return policy?" });
  await waitFor(() => expect(region).toBeVisible());
  await waitFor(() => expect(canvas.queryByText(/we offer standard/i)).not.toBeInTheDocument());
  await expect(args.onValueChange).toHaveBeenLastCalledWith("returns");
});

Playground.test("Enter and Space toggle the focused item", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "What is your return policy?" });
  trigger.focus();
  await userEvent.keyboard("{Enter}");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await userEvent.keyboard(" ");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

Playground.test("Arrow keys, Home and End move focus between triggers", async ({ canvas, userEvent }) => {
  const [first, second, last] = canvas.getAllByRole("button");
  first?.focus();
  await userEvent.keyboard("{ArrowDown}");
  await expect(second).toHaveFocus();
  await userEvent.keyboard("{End}");
  await expect(last).toHaveFocus();
  await userEvent.keyboard("{ArrowDown}");
  await expect(first).toHaveFocus();
  await userEvent.keyboard("{ArrowUp}");
  await expect(last).toHaveFocus();
  await userEvent.keyboard("{Home}");
  await expect(first).toHaveFocus();
});

Playground.test("The chevron points up on the open item and down on a closed one", async ({ canvas }) => {
  const [open, closed] = canvas.getAllByRole("button");
  const visibleIcons = (trigger?: HTMLElement) =>
    Array.from(trigger?.querySelectorAll("[data-slot=accordion-trigger-icon]") ?? [])
      .filter((icon) => getComputedStyle(icon).display !== "none")
      .map((icon) => (icon.classList.contains("lucide-chevron-up") ? "up" : "down"));
  await expect(visibleIcons(open)).toEqual(["up"]);
  await expect(visibleIcons(closed)).toEqual(["down"]);
});

const accountItems = [
  {
    content:
      "Click on 'Forgot Password' on the login page, enter your email address, and we'll send you a link to reset your password. The link will expire in 24 hours.",
    trigger: "How do I reset my password?",
    value: "item-1"
  },
  {
    content:
      "Yes, you can upgrade or downgrade your plan at any time from your account settings. Changes will be reflected in your next billing cycle.",
    trigger: "Can I change my subscription plan?",
    value: "item-2"
  },
  {
    content:
      "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our payment partners.",
    trigger: "What payment methods do you accept?",
    value: "item-3"
  }
];

export const Single = meta.story({
  args: {
    className: "max-w-lg",
    collapsible: true,
    defaultValue: "item-1",
    type: "single"
  },
  render(args) {
    return (
      <Accordion {...args}>
        {accountItems.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    );
  }
});

const settingsItems = [
  {
    content:
      "Manage how you receive notifications. You can enable email alerts for updates or push notifications for mobile devices.",
    trigger: "Notification Settings",
    value: "notifications"
  },
  {
    content:
      "Control your privacy settings and security preferences. Enable two-factor authentication, manage connected devices, review active sessions, and configure data sharing preferences. You can also download your data or delete your account.",
    trigger: "Privacy & Security",
    value: "privacy"
  },
  {
    content:
      "View your current plan, payment history, and upcoming invoices. Update your payment method, change your subscription tier, or cancel your subscription.",
    trigger: "Billing & Subscription",
    value: "billing"
  }
];

export const Multiple = meta.story({
  args: {
    className: "max-w-lg",
    defaultValue: ["notifications"],
    onValueChange: fn(),
    type: "multiple"
  },
  render(args) {
    return (
      <Accordion {...args}>
        {settingsItems.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    );
  }
});

Multiple.test("Opening an item keeps the others open", async ({ args, canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Privacy & Security" }));
  await expect(canvas.getByRole("button", { name: "Notification Settings" })).toHaveAttribute("aria-expanded", "true");
  await expect(canvas.getByRole("button", { name: "Privacy & Security" })).toHaveAttribute("aria-expanded", "true");
  await expect(args.onValueChange).toHaveBeenLastCalledWith(["notifications", "privacy"]);
});

export const AlwaysOneOpen = meta.story({
  args: {
    className: "max-w-lg",
    defaultValue: "item-1",
    type: "single"
  },
  render(args) {
    return (
      <Accordion {...args}>
        {accountItems.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    );
  }
});

AlwaysOneOpen.test("The open item cannot be closed", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "How do I reset my password?" });
  await expect(trigger).toHaveAttribute("aria-disabled", "true");
  await userEvent.click(trigger);
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
});

export const WithDisabledItem = meta.story({
  args: {
    className: "w-full",
    collapsible: true,
    type: "single"
  },
  render(args) {
    return (
      <Accordion {...args}>
        <AccordionItem value="item-1">
          <AccordionTrigger>Can I access my account history?</AccordionTrigger>
          <AccordionContent>
            Yes, you can view your complete account history including all transactions, plan changes, and support
            tickets in the Account History section of your dashboard.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem disabled value="item-2">
          <AccordionTrigger>Premium feature information</AccordionTrigger>
          <AccordionContent>
            This section contains information about premium features. Upgrade your plan to access this content.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>How do I update my email address?</AccordionTrigger>
          <AccordionContent>
            You can update your email address in your account settings. You&apos;ll receive a verification email at your
            new address to confirm the change.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }
});

WithDisabledItem.test("Arrow Down skips the disabled item", async ({ canvas, userEvent }) => {
  await expect(canvas.getByRole("button", { name: "Premium feature information" })).toBeDisabled();
  canvas.getByRole("button", { name: "Can I access my account history?" }).focus();
  await userEvent.keyboard("{ArrowDown}");
  await expect(canvas.getByRole("button", { name: "How do I update my email address?" })).toHaveFocus();
});

const productItems = [
  {
    content:
      "We offer monthly and annual subscription plans. Billing is charged at the beginning of each cycle, and you can cancel anytime. All plans include automatic backups, 24/7 support, and unlimited team members.",
    trigger: "How does billing work?",
    value: "billing"
  },
  {
    content:
      "Yes. We use end-to-end encryption, SOC 2 Type II compliance, and regular third-party security audits. All data is encrypted at rest and in transit using industry-standard protocols.",
    trigger: "Is my data secure?",
    value: "security"
  },
  {
    content:
      "We integrate with 500+ popular tools including Slack, Zapier, Salesforce, HubSpot, and more. You can also build custom integrations using our REST API and webhooks.",
    trigger: "What integrations do you support?",
    value: "integration"
  }
];

export const WithBorders = meta.story({
  args: {
    className: "max-w-lg rounded border",
    collapsible: true,
    defaultValue: "billing",
    type: "single"
  },
  render(args) {
    return (
      <Accordion {...args}>
        {productItems.map((item) => (
          <AccordionItem className="border-b px-4 last:border-b-0" key={item.value} value={item.value}>
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    );
  }
});

const subscriptionItems = [
  {
    content:
      "We offer three subscription tiers: Starter ($9/month), Professional ($29/month), and Enterprise ($99/month). Each plan includes increasing storage limits, API access, priority support, and team collaboration features.",
    trigger: "What subscription plans do you offer?",
    value: "plans"
  },
  {
    content:
      "Billing occurs automatically at the start of each billing cycle. We accept all major credit cards, PayPal, and ACH transfers for enterprise customers. You'll receive an invoice via email after each payment.",
    trigger: "How does billing work?",
    value: "billing"
  },
  {
    content:
      "You can cancel your subscription anytime from your account settings. There are no cancellation fees or penalties. Your access will continue until the end of your current billing period.",
    trigger: "How do I cancel my subscription?",
    value: "cancel"
  }
];

export const InCard = meta.story({
  args: {
    collapsible: true,
    defaultValue: "plans",
    type: "single"
  },
  render(args) {
    return (
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Subscription & Billing</CardTitle>
          <CardDescription>Common questions about your account, plans, payments and cancellations.</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion {...args}>
            {subscriptionItems.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger>{item.trigger}</AccordionTrigger>
                <AccordionContent>{item.content}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    );
  }
});

export const Controlled = meta.story({
  args: { type: "single" },
  render() {
    const [step, setStep] = React.useState("address");

    return (
      <Accordion className="max-w-lg" onValueChange={setStep} type="single" value={step}>
        <AccordionItem value="address">
          <AccordionTrigger>Delivery address</AccordionTrigger>
          <AccordionContent>
            <p>Your order ships to the address saved in your profile.</p>
            <Button onClick={() => setStep("payment")} size="sm">
              Continue to payment
            </Button>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger>Payment</AccordionTrigger>
          <AccordionContent>You pay with the card saved in your profile.</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }
});

Controlled.test("A button in the content opens the next item", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Continue to payment" }));
  await expect(canvas.getByRole("button", { name: "Payment" })).toHaveAttribute("aria-expanded", "true");
  await expect(canvas.getByRole("button", { name: "Delivery address" })).toHaveAttribute("aria-expanded", "false");
});

export const GrowingContent = meta.story({
  args: { className: "max-w-lg", collapsible: true, type: "single" },
  render(args) {
    const [orders, setOrders] = React.useState(["Desk lamp"]);

    return (
      <Accordion {...args}>
        <AccordionItem value="orders">
          <AccordionTrigger>Recent orders</AccordionTrigger>
          <AccordionContent>
            {orders.map((order) => (
              <p key={order}>{order}</p>
            ))}
            <Button
              onClick={() => setOrders(["Desk lamp", "Office chair", "Notebook", "Monitor arm"])}
              size="sm"
              variant="outline"
            >
              Show all
            </Button>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }
});

GrowingContent.test("Content that grows while open is not cut off", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Recent orders" }));
  const region = canvas.getByRole("region", { name: "Recent orders" });
  await waitFor(() => expect(region.getAnimations()).toHaveLength(0));
  const heightBefore = region.clientHeight;
  await userEvent.click(canvas.getByRole("button", { name: "Show all" }));
  await expect(canvas.getByText("Monitor arm")).toBeVisible();
  await expect(region.clientHeight).toBeGreaterThan(heightBefore);
  await expect(region.scrollHeight).toBeLessThanOrEqual(region.clientHeight);
});

const arabicItems = [
  {
    content:
      "انقر على 'نسيت كلمة المرور' في صفحة تسجيل الدخول، أدخل عنوان بريدك الإلكتروني، وسنرسل لك رابطًا لإعادة تعيين كلمة المرور. سينتهي صلاحية الرابط خلال 24 ساعة.",
    trigger: "كيف يمكنني إعادة تعيين كلمة المرور؟",
    value: "item-1"
  },
  {
    content: "نعم، يمكنك ترقية أو تخفيض خطتك في أي وقت من إعدادات حسابك. ستظهر التغييرات في دورة الفوترة التالية.",
    trigger: "هل يمكنني تغيير خطة الاشتراك الخاصة بي؟",
    value: "item-2"
  },
  {
    content:
      "نقبل جميع بطاقات الائتمان الرئيسية و PayPal والتحويلات المصرفية. تتم معالجة جميع المدفوعات بأمان من خلال شركاء الدفع لدينا.",
    trigger: "ما هي طرق الدفع التي تقبلونها؟",
    value: "item-3"
  }
];

export const RightToLeft = meta.story({
  args: {
    className: "max-w-md",
    collapsible: true,
    defaultValue: "item-1",
    type: "single"
  },
  render(args) {
    return (
      <div dir="rtl">
        <Accordion {...args} dir="rtl">
          {arabicItems.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger>{item.trigger}</AccordionTrigger>
              <AccordionContent>{item.content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    );
  }
});

RightToLeft.test("The chevron sits at the left edge of the trigger", async ({ canvas }) => {
  const trigger = canvas.getByRole("button", { name: "هل يمكنني تغيير خطة الاشتراك الخاصة بي؟" });
  const icon = trigger.querySelector(".lucide-chevron-down");
  const gap = (icon?.getBoundingClientRect().left ?? Number.NaN) - trigger.getBoundingClientRect().left;
  await expect(gap).toBeLessThan(4);
});
