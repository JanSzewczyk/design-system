import { MonitorIcon, SmartphoneIcon } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, XAxis } from "recharts";

import { expect, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
  ChartTooltip,
  ChartTooltipContent
} from "./index";

const visitorsByMonth = [
  { desktop: 186, mobile: 80, month: "January" },
  { desktop: 305, mobile: 200, month: "February" },
  { desktop: 237, mobile: 120, month: "March" },
  { desktop: 73, mobile: 190, month: "April" },
  { desktop: 209, mobile: 130, month: "May" },
  { desktop: 214, mobile: 140, month: "June" }
];

const visitorsConfig = {
  desktop: { color: "var(--chart-1)", label: "Desktop" },
  mobile: { color: "var(--chart-2)", label: "Mobile" }
} satisfies ChartConfig;

const visitorsByBrowser = [
  { browser: "chrome", fill: "var(--color-chrome)", visitors: 275 },
  { browser: "safari", fill: "var(--color-safari)", visitors: 200 },
  { browser: "firefox", fill: "var(--color-firefox)", visitors: 187 },
  { browser: "edge", fill: "var(--color-edge)", visitors: 173 }
];

const browserConfig = {
  chrome: { color: "var(--chart-1)", label: "Chrome" },
  edge: { color: "var(--chart-4)", label: "Edge" },
  firefox: { color: "var(--chart-3)", label: "Firefox" },
  safari: { color: "var(--chart-2)", label: "Safari" },
  visitors: { label: "Total visitors" }
} satisfies ChartConfig;

const meta = preview.meta({
  argTypes: {
    children: { control: false },
    className: { control: "text" },
    config: { control: "object" },
    id: { control: "text" },
    initialDimension: { control: "object" }
  },
  component: ChartContainer,
  subcomponents: { ChartLegendContent, ChartStyle, ChartTooltipContent },
  tags: ["new", "!autodocs"],
  title: "Components/Chart"
});

export const Playground = meta.story({
  args: {
    children: (
      <BarChart accessibilityLayer data={visitorsByMonth}>
        <CartesianGrid vertical={false} />
        <XAxis
          axisLine={false}
          dataKey="month"
          tickFormatter={(value: string) => value.slice(0, 3)}
          tickLine={false}
          tickMargin={10}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    ),
    className: "min-h-[200px] w-full max-w-xl",
    config: visitorsConfig
  },
  render(args) {
    return <ChartContainer {...args} />;
  }
});

Playground.test("Scopes the config colours to the chart through --color-<key>", async ({ canvasElement }) => {
  const chart = canvasElement.querySelector('[data-slot="chart"]');
  const id = chart?.getAttribute("data-chart");
  await expect(id).toMatch(/^chart-/);
  const css = canvasElement.querySelector("style")?.textContent ?? "";
  await expect(css).toContain(`[data-chart=${id}]`);
  await expect(css).toContain("--color-desktop: var(--chart-1);");
  await expect(css).toContain("--color-mobile: var(--chart-2);");
});

Playground.test("Renders the legend with the config labels", async ({ canvasElement }) => {
  await waitFor(async () => {
    const legend = canvasElement.querySelector('[data-slot="chart-legend-content"]');
    await expect(legend).toHaveTextContent("Desktop");
    await expect(legend).toHaveTextContent("Mobile");
    await expect(legend).toHaveAttribute("data-vertical-align", "bottom");
  });
});

Playground.test("accessibilityLayer makes the chart focusable", async ({ canvasElement }) => {
  await waitFor(() => expect(canvasElement.querySelector('[tabindex="0"]')).not.toBeNull());
});

