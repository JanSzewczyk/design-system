import { expect, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";

import { WordRotate, type WordRotateAnimationStyle } from "./index";

const animationStyles: WordRotateAnimationStyle[] = ["fade", "slide-up", "slide-down", "scale", "flip"];

const words = ["Beautiful", "Performant", "Animated", "Customizable", "Accessible"];

const meta = preview.meta({
  argTypes: {
    animationStyle: { control: "select", options: animationStyles },
    className: { control: "text" },
    containerClassName: { control: "text" },
    duration: { control: { max: 5000, min: 500, step: 100, type: "number" } },
    inViewMargin: { control: "text" },
    loop: { control: "boolean" },
    once: { control: "boolean" },
    pauseDuration: { control: { max: 2000, min: 0, step: 50, type: "number" } },
    startOnView: { control: "boolean" },
    words: { control: "object" }
  },
  component: WordRotate,
  tags: ["new", "!autodocs"],
  title: "Components/Word Rotate"
});

/** Waits a fixed time. Only for checks that something does not happen, which no condition can signal. */
function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const Playground = meta.story({
  args: {
    animationStyle: "fade",
    className: "text-3xl font-bold text-primary",
    duration: 1200,
    loop: true,
    pauseDuration: 500,
    words
  },
  render(args) {
    return <WordRotate {...args} />;
  }
});

Playground.test("Shows the words one after another", async ({ canvas }) => {
  await expect(canvas.getByText(words[0])).toBeInTheDocument();
  await expect(await canvas.findByText(words[1], undefined, { timeout: 4000 })).toBeInTheDocument();
  await expect(canvas.queryByText(words[0])).not.toBeInTheDocument();
});

Playground.test("Sets the data attributes on the container", async ({ canvas }) => {
  const container = canvas.getByText(words[0]).parentElement;
  await expect(container).toHaveAttribute("data-slot", "word-rotate");
  await expect(container).toHaveAttribute("data-animation-style", "fade");
});

export const SlideUp = meta.story({
  args: {
    animationStyle: "slide-up",
    className: "text-3xl font-bold text-primary",
    duration: 1200,
    loop: true,
    pauseDuration: 500,
    words
  },
  render(args) {
    return <WordRotate {...args} />;
  }
});

export const Flip = meta.story({
  args: {
    animationStyle: "flip",
    className: "text-3xl font-bold text-primary",
    duration: 1100,
    loop: true,
    pauseDuration: 250,
    words
  },
  render(args) {
    return <WordRotate {...args} />;
  }
});

export const Scale = meta.story({
  args: {
    animationStyle: "scale",
    className: "text-3xl font-bold text-primary",
    duration: 1200,
    loop: true,
    pauseDuration: 500,
    words
  },
  render(args) {
    return <WordRotate {...args} />;
  }
});

export const AnimationStyles = meta.story({
  render() {
    return (
      <div className="flex flex-col gap-6">
        {animationStyles.map((animationStyle) => (
          <div className="flex flex-col gap-1" key={animationStyle}>
            <p className="text-muted-foreground text-sm">{animationStyle}</p>
            <WordRotate animationStyle={animationStyle} className="text-2xl font-bold" words={words} />
          </div>
        ))}
      </div>
    );
  }
});

export const InHeading = meta.story({
  render() {
    return (
      <h2 className="text-center text-4xl font-bold">
        Build{" "}
        <WordRotate
          animationStyle="slide-up"
          className="text-primary"
          words={["amazing", "beautiful", "powerful", "modern"]}
        />{" "}
        apps
      </h2>
    );
  }
});

export const WithScreenReaderText = meta.story({
  render() {
    return (
      <h2 className="text-center text-4xl font-bold">
        Build <span className="sr-only">fast, accessible and modern</span>
        <WordRotate
          animationStyle="slide-up"
          aria-hidden="true"
          className="text-primary"
          words={["fast", "accessible", "modern"]}
        />{" "}
        apps
      </h2>
    );
  }
});

WithScreenReaderText.test("The heading keeps the same name when the word changes", async ({ canvas }) => {
  const name = "Build fast, accessible and modern apps";
  await expect(canvas.getByRole("heading", { name })).toBeInTheDocument();
  await canvas.findByText("accessible", undefined, { timeout: 4000 });
  await expect(canvas.getByRole("heading", { name })).toBeInTheDocument();
});

export const Durations = meta.story({
  render() {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="text-muted-foreground text-sm">500 ms, 100 ms between words</p>
          <WordRotate className="text-2xl font-bold" duration={500} pauseDuration={100} words={words} />
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-muted-foreground text-sm">1500 ms, 300 ms between words</p>
          <WordRotate className="text-2xl font-bold" words={words} />
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-muted-foreground text-sm">3000 ms, 300 ms between words</p>
          <WordRotate className="text-2xl font-bold" duration={3000} words={words} />
        </div>
      </div>
    );
  }
});

