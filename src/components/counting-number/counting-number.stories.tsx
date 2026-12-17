import * as React from "react";

import { expect, waitFor, within } from "storybook/test";
import preview from "~/.storybook/preview";
import { CountingNumber } from "~/components";

const meta = preview.meta({
  argTypes: {
    className: {
      control: "text",
      description: "Additional CSS classes"
    },
    delay: {
      control: { min: 0, step: 100, type: "number" },
      description: "Delay before animation starts in milliseconds",
      table: {
        defaultValue: { summary: "0" }
      }
    },
    duration: {
      control: { max: 10, min: 0.1, step: 0.1, type: "number" },
      description: "Animation duration in seconds",
      table: {
        defaultValue: { summary: "2" }
      }
    },
    format: {
      description: "Custom formatting function for displayed value"
    },
    from: {
      control: { type: "number" },
      description: "Starting value for the animation",
      table: {
        defaultValue: { summary: "0" }
      }
    },
    onComplete: {
      description: "Callback function called when animation completes"
    },
    once: {
      control: "boolean",
      description: "Whether to animate only once",
      table: {
        defaultValue: { summary: "false" }
      }
    },
    startOnView: {
      control: "boolean",
      description: "Whether to start animation when element comes into view",
      table: {
        defaultValue: { summary: "true" }
      }
    },
    to: {
      control: { type: "number" },
      description: "Target value for the animation",
      table: {
        defaultValue: { summary: "100" }
      }
    }
  },
  component: CountingNumber,
  tags: ["autodocs", "new"],
  title: "Components/Counting Number"
});

export const Default = meta.story({
  args: {
    duration: 2,
    from: 0,
    startOnView: false,
    to: 100
  },
  play: async ({ canvas }) => {
    const element = canvas.getByText(/\d+/);
    await expect(element).toBeVisible();
    await expect(element).toHaveAttribute("data-slot", "counting-number");
  }
});

export const CustomRange = meta.story({
  play: async ({ canvas }) => {
    const elements = canvas.getAllByText(/^-?\d+$/);
    await expect(elements.length).toBeGreaterThanOrEqual(4);

    for (const element of elements) {
      await expect(element).toBeVisible();
    }
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="w-24 text-sm text-gray-400">0 → 50:</span>
        <CountingNumber className="text-2xl font-bold" duration={1.5} from={0} startOnView={false} to={50} />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-24 text-sm text-gray-400">100 → 0:</span>
        <CountingNumber className="text-2xl font-bold" duration={1.5} from={100} startOnView={false} to={0} />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-24 text-sm text-gray-400">-50 → 50:</span>
        <CountingNumber className="text-2xl font-bold" duration={1.5} from={-50} startOnView={false} to={50} />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-24 text-sm text-gray-400">0 → 1000:</span>
        <CountingNumber className="text-2xl font-bold" duration={2} from={0} startOnView={false} to={1000} />
      </div>
    </div>
  )
});

export const Durations = meta.story({
  play: async ({ canvas }) => {
    const elements = canvas.getAllByText(/\d+/);
    await expect(elements.length).toBeGreaterThanOrEqual(3);
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="w-32 text-sm text-gray-400">0.5s (fast):</span>
        <CountingNumber className="text-xl font-semibold" duration={0.5} startOnView={false} to={100} />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-32 text-sm text-gray-400">2s (default):</span>
        <CountingNumber className="text-xl font-semibold" duration={2} startOnView={false} to={100} />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-32 text-sm text-gray-400">5s (slow):</span>
        <CountingNumber className="text-xl font-semibold" duration={5} startOnView={false} to={100} />
      </div>
    </div>
  )
});

export const WithDelay = meta.story({
  play: async ({ canvas }) => {
    const elements = canvas.getAllByText(/\d+/);
    await expect(elements.length).toBeGreaterThanOrEqual(3);
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="w-32 text-sm text-gray-400">No delay:</span>
        <CountingNumber className="text-xl font-semibold" delay={0} duration={1} startOnView={false} to={100} />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-32 text-sm text-gray-400">500ms delay:</span>
        <CountingNumber className="text-xl font-semibold" delay={500} duration={1} startOnView={false} to={100} />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-32 text-sm text-gray-400">1000ms delay:</span>
        <CountingNumber className="text-xl font-semibold" delay={1000} duration={1} startOnView={false} to={100} />
      </div>
    </div>
  )
});

