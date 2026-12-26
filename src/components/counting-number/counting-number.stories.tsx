import * as React from "react";
import { expect, fn, waitFor } from "storybook/test";

import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import { Card, CardContent, CardDescription, CardHeader } from "~/components/card";

import { CountingNumber } from "./index";

const meta = preview.meta({
  argTypes: {
    className: { control: "text" },
    delay: { control: { min: 0, step: 100, type: "number" } },
    duration: { control: { max: 10, min: 0.1, step: 0.1, type: "number" } },
    format: { control: false },
    from: { control: "number" },
    inViewMargin: { control: "text" },
    once: { control: "boolean" },
    startOnView: { control: "boolean" },
    to: { control: "number" }
  },
  component: CountingNumber,
  title: "Components/Counting Number"
});

// Tests that only check where a count ends override the duration, so they do not wait for the demo timing
const SHORT_COUNT = { args: { duration: 0.3 } };

export const Playground = meta.story({
  args: {
    className: "text-heading-h1",
    delay: 0,
    duration: 3,
    from: 0,
    onComplete: fn(),
    once: false,
    startOnView: true,
    to: 500
  },
  render(args) {
    return <CountingNumber {...args} />;
  }
});

Playground.test("Counts up to the target and calls onComplete once", SHORT_COUNT, async ({ args, canvas }) => {
  await expect(await canvas.findByText("500", undefined, { timeout: 5000 })).toHaveAttribute(
    "data-slot",
    "counting-number"
  );
  await waitFor(() => expect(args.onComplete).toHaveBeenCalledOnce());
});

export const Decimal = meta.story({
  args: {
    className: "text-heading-h1",
    duration: 3,
    format: (value) => value.toFixed(2),
    from: 0,
    to: 99.99
  }
});

Decimal.test("Ends on the exact decimal value", SHORT_COUNT, async ({ canvas }) => {
  await expect(await canvas.findByText("99.99", undefined, { timeout: 5000 })).toBeVisible();
});

export const Format = meta.story({
  args: {
    className: "text-heading-h1",
    duration: 3,
    format: (value) => `${Math.round(value)}K`,
    from: 0,
    to: 500
  }
});

Format.test("Shows the formatted value", SHORT_COUNT, async ({ canvas }) => {
  await expect(await canvas.findByText("500K", undefined, { timeout: 5000 })).toBeVisible();
});

export const Formats = meta.story({
  render({ duration }) {
    return (
      <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-4">
        <dt className="text-muted-foreground text-body-sm">Currency</dt>
        <dd>
          <CountingNumber
            className="text-heading-h3 tabular-nums"
            duration={duration}
            format={(value) => value.toLocaleString("en-US", { currency: "USD", style: "currency" })}
            to={9999}
          />
        </dd>
        <dt className="text-muted-foreground text-body-sm">Percentage</dt>
        <dd>
          <CountingNumber
            className="text-heading-h3 tabular-nums"
            duration={duration}
            format={(value) => `${value.toFixed(1)}%`}
            to={87.5}
          />
        </dd>
        <dt className="text-muted-foreground text-body-sm">Thousands separator</dt>
        <dd>
          <CountingNumber
            className="text-heading-h3 tabular-nums"
            duration={duration}
            format={(value) => Math.round(value).toLocaleString("en-US")}
            to={25000}
          />
        </dd>
        <dt className="text-muted-foreground text-body-sm">Compact</dt>
        <dd>
          <CountingNumber
            className="text-heading-h3 tabular-nums"
            duration={duration}
            format={(value) => (value >= 1000 ? `${(value / 1000).toFixed(1)}k` : `${Math.round(value)}`)}
            to={25000}
          />
        </dd>
      </dl>
    );
  }
});

Formats.test("Every format ends on its target", SHORT_COUNT, async ({ canvas }) => {
  await expect(await canvas.findByText("$9,999.00", undefined, { timeout: 5000 })).toBeVisible();
  await expect(await canvas.findByText("87.5%")).toBeVisible();
  await expect(await canvas.findByText("25,000")).toBeVisible();
  await expect(await canvas.findByText("25.0k")).toBeVisible();
});

export const Ranges = meta.story({
  render({ duration }) {
    return (
      <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-4">
        <dt className="text-muted-foreground text-body-sm">100 to 0</dt>
        <dd>
          <CountingNumber className="text-heading-h3" data-testid="down" duration={duration} from={100} to={0} />
        </dd>
        <dt className="text-muted-foreground text-body-sm">-50 to 50</dt>
        <dd>
          <CountingNumber className="text-heading-h3" data-testid="negative" duration={duration} from={-50} to={50} />
        </dd>
        <dt className="text-muted-foreground text-body-sm">900 to 1000</dt>
        <dd>
          <CountingNumber className="text-heading-h3" data-testid="partial" duration={duration} from={900} to={1000} />
        </dd>
      </dl>
    );
  }
});

Ranges.test("Counts down, up from a negative number and over part of a range", SHORT_COUNT, async ({ canvas }) => {
  await waitFor(() => expect(canvas.getByTestId("down")).toHaveTextContent(/^0$/), { timeout: 5000 });
  await waitFor(() => expect(canvas.getByTestId("negative")).toHaveTextContent(/^50$/));
  await waitFor(() => expect(canvas.getByTestId("partial")).toHaveTextContent(/^1000$/));
});