export const WithoutLoop = meta.story({
  args: {
    className: "text-3xl font-bold",
    duration: 800,
    loop: false,
    pauseDuration: 200,
    words: ["Plan", "Build", "Ship"]
  },
  render(args) {
    return <WordRotate {...args} />;
  }
});

WithoutLoop.test("Stops at the last word", async ({ args, canvas }) => {
  const lastWord = args.words[args.words.length - 1];
  await canvas.findByText(lastWord, undefined, { timeout: 5000 });
  await wait(2500);
  await waitFor(() => expect(canvas.getByText(lastWord)).toHaveStyle({ opacity: "1" }));
});

export const StartsInView = meta.story({
  args: {
    className: "font-bold text-primary",
    duration: 800,
    pauseDuration: 600,
    startOnView: true,
    words: ["faster", "simpler", "clearer"]
  },
  render(args) {
    return (
      <section aria-label="Release notes" className="h-48 w-80 overflow-y-auto rounded border p-4" tabIndex={0}>
        <p className="text-muted-foreground h-72 text-sm">Scroll down to start the rotation.</p>
        <p className="text-2xl">
          Now even <WordRotate {...args} />
        </p>
      </section>
    );
  }
});

StartsInView.test("Waits until it is in the viewport", async ({ args, canvas }) => {
  await wait(2000);
  await expect(canvas.getByText(args.words[0])).toBeInTheDocument();

  const region = canvas.getByRole("region", { name: "Release notes" });
  region.scrollTop = region.scrollHeight;
  await expect(await canvas.findByText(args.words[1], undefined, { timeout: 5000 })).toBeInTheDocument();
});

StartsInView.test("Shows the word again after leaving the viewport during a transition", async ({ args, canvas }) => {
  const region = canvas.getByRole("region", { name: "Release notes" });
  const word = canvas.getByText(args.words[0]);
  await waitFor(() => expect(word).toHaveStyle({ opacity: "1" }), { timeout: 3000 });

  region.scrollTop = region.scrollHeight;
  await waitFor(() => expect(word).toHaveStyle({ opacity: "0" }), { interval: 20, timeout: 3000 });
  region.scrollTop = 0;

  await waitFor(() => expect(word).toHaveStyle({ opacity: "1" }), { timeout: 3000 });
  await expect(word).toBeInTheDocument();
});

export const ChangesOnce = meta.story({
  args: {
    className: "text-3xl font-bold",
    duration: 800,
    once: true,
    pauseDuration: 200,
    words: ["Draft", "Published", "Archived"]
  },
  render(args) {
    return <WordRotate {...args} />;
  }
});

ChangesOnce.test("Changes the word one time and stops", async ({ args, canvas }) => {
  await canvas.findByText(args.words[1], undefined, { timeout: 4000 });
  await wait(2500);
  await expect(canvas.getByText(args.words[1])).toBeInTheDocument();
});

export const CustomClassNames = meta.story({
  args: {
    className: "font-mono text-2xl tracking-wider",
    containerClassName: "bg-muted rounded px-4 py-2",
    words: ["npm install", "npm run dev", "npm run build"]
  },
  render(args) {
    return <WordRotate {...args} />;
  }
});
