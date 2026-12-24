import { AppWindowIcon, CodeIcon } from "lucide-react";
import * as React from "react";
import { expect, fn } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./index";

const meta = preview.meta({
  argTypes: {
    activationMode: { control: "select", options: ["automatic", "manual"] },
    dir: { control: "select", options: ["ltr", "rtl"] },
    orientation: { control: "select", options: ["horizontal", "vertical"] }
  },
  component: Tabs,
  subcomponents: { TabsContent, TabsList, TabsTrigger },
  tags: ["new", "!autodocs"],
  title: "Components/Tabs"
});

export const Playground = meta.story({
  args: {
    activationMode: "automatic",
    className: "w-[400px]",
    defaultValue: "overview",
    dir: "ltr",
    onValueChange: fn(),
    orientation: "horizontal"
  },
  render(args) {
    return (
      <Tabs {...args}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardTitle>Overview</CardTitle>
              <CardDescription>
                View your key metrics and recent project activity. Track progress across all your active projects.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              You have 12 active projects and 3 pending tasks.
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Analytics</CardTitle>
              <CardDescription>
                Track performance and user engagement metrics. Monitor trends and identify growth opportunities.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Page views are up 25% compared to last month.
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Reports</CardTitle>
              <CardDescription>
                Generate and download your detailed reports. Export data in multiple formats for analysis.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              You have 5 reports ready and available to export.
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
              <CardDescription>
                Manage your account preferences and options. Customize your experience to fit your needs.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Configure notifications, security, and themes.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    );
  }
});

Playground.test("The default tab is selected and names the visible panel", async ({ canvas }) => {
  const tab = canvas.getByRole("tab", { name: "Overview" });
  const panel = canvas.getByRole("tabpanel", { name: "Overview" });
  await expect(tab).toHaveAttribute("aria-selected", "true");
  await expect(tab).toHaveAttribute("aria-controls", panel.id);
  await expect(panel).toBeVisible();
});

Playground.test("Clicking a tab replaces the panel and calls onValueChange", async ({ args, canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("tab", { name: "Analytics" }));
  await expect(canvas.getByRole("tabpanel", { name: "Analytics" })).toBeVisible();
  await expect(canvas.getAllByRole("tabpanel")).toHaveLength(1);
  await expect(canvas.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "false");
  await expect(args.onValueChange).toHaveBeenCalledExactlyOnceWith("analytics");
});

Playground.test("Left and right arrows, Home and End move between tabs", async ({ canvas, userEvent }) => {
  const [first, second, , last] = canvas.getAllByRole("tab");
  await userEvent.click(canvas.getByRole("tab", { name: "Overview" }));
  await userEvent.keyboard("{ArrowRight}");
  await expect(second).toHaveFocus();
  await expect(second).toHaveAttribute("aria-selected", "true");
  await userEvent.keyboard("{End}");
  await expect(last).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  await expect(first).toHaveFocus();
  await userEvent.keyboard("{ArrowLeft}");
  await expect(last).toHaveFocus();
  await userEvent.keyboard("{Home}");
  await expect(first).toHaveFocus();
  await expect(first).toHaveAttribute("aria-selected", "true");
});

Playground.test("Tab moves focus from the active tab to its panel", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("tab", { name: "Reports" }));
  await userEvent.tab();
  await expect(canvas.getByRole("tabpanel", { name: "Reports" })).toHaveFocus();
  await userEvent.tab({ shift: true });
  await expect(canvas.getByRole("tab", { name: "Reports" })).toHaveFocus();
});

export const LineVariant = meta.story({
  args: { defaultValue: "overview" },
  render(args) {
    return (
      <Tabs {...args}>
        <TabsList variant="line">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
      </Tabs>
    );
  }
});

LineVariant.test("Only the active tab shows the line", async ({ canvas }) => {
  const lineOpacity = (name: string) => getComputedStyle(canvas.getByRole("tab", { name }), "::after").opacity;
  await expect(canvas.getByRole("tablist")).toHaveAttribute("data-variant", "line");
  await expect(lineOpacity("Overview")).toBe("1");
  await expect(lineOpacity("Analytics")).toBe("0");
});