export const WithFormatting = meta.story({
  play: async ({ canvas }) => {
    await waitFor(
      async () => {
        await expect(canvas.getByText(/\$/)).toBeVisible();
        await expect(canvas.getByText(/%/)).toBeVisible();
        await expect(canvas.getByText(/users/)).toBeVisible();
      },
      { timeout: 3000 }
    );
  },
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <span className="w-32 text-sm text-gray-400">Currency:</span>
        <CountingNumber
          className="text-2xl font-bold text-green-500"
          duration={2}
          format={(value) =>
            `$${value.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 })}`
          }
          startOnView={false}
          to={9999}
        />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-32 text-sm text-gray-400">Percentage:</span>
        <CountingNumber
          className="text-2xl font-bold text-blue-500"
          duration={2}
          format={(value) => `${value.toFixed(1)}%`}
          startOnView={false}
          to={87.5}
        />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-32 text-sm text-gray-400">With suffix:</span>
        <CountingNumber
          className="text-2xl font-bold text-purple-500"
          duration={2}
          format={(value) => `${Math.round(value)}+ users`}
          startOnView={false}
          to={1500}
        />
      </div>
      <div className="flex items-center gap-4">
        <span className="w-32 text-sm text-gray-400">Compact:</span>
        <CountingNumber
          className="text-2xl font-bold text-orange-500"
          duration={2}
          format={(value) => {
            if (value >= 1000) {
              return `${(value / 1000).toFixed(1)}k`;
            }
            return Math.round(value).toString();
          }}
          startOnView={false}
          to={25000}
        />
      </div>
    </div>
  )
});

export const Styling = meta.story({
  play: async ({ canvas }) => {
    const elements = canvas.getAllByText(/\d+/);
    await expect(elements.length).toBe(4);

    for (const element of elements) {
      await expect(element).toBeVisible();
    }
  },
  render: () => (
    <div className="flex flex-col gap-6">
      <CountingNumber className="text-primary text-4xl font-black" duration={1.5} startOnView={false} to={100} />
      <CountingNumber
        className="text-3xl font-light text-gray-400 italic"
        duration={1.5}
        startOnView={false}
        to={100}
      />
      <CountingNumber
        className="bg-linear-to-r from-pink-500 to-violet-500 bg-clip-text text-5xl font-extrabold text-transparent"
        duration={1.5}
        startOnView={false}
        to={100}
      />
      <CountingNumber
        className="bg-success text-success-foreground rounded-lg px-4 py-2 text-2xl font-bold"
        duration={1.5}
        startOnView={false}
        to={100}
      />
    </div>
  )
});

export const OnCompleteCallback = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await waitFor(
      async () => {
        await expect(canvas.getByTestId("completion-status")).toHaveTextContent("Animation completed!");
      },
      { timeout: 3000 }
    );
  },
  render: function Render() {
    const [completed, setCompleted] = React.useState(false);

    return (
      <div className="flex flex-col gap-4">
        <CountingNumber
          className="text-3xl font-bold"
          duration={1}
          onComplete={() => setCompleted(true)}
          startOnView={false}
          to={100}
        />
        <p className="text-sm text-gray-400" data-testid="completion-status">
          Status: {completed ? "Animation completed!" : "Animating..."}
        </p>
      </div>
    );
  }
});

export const StatisticsCard = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Total Users")).toBeVisible();
    await expect(canvas.getByText("Success Rate")).toBeVisible();
    await expect(canvas.getByText("Avg. Response")).toBeVisible();
  },
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-app-foreground flex flex-col items-center rounded-lg border border-gray-800 p-6">
        <CountingNumber
          className="text-primary text-4xl font-bold"
          duration={2}
          format={(v) => Math.round(v).toLocaleString()}
          startOnView={false}
          to={1234}
        />
        <span className="mt-2 text-sm text-gray-400">Total Users</span>
      </div>
      <div className="bg-app-foreground flex flex-col items-center rounded-lg border border-gray-800 p-6">
        <CountingNumber
          className="text-success text-4xl font-bold"
          duration={2}
          format={(v) => `${v.toFixed(1)}%`}
          startOnView={false}
          to={98.7}
        />
        <span className="mt-2 text-sm text-gray-400">Success Rate</span>
      </div>
      <div className="bg-app-foreground flex flex-col items-center rounded-lg border border-gray-800 p-6">
        <CountingNumber
          className="text-warning text-4xl font-bold"
          duration={2}
          format={(v) => `${Math.round(v)}ms`}
          startOnView={false}
          to={42}
        />
        <span className="mt-2 text-sm text-gray-400">Avg. Response</span>
      </div>
    </div>
  )
});

export const DataSlotAttribute = meta.story({
  args: {
    duration: 0.5,
    startOnView: false,
    to: 50
  },
  play: async ({ canvas }) => {
    const element = canvas.getByText(/\d+/);
    await expect(element).toHaveAttribute("data-slot", "counting-number");
  }
});

export const AnimationTest = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Initial render should show some number
    const element = canvas.getByTestId("animated-number");
    await expect(element).toBeVisible();

    // Wait for animation to complete and check final value
    await waitFor(
      async () => {
        await expect(element).toHaveTextContent("10");
      },
      { timeout: 2000 }
    );
  },
  render: () => {
    return <CountingNumber data-testid="animated-number" duration={0.5} from={0} startOnView={false} to={10} />;
  }
});
