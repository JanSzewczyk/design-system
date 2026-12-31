import { expect, fn, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import { ScrollArea } from "~/components/scroll-area";

import { TypingText } from "./index";

const TYPING_TIMEOUT = { timeout: 10_000 };

const PRESETS = [
  "fadeIn",
  "blurIn",
  "blurInUp",
  "blurInDown",
  "slideUp",
  "slideDown",
  "slideLeft",
  "slideRight",
  "scaleUp",
  "scaleDown"
] as const;

function getRoot(canvasElement: HTMLElement) {
  return canvasElement.querySelector<HTMLElement>("[data-slot=typing-text]");
}

const meta = preview.meta({
  argTypes: {
    animation: { control: "select", options: PRESETS },
    className: { control: "text" },
    cursor: { control: "text" },
    cursorClassName: { control: "text" },
    delay: { control: { min: 0, step: 100, type: "number" } },
    inViewMargin: { control: "text" },
    pauseDuration: { control: { min: 0, step: 100, type: "number" } },
    speed: { control: { min: 10, step: 10, type: "number" } },
    text: { control: "text" },
    texts: { control: "object" }
  },
  component: TypingText,
  title: "Components/Typing Text"
});

export const Playground = meta.story({
  args: {
    className: "text-heading-h3",
    showCursor: true,
    speed: 80,
    text: "Hello, I'm a typing text animation!"
  },
  render(args) {
    return (
      <div className="flex items-center justify-center">
        <TypingText {...args} />
      </div>
    );
  }
});

Playground.test("The whole text is available to screen readers while it is being typed", async ({ canvas, args }) => {
  const fullText = canvas.getByText(args.text as string);
  await expect(fullText).toHaveClass("sr-only");
  await expect(fullText.nextElementSibling).toHaveAttribute("aria-hidden", "true");
});

Playground.test(
  "The typed text is in the page once and not hidden",
  { args: { speed: 15 } },
  async ({ canvas, canvasElement, args }) => {
    await waitFor(
      () => expect(getRoot(canvasElement)?.querySelector(".sr-only")).not.toBeInTheDocument(),
      TYPING_TIMEOUT
    );
    const typed = canvas.getByText(args.text as string);
    await expect(typed).toBeVisible();
    await expect(typed).not.toHaveAttribute("aria-hidden");
  }
);

Playground.test("The cursor is hidden from screen readers", async ({ canvas }) => {
  await expect(canvas.getByText("|")).toHaveAttribute("aria-hidden", "true");
});

export const Fast = meta.story({
  args: {
    className: "text-body-xl font-mono",
    cursor: "▌",
    cursorClassName: "text-warning-text",
    speed: 30,
    text: "⚡ Lightning fast typing animation!"
  },
  render(args) {
    return (
      <div className="flex items-center justify-center">
        <TypingText {...args} />
      </div>
    );
  }
});

export const Slow = meta.story({
  args: {
    className: "text-heading-h2 text-primary-text",
    cursor: "●",
    cursorClassName: "text-primary-text",
    delay: 400,
    speed: 300,
    text: "Slow and steady typing..."
  },
  render(args) {
    return (
      <div className="flex items-center justify-center">
        <TypingText {...args} />
      </div>
    );
  }
});

export const LoopingTexts = meta.story({
  args: {
    className: "text-heading-h3",
    cursor: "_",
    cursorClassName: "font-bold",
    loop: true,
    pauseDuration: 1500,
    speed: 100,
    texts: ["Welcome to our platform", "Build amazing projects", "Create beautiful designs", "Ship faster than ever"]
  },
  render(args) {
    return (
      <div className="flex items-center justify-center">
        <TypingText {...args} />
      </div>
    );
  }
});

LoopingTexts.test(
  "The next text follows the first one",
  { args: { pauseDuration: 300, speed: 20 } },
  async ({ canvas, args }) => {
    const [first, second] = args.texts as Array<string>;
    await expect(canvas.getByText(first as string)).toBeInTheDocument();
    await expect(await canvas.findByText(second as string, undefined, TYPING_TIMEOUT)).toBeInTheDocument();
    await expect(canvas.queryByText(first as string)).not.toBeInTheDocument();
  }
);

export const WithoutCursor = meta.story({
  args: {
    className: "text-body-xl text-muted-foreground",
    showCursor: false,
    speed: 60,
    text: "Clean typing without cursor"
  },
  render(args) {
    return (
      <div className="flex items-center justify-center">
        <TypingText {...args} />
      </div>
    );
  }
});

WithoutCursor.test("No cursor is rendered", async ({ canvasElement }) => {
  await expect(getRoot(canvasElement)).toBeInTheDocument();
  await expect(canvasElement.querySelector("[data-slot=typing-text-cursor]")).not.toBeInTheDocument();
});

export const AnimationPresets = meta.story({
  render() {
    return (
      <div className="grid gap-6 sm:grid-cols-2">
        {PRESETS.map((animation) => (
          <div className="flex flex-col gap-1" key={animation}>
            <span className="text-small text-muted-foreground">{animation}</span>
            <div>
              <TypingText animation={animation} className="inline-block" speed={40} text="Your report is ready" />
            </div>
          </div>
        ))}
      </div>
    );
  }
});

AnimationPresets.test("Every preset ends fully visible", async ({ canvasElement }) => {
  const roots = canvasElement.querySelectorAll<HTMLElement>("[data-slot=typing-text]");
  await expect([...roots].map((root) => root.dataset.animation)).toEqual([...PRESETS]);
  for (const root of roots) {
    await waitFor(() => expect(root).toHaveStyle({ opacity: "1" }), TYPING_TIMEOUT);
  }
});

export const InHeading = meta.story({
  render() {
    return (
      <h2 className="text-heading-h2">
        We build for{" "}
        <TypingText
          className="text-primary-text"
          loop
          speed={80}
          texts={["developers", "designers", "product teams", "everyone"]}
        />
      </h2>
    );
  }
});

InHeading.test("The heading has its full name before typing ends", async ({ canvas }) => {
  await expect(canvas.getByRole("heading", { name: "We build for developers" })).toBeInTheDocument();
});

export const Delayed = meta.story({
  args: {
    delay: 1000,
    text: "This text starts after one second."
  },
  render(args) {
    return <TypingText {...args} />;
  }
});

Delayed.test("Nothing is typed until the delay ends", { args: { delay: 500, speed: 20 } }, async ({ canvas, args }) => {
  const typed = canvas.getByText(args.text as string).nextElementSibling;
  await expect(typed).toHaveTextContent(/^\|$/);
  await waitFor(() => expect(typed).toHaveTextContent(/^This text/), TYPING_TIMEOUT);
});

export const StartsInView = meta.story({
  args: {
    text: "You scrolled here, so I started typing."
  },
  render(args) {
    return (
      <ScrollArea aria-label="Release notes" className="h-40 w-full max-w-md rounded border" role="region">
        <div className="flex flex-col gap-60 p-4">
          <p className="text-muted-foreground">Scroll down to start the animation.</p>
          <p>
            <TypingText {...args} />
          </p>
        </div>
      </ScrollArea>
    );
  }
});

StartsInView.test(
  "Typing starts when the text is scrolled into view",
  { args: { speed: 20 } },
  async ({ canvas, args }) => {
    const typed = canvas.getByText(args.text as string).nextElementSibling;
    await expect(typed).toHaveTextContent(/^\|$/);
    typed?.scrollIntoView();
    await waitFor(() => expect(typed).toHaveTextContent(/^You scrolled/), TYPING_TIMEOUT);
  }
);

export const CompletionCallback = meta.story({
  args: {
    onComplete: fn(),
    speed: 40,
    startOnView: false,
    text: "Setup finished."
  },
  render(args) {
    return <TypingText {...args} />;
  }
});

CompletionCallback.test("onComplete is called once, after the last character", async ({ canvas, args }) => {
  await expect(args.onComplete).not.toHaveBeenCalled();
  await waitFor(() => expect(args.onComplete).toHaveBeenCalledOnce(), TYPING_TIMEOUT);
  await expect(canvas.getByText(args.text as string)).toBeVisible();
});