export const VerticalOrientation = meta.story({
  args: { defaultValue: "account", orientation: "vertical" },
  render(args) {
    return (
      <Tabs {...args}>
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
      </Tabs>
    );
  }
});

VerticalOrientation.test("The list announces its vertical orientation", async ({ canvas }) => {
  await expect(canvas.getByRole("tablist")).toHaveAttribute("aria-orientation", "vertical");
});

VerticalOrientation.test(
  "Up and down arrows move between tabs, left and right do not",
  async ({ canvas, userEvent }) => {
    const [first, second] = canvas.getAllByRole("tab");
    await userEvent.click(canvas.getByRole("tab", { name: "Account" }));
    await userEvent.keyboard("{ArrowRight}");
    await expect(first).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(second).toHaveFocus();
    await expect(second).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowUp}");
    await expect(first).toHaveFocus();
  }
);

export const VerticalLine = meta.story({
  args: { defaultValue: "profile", orientation: "vertical" },
  render(args) {
    return (
      <Tabs {...args}>
        <TabsList variant="line">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">Your name, photo and public details.</TabsContent>
        <TabsContent value="billing">Your plan, invoices and payment method.</TabsContent>
        <TabsContent value="members">The people who can open this workspace.</TabsContent>
      </Tabs>
    );
  }
});

VerticalLine.test("The line sits on the right edge of the active tab", async ({ canvas }) => {
  const line = getComputedStyle(canvas.getByRole("tab", { name: "Profile" }), "::after");
  await expect(line.right).toBe("-4px");
  await expect(line.width).toBe("2px");
});

export const WithDisabled = meta.story({
  args: { defaultValue: "home" },
  render(args) {
    return (
      <Tabs {...args}>
        <TabsList>
          <TabsTrigger value="home">Home</TabsTrigger>
          <TabsTrigger disabled value="settings">
            Disabled
          </TabsTrigger>
        </TabsList>
      </Tabs>
    );
  }
});

WithDisabled.test("The arrow keys skip a disabled tab", async ({ canvas, userEvent }) => {
  const home = canvas.getByRole("tab", { name: "Home" });
  await expect(canvas.getByRole("tab", { name: "Disabled" })).toBeDisabled();
  await userEvent.click(home);
  await userEvent.keyboard("{ArrowRight}");
  await expect(home).toHaveFocus();
  await expect(home).toHaveAttribute("aria-selected", "true");
});

export const WithIcons = meta.story({
  args: { defaultValue: "preview" },
  render(args) {
    return (
      <Tabs {...args}>
        <TabsList>
          <TabsTrigger value="preview">
            <AppWindowIcon />
            Preview
          </TabsTrigger>
          <TabsTrigger value="code">
            <CodeIcon />
            Code
          </TabsTrigger>
        </TabsList>
      </Tabs>
    );
  }
});

export const Controlled = meta.story({
  args: { className: "w-[400px]", onValueChange: fn() },
  render: function ControlledTabs(args) {
    const [step, setStep] = React.useState("details");
    return (
      <Tabs
        {...args}
        onValueChange={(value) => {
          setStep(value);
          args.onValueChange?.(value);
        }}
        value={step}
      >
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="access">Access</TabsTrigger>
        </TabsList>
        <TabsContent className="flex flex-col items-start gap-4" value="details">
          Name the project and describe what it is for.
          <Button onClick={() => setStep("access")}>Go to access</Button>
        </TabsContent>
        <TabsContent value="access">Choose who can open the project.</TabsContent>
      </Tabs>
    );
  }
});

Controlled.test("A button outside the list switches the tab", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Go to access" }));
  await expect(canvas.getByRole("tab", { name: "Access" })).toHaveAttribute("aria-selected", "true");
  await expect(canvas.getByRole("tabpanel", { name: "Access" })).toBeVisible();
});

