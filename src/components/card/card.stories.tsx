import * as React from "react";
import { expect } from "storybook/test";

import preview from "~/.storybook/preview";
import { Badge, Button, Input, Label, ToggleGroup, ToggleGroupItem } from "~/components";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from ".";

const meta = preview.meta({
  argTypes: { size: { control: "inline-radio", options: ["default", "sm"] } },
  component: Card,
  decorators: [(Story) => <div className="max-w-lg">{Story()}</div>],
  subcomponents: { CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle },
  tags: ["new", "!autodocs"],
  title: "Components/Card"
});

function LoginFormContent({ idPrefix }: { idPrefix: string }) {
  return (
    <>
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>Enter your email below to login to your account</CardDescription>
        <CardAction>
          <Button variant="link">Sign Up</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor={`${idPrefix}-email`}>Email</Label>
              <Input id={`${idPrefix}-email`} placeholder="m@example.com" required type="email" />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor={`${idPrefix}-password`}>Password</Label>
                <a className="ml-auto inline-block text-sm underline-offset-4 hover:underline" href="#">
                  Forgot your password?
                </a>
              </div>
              <Input id={`${idPrefix}-password`} required type="password" />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button className="w-full" type="submit">
          Login
        </Button>
        <Button className="w-full" variant="outline">
          Login with Google
        </Button>
      </CardFooter>
    </>
  );
}

export const Playground = meta.story({
  args: { size: "default" },
  render(args) {
    return (
      <Card className="w-full max-w-sm" {...args}>
        <LoginFormContent idPrefix="playground" />
      </Card>
    );
  }
});

export const LoginForm = meta.story({
  render: () => (
    <Card className="w-full max-w-sm">
      <LoginFormContent idPrefix="login" />
    </Card>
  )
});

LoginForm.test("Footer rounds the card's bottom corners", async ({ canvas }) => {
  const footer = canvas.getByRole("button", { name: "Login" }).closest("[data-slot=card-footer]");
  await expect(footer).toHaveStyle({ borderBottomLeftRadius: "4px", borderBottomRightRadius: "4px" });
});

LoginForm.test("Uses the 16px default spacing", async ({ canvas }) => {
  const card = canvas.getByText("Login to your account").closest("[data-slot=card]");
  await expect(card).toHaveAttribute("data-size", "default");
  await expect(card).toHaveStyle({ paddingTop: "16px" });
});

export const SmallSize = meta.story({
  render: () => (
    <Card className="mx-auto w-full max-w-sm" size="sm">
      <CardHeader>
        <CardTitle>Small Card</CardTitle>
        <CardDescription>This card uses the small size variant.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>The size prop set to &quot;sm&quot; gives a more compact appearance.</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" size="sm" variant="outline">
          Action
        </Button>
      </CardFooter>
    </Card>
  )
});

SmallSize.test("Uses the 12px small spacing", async ({ canvas }) => {
  const card = canvas.getByText("Small Card").closest("[data-slot=card]");
  await expect(card).toHaveAttribute("data-size", "sm");
  await expect(card).toHaveStyle({ paddingTop: "12px" });
});

const spacingOptions = [
  { className: "[--card-spacing:--spacing(4)]", label: "16px", value: "4" },
  { className: "[--card-spacing:--spacing(5)]", label: "20px", value: "5" },
  { className: "[--card-spacing:--spacing(6)]", label: "24px", value: "6" },
  { className: "[--card-spacing:--spacing(8)]", label: "32px", value: "8" }
];