export const Durations = meta.story({
  render() {
    return (
      <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-4">
        <dt className="text-muted-foreground text-body-sm">0.5 s</dt>
        <dd>
          <CountingNumber className="text-heading-h3" duration={0.5} />
        </dd>
        <dt className="text-muted-foreground text-body-sm">2 s (default)</dt>
        <dd>
          <CountingNumber className="text-heading-h3" />
        </dd>
        <dt className="text-muted-foreground text-body-sm">5 s</dt>
        <dd>
          <CountingNumber className="text-heading-h3" duration={5} />
        </dd>
      </dl>
    );
  }
});

export const Delays = meta.story({
  render() {
    return (
      <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-4">
        <dt className="text-muted-foreground text-body-sm">No delay</dt>
        <dd>
          <CountingNumber className="text-heading-h3" duration={1} />
        </dd>
        <dt className="text-muted-foreground text-body-sm">500 ms</dt>
        <dd>
          <CountingNumber className="text-heading-h3" delay={500} duration={1} />
        </dd>
        <dt className="text-muted-foreground text-body-sm">1000 ms</dt>
        <dd>
          <CountingNumber className="text-heading-h3" delay={1000} duration={1} />
        </dd>
      </dl>
    );
  }
});

export const StartsOnView = meta.story({
  args: { className: "text-heading-h2", duration: 0.5, onComplete: fn(), ref: fn() },
  render(args) {
    return (
      <section aria-label="Report" className="h-60 w-80 overflow-y-auto rounded border p-4" tabIndex={0}>
        <p className="text-muted-foreground mb-80">Scroll down to the total.</p>
        <CountingNumber {...args} data-testid="total" id="total" title="Total" />
      </section>
    );
  }
});

StartsOnView.test(
  "Waits at the start value until it is scrolled into view",
  { args: { duration: 0.2 } },
  async ({ args, canvas }) => {
    const total = canvas.getByTestId("total");
    // Longer than `duration`: a count that did not wait would be over by now
    await expect(waitFor(() => expect(args.onComplete).toHaveBeenCalled(), { timeout: 500 })).rejects.toThrow();
    await expect(total).toHaveTextContent(/^0$/);
    total.scrollIntoView();
    await waitFor(() => expect(total).toHaveTextContent(/^100$/), { timeout: 3000 });
  }
);

StartsOnView.test("Passes the ref and native attributes to the element", async ({ args, canvas }) => {
  const total = canvas.getByTestId("total");
  await expect(args.ref).toHaveBeenCalledWith(total);
  await expect(total).toHaveAttribute("id", "total");
  await expect(total).toHaveAttribute("title", "Total");
});

export const CountsOnce = meta.story({
  args: { className: "text-heading-h2", delay: 300, duration: 0.5, onComplete: fn(), once: true }
});

CountsOnce.test("Counts to the target after the delay", { args: { duration: 0.2 } }, async ({ args, canvas }) => {
  await expect(await canvas.findByText("100", undefined, { timeout: 3000 })).toBeVisible();
  await waitFor(() => expect(args.onComplete).toHaveBeenCalledOnce());
});

export const ChangingTarget = meta.story({
  args: { duration: 0.5 },
  render: function Render({ duration }) {
    const [total, setTotal] = React.useState(100);

    return (
      <div className="flex items-center gap-4">
        <CountingNumber className="text-heading-h2 min-w-20 tabular-nums" duration={duration} to={total} />
        <Button onClick={() => setTotal((value) => value + 50)} variant="outline">
          Add 50
        </Button>
      </div>
    );
  }
});

ChangingTarget.test("Counts on to the new target", { args: { duration: 0.2 } }, async ({ canvas, userEvent }) => {
  await expect(await canvas.findByText("100", undefined, { timeout: 3000 })).toBeVisible();
  await userEvent.click(canvas.getByRole("button", { name: "Add 50" }));
  await expect(await canvas.findByText("150", undefined, { timeout: 3000 })).toBeVisible();
});

export const CompletionCallback = meta.story({
  args: { duration: 1 },
  render: function Render({ duration }) {
    const [completed, setCompleted] = React.useState(false);

    return (
      <div className="flex flex-col gap-2">
        <CountingNumber className="text-heading-h2" duration={duration} onComplete={() => setCompleted(true)} />
        <p className="text-muted-foreground text-body-sm">{completed ? "Import finished" : "Importing…"}</p>
      </div>
    );
  }
});

CompletionCallback.test("The status changes when the count ends", SHORT_COUNT, async ({ canvas }) => {
  await expect(await canvas.findByText("Import finished", undefined, { timeout: 3000 })).toBeVisible();
  await expect(canvas.getByText("100")).toBeVisible();
});

export const Statistics = meta.story({
  render() {
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Total users</CardDescription>
          </CardHeader>
          <CardContent>
            <CountingNumber
              className="text-heading-h2 tabular-nums"
              format={(value) => Math.round(value).toLocaleString("en-US")}
              to={1234}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Success rate</CardDescription>
          </CardHeader>
          <CardContent>
            <CountingNumber
              className="text-heading-h2 tabular-nums"
              format={(value) => `${value.toFixed(1)}%`}
              to={98.7}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Average response</CardDescription>
          </CardHeader>
          <CardContent>
            <CountingNumber
              className="text-heading-h2 tabular-nums"
              format={(value) => `${Math.round(value)} ms`}
              to={42}
            />
          </CardContent>
        </Card>
      </div>
    );
  }
});