Controlled.test("Clicking a tab updates the controlled value", async ({ args, canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("tab", { name: "Access" }));
  await expect(args.onValueChange).toHaveBeenLastCalledWith("access");
  await expect(canvas.getByRole("tabpanel", { name: "Access" })).toBeVisible();
});

export const ManualActivation = meta.story({
  args: { activationMode: "manual", className: "w-[400px]", defaultValue: "week" },
  render(args) {
    return (
      <Tabs {...args}>
        <TabsList>
          <TabsTrigger value="week">This week</TabsTrigger>
          <TabsTrigger value="month">This month</TabsTrigger>
          <TabsTrigger value="year">This year</TabsTrigger>
        </TabsList>
        <TabsContent value="week">84 orders, 6 of them returned.</TabsContent>
        <TabsContent value="month">391 orders, 22 of them returned.</TabsContent>
        <TabsContent value="year">4,870 orders, 310 of them returned.</TabsContent>
      </Tabs>
    );
  }
});

ManualActivation.test("Arrows only move focus; Enter and Space activate the tab", async ({ canvas, userEvent }) => {
  const [week, month, year] = canvas.getAllByRole("tab");
  await userEvent.click(canvas.getByRole("tab", { name: "This week" }));
  await userEvent.keyboard("{ArrowRight}");
  await expect(month).toHaveFocus();
  await expect(week).toHaveAttribute("aria-selected", "true");
  await userEvent.keyboard("{Enter}");
  await expect(month).toHaveAttribute("aria-selected", "true");
  await userEvent.keyboard("{ArrowRight}");
  await expect(year).toHaveAttribute("aria-selected", "false");
  await userEvent.keyboard(" ");
  await expect(year).toHaveAttribute("aria-selected", "true");
});

const arabicTabs = [
  {
    content: "لديك ١٢ مشروعًا نشطًا و٣ مهام معلقة.",
    description: "عرض مقاييسك الرئيسية وأنشطة المشروع الأخيرة. تتبع التقدم عبر جميع مشاريعك النشطة.",
    label: "نظرة عامة",
    value: "overview"
  },
  {
    content: "زادت مشاهدات الصفحة بنسبة ٢٥٪ مقارنة بالشهر الماضي.",
    description: "تتبع مقاييس الأداء ومشاركة المستخدمين. راقب الاتجاهات وحدد فرص النمو.",
    label: "التحليلات",
    value: "analytics"
  },
  {
    content: "لديك ٥ تقارير جاهزة ومتاحة للتصدير.",
    description: "إنشاء وتنزيل تقاريرك التفصيلية. تصدير البيانات بتنسيقات متعددة للتحليل.",
    label: "التقارير",
    value: "reports"
  },
  {
    content: "تكوين الإشعارات والأمان والسمات.",
    description: "إدارة تفضيلات حسابك وخياراته. تخصيص تجربتك لتناسب احتياجاتك.",
    label: "الإعدادات",
    value: "settings"
  }
];

export const RightToLeft = meta.story({
  args: { className: "w-full max-w-sm", defaultValue: "overview", dir: "rtl" },
  render(args) {
    return (
      <Tabs {...args}>
        <TabsList>
          {arabicTabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {arabicTabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <Card>
              <CardHeader>
                <CardTitle>{tab.label}</CardTitle>
                <CardDescription>{tab.description}</CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">{tab.content}</CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    );
  }
});

RightToLeft.test("The left arrow moves to the next tab", async ({ canvas, userEvent }) => {
  const [first, second] = canvas.getAllByRole("tab");
  await userEvent.click(canvas.getByRole("tab", { name: "نظرة عامة" }));
  await userEvent.keyboard("{ArrowLeft}");
  await expect(second).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  await expect(first).toHaveFocus();
});

export const RightToLeftVerticalLine = VerticalLine.extend({
  args: { dir: "rtl" }
});

RightToLeftVerticalLine.test("The line sits on the left edge of the active tab", async ({ canvas }) => {
  const line = getComputedStyle(canvas.getByRole("tab", { name: "Profile" }), "::after");
  await expect(line.left).toBe("-4px");
});