export const SpacingVariable = meta.story({
  render() {
    const [spacing, setSpacing] = React.useState("4");
    const selected = spacingOptions.find((option) => option.value === spacing);

    return (
      <div className="mx-auto grid w-full max-w-sm gap-4">
        <ToggleGroup
          className="justify-center"
          onValueChange={(value) => {
            if (value) {
              setSpacing(value);
            }
          }}
          size="sm"
          type="single"
          value={spacing}
          variant="outline"
        >
          {spacingOptions.map((option) => (
            <ToggleGroupItem key={option.value} value={option.value}>
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Card className={selected?.className}>
          <LoginFormContent idPrefix="spacing" />
        </Card>
      </div>
    );
  }
});

SpacingVariable.test("Choosing 32px sets the card spacing to 32px", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("radio", { name: "32px" }));
  const card = canvas.getByText("Login to your account").closest("[data-slot=card]");
  await expect(card).toHaveStyle({ paddingTop: "32px" });
});

export const EdgeToEdgeContent = meta.story({
  render: () => (
    <Card className="mx-auto w-full max-w-sm">
      <CardHeader>
        <CardTitle>Terms of Service</CardTitle>
        <CardDescription>Review the terms before accepting the agreement.</CardDescription>
      </CardHeader>
      <CardContent className="-mb-(--card-spacing)">
        <div className="bg-muted/50 border-border -mx-(--card-spacing) max-h-48 space-y-4 overflow-y-scroll border-t px-(--card-spacing) py-4 text-sm leading-relaxed">
          <p>
            These terms govern your use of the workspace, including access to shared documents, project files, and
            collaboration tools.
          </p>
          <p>
            You are responsible for the content you upload and for ensuring that your team has the appropriate
            permissions to view or edit it.
          </p>
          <p>
            We may update features or limits as the service evolves. When those changes materially affect your workflow,
            we will notify your workspace administrators.
          </p>
          <p>
            By continuing, you agree to keep your account credentials secure and to follow your organization&apos;s
            acceptable use policies.
          </p>
        </div>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">Decline</Button>
        <Button>Accept</Button>
      </CardFooter>
    </Card>
  )
});

export const WithImage = meta.story({
  render: () => (
    <Card className="relative mx-auto w-full max-w-sm">
      <img
        alt="Event cover"
        className="relative z-20 aspect-video w-full object-cover grayscale"
        src="https://avatar.vercel.sh/design-systems-meetup"
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">Featured</Badge>
        </CardAction>
        <CardTitle>Design systems meetup</CardTitle>
        <CardDescription>A practical talk on component APIs, accessibility, and shipping faster.</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button className="w-full">View Event</Button>
      </CardFooter>
    </Card>
  )
});

WithImage.test("Image sits flush at the top of the card", async ({ canvas }) => {
  const card = canvas.getByRole("img", { name: "Event cover" }).closest("[data-slot=card]");
  await expect(card).toHaveStyle({ paddingTop: "0px" });
});

export const RightToLeft = meta.story({
  render: () => (
    <Card className="w-full max-w-sm" dir="rtl" lang="ar">
      <CardHeader>
        <CardTitle>تسجيل الدخول إلى حسابك</CardTitle>
        <CardDescription>أدخل بريدك الإلكتروني أدناه لتسجيل الدخول إلى حسابك</CardDescription>
        <CardAction>
          <Button variant="link">إنشاء حساب</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="rtl-email">البريد الإلكتروني</Label>
              <Input id="rtl-email" placeholder="m@example.com" required type="email" />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="rtl-password">كلمة المرور</Label>
                <a className="ms-auto inline-block text-sm underline-offset-4 hover:underline" href="#">
                  نسيت كلمة المرور؟
                </a>
              </div>
              <Input id="rtl-password" required type="password" />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button className="w-full" type="submit">
          تسجيل الدخول
        </Button>
        <Button className="w-full" variant="outline">
          تسجيل الدخول باستخدام Google
        </Button>
      </CardFooter>
    </Card>
  )
});

RightToLeft.test("Header action sits left of the title", async ({ canvas }) => {
  const action = canvas.getByRole("button", { name: "إنشاء حساب" });
  const title = canvas.getByText("تسجيل الدخول إلى حسابك");
  await expect(action.getBoundingClientRect().right).toBeLessThan(title.getBoundingClientRect().left);
});