export const LineChartWithTooltip = meta.story({
  render() {
    return (
      <ChartContainer className="min-h-[200px] w-full max-w-xl" config={visitorsConfig}>
        <LineChart accessibilityLayer data={visitorsByMonth} margin={{ left: 12, right: 12 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="month"
            tickFormatter={(value: string) => value.slice(0, 3)}
            tickLine={false}
            tickMargin={8}
          />
          <ChartTooltip content={<ChartTooltipContent hideLabel />} cursor={false} defaultIndex={2} />
          <Line dataKey="desktop" dot={false} stroke="var(--color-desktop)" strokeWidth={2} type="natural" />
          <Line dataKey="mobile" dot={false} stroke="var(--color-mobile)" strokeWidth={2} type="natural" />
        </LineChart>
      </ChartContainer>
    );
  }
});

export const StackedAreaChart = meta.story({
  render() {
    return (
      <ChartContainer className="min-h-[200px] w-full max-w-xl" config={visitorsConfig}>
        <AreaChart accessibilityLayer data={visitorsByMonth} margin={{ left: 12, right: 12 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="month"
            tickFormatter={(value: string) => value.slice(0, 3)}
            tickLine={false}
            tickMargin={8}
          />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} cursor={false} defaultIndex={3} />
          <ChartLegend content={<ChartLegendContent />} />
          <Area
            dataKey="mobile"
            fill="var(--color-mobile)"
            fillOpacity={0.4}
            stackId="visitors"
            stroke="var(--color-mobile)"
            type="natural"
          />
          <Area
            dataKey="desktop"
            fill="var(--color-desktop)"
            fillOpacity={0.4}
            stackId="visitors"
            stroke="var(--color-desktop)"
            type="natural"
          />
        </AreaChart>
      </ChartContainer>
    );
  }
});

export const TooltipIndicators = meta.story({
  render() {
    return (
      <div className="grid w-full max-w-3xl gap-6 sm:grid-cols-3">
        {(["dot", "line", "dashed"] as const).map((indicator) => (
          <div className="flex flex-col gap-2" key={indicator}>
            <span className="text-muted-foreground text-xs">indicator=&quot;{indicator}&quot;</span>
            <ChartContainer className="min-h-[180px] w-full" config={visitorsConfig}>
              <BarChart accessibilityLayer data={visitorsByMonth.slice(0, 3)}>
                <CartesianGrid vertical={false} />
                <XAxis
                  axisLine={false}
                  dataKey="month"
                  tickFormatter={(value: string) => value.slice(0, 3)}
                  tickLine={false}
                  tickMargin={8}
                />
                <ChartTooltip content={<ChartTooltipContent indicator={indicator} />} cursor={false} defaultIndex={1} />
                <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
                <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
              </BarChart>
            </ChartContainer>
          </div>
        ))}
      </div>
    );
  }
});

TooltipIndicators.test("Each chart's tooltip uses its indicator style", async ({ canvasElement }) => {
  await waitFor(async () => {
    const indicators = Array.from(canvasElement.querySelectorAll('[data-slot="chart-tooltip-content"]')).map((el) =>
      el.getAttribute("data-indicator")
    );
    await expect(indicators).toEqual(["dot", "line", "dashed"]);
  });
});

TooltipIndicators.test("The tooltip shows the config label and the formatted value", async ({ canvasElement }) => {
  await waitFor(async () => {
    const tooltip = canvasElement.querySelector('[data-slot="chart-tooltip-content"]');
    await expect(tooltip).toHaveTextContent("Desktop");
    await expect(tooltip).toHaveTextContent("305");
  });
});

export const CustomLabelAndNameKeys = meta.story({
  render() {
    return (
      <ChartContainer className="min-h-[240px] w-full max-w-sm" config={browserConfig}>
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent labelKey="visitors" nameKey="browser" />} defaultIndex={0} />
          <ChartLegend content={<ChartLegendContent nameKey="browser" />} />
          <Pie data={visitorsByBrowser} dataKey="visitors" nameKey="browser" />
        </PieChart>
      </ChartContainer>
    );
  }
});

CustomLabelAndNameKeys.test(
  "Names items by the browser key and titles by the visitors key",
  async ({ canvasElement }) => {
    await waitFor(async () => {
      const tooltip = canvasElement.querySelector('[data-slot="chart-tooltip-content"]');
      await expect(tooltip).toHaveTextContent("Total visitors");
      await expect(tooltip).toHaveTextContent("Chrome");
    });
  }
);

CustomLabelAndNameKeys.test("The legend names each slice by the browser key", async ({ canvasElement }) => {
  await waitFor(async () => {
    const legend = canvasElement.querySelector('[data-slot="chart-legend-content"]');
    for (const name of ["Chrome", "Safari", "Firefox", "Edge"]) {
      await expect(legend).toHaveTextContent(name);
    }
  });
});

export const ThemedColorsAndIcons = meta.story({
  render() {
    const config = {
      desktop: {
        icon: MonitorIcon,
        label: "Desktop",
        theme: { dark: "var(--chart-1)", light: "var(--chart-3)" }
      },
      mobile: {
        icon: SmartphoneIcon,
        label: "Mobile",
        theme: { dark: "var(--chart-2)", light: "var(--chart-4)" }
      }
    } satisfies ChartConfig;

    return (
      <ChartContainer className="min-h-[200px] w-full max-w-xl" config={config}>
        <BarChart accessibilityLayer data={visitorsByMonth}>
          <CartesianGrid vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="month"
            tickFormatter={(value: string) => value.slice(0, 3)}
            tickLine={false}
            tickMargin={10}
          />
          <ChartTooltip content={<ChartTooltipContent />} defaultIndex={1} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
          <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
        </BarChart>
      </ChartContainer>
    );
  }
});

ThemedColorsAndIcons.test("Writes a light and a dark colour rule for themed keys", async ({ canvasElement }) => {
  const css = canvasElement.querySelector("style")?.textContent ?? "";
  await expect(css).toContain("--color-desktop: var(--chart-3);");
  await expect(css).toContain("--color-desktop: var(--chart-1);");
  await expect(css).toMatch(/\.dark \[data-chart=/);
});

ThemedColorsAndIcons.test("The legend shows the config icons instead of colour swatches", async ({ canvasElement }) => {
  await waitFor(async () => {
    const legend = canvasElement.querySelector('[data-slot="chart-legend-content"]');
    await expect(legend?.querySelectorAll("svg")).toHaveLength(2);
  });
});
