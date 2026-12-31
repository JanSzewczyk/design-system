import { expect, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";

import { WordRotate, type WordRotateAnimationStyle } from "./index";

const animationStyles: Array<WordRotateAnimationStyle> = ["fade", "slide-up", "slide-down", "scale", "flip"];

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
  title: "Components/Word Rotate"
});

/** Waits a fixed time. Only for checks that something does not happen, which no condition can signal. */
function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Tests override the timings of the demos, so they do not wait for them. A word changes every
// `duration + pauseDuration`; the fixed waits below are picked against that interval
const FAST_ROTATION = { args: { duration: 300, pauseDuration: 100 } };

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

Playground.test(
  "Shows the words one after another",
  { args: { duration: 500, pauseDuration: 100 } },
  async ({ canvas }) => {
    await expect(canvas.getByText(words[0])).toBeInTheDocument();
    await expect(await canvas.findByText(words[1], undefined, { timeout: 4000 })).toBeInTheDocument();
    await expect(canvas.queryByText(words[0])).not.toBeInTheDocument();
  }
);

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
  args: { words: ["fast", "accessible", "modern"] },
  render({ duration, pauseDuration, words }) {
    return (
      <h2 className="text-center text-4xl font-bold">
        Build <span className="sr-only">fast, accessible and modern</span>
        <WordRotate
          animationStyle="slide-up"
          aria-hidden="true"
          className="text-primary"
          duration={duration}
          pauseDuration={pauseDuration}
          words={words}
        />{" "}
        apps
      </h2>
    );
  }
});

WithScreenReaderText.test(
  "The heading keeps the same name when the word changes",
  FAST_ROTATION,
  async ({ canvas }) => {
    const name = "Build fast, accessible and modern apps";
    await expect(canvas.getByRole("heading", { name })).toBeInTheDocument();
    await canvas.findByText("accessible", undefined, { timeout: 4000 });
    await expect(canvas.getByRole("heading", { name })).toBeInTheDocument();
  }
);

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

WithoutLoop.test("Stops at the last word", FAST_ROTATION, async ({ args, canvas }) => {
  const lastWord = args.words[args.words.length - 1];
  await canvas.findByText(lastWord, undefined, { timeout: 5000 });
  // 2.5 intervals: a rotation that did not stop would have moved on
  await wait(1000);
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

StartsInView.test("Waits until it is in the viewport", FAST_ROTATION, async ({ args, canvas }) => {
  // 1.5 intervals: long enough for one change, too short to come back round to the first word
  await wait(600);
  await expect(canvas.getByText(args.words[0])).toBeInTheDocument();

  const region = canvas.getByRole("region", { name: "Release notes" });
  region.scrollTop = region.scrollHeight;
  await expect(await canvas.findByText(args.words[1], undefined, { timeout: 5000 })).toBeInTheDocument();
});

// Keeps the long pause of the demo: the test has to scroll back before it ends
StartsInView.test(
  "Shows the word again after leaving the viewport during a transition",
  { args: { duration: 200 } },
  async ({ args, canvas }) => {
    const region = canvas.getByRole("region", { name: "Release notes" });
    const word = canvas.getByText(args.words[0]);
    await waitFor(() => expect(word).toHaveStyle({ opacity: "1" }), { timeout: 3000 });

    region.scrollTop = region.scrollHeight;
    await waitFor(() => expect(word).toHaveStyle({ opacity: "0" }), { interval: 20, timeout: 3000 });
    region.scrollTop = 0;

    await waitFor(() => expect(word).toHaveStyle({ opacity: "1" }), { timeout: 3000 });
    await expect(word).toBeInTheDocument();
  }
);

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

ChangesOnce.test("Changes the word one time and stops", FAST_ROTATION, async ({ args, canvas }) => {
  await canvas.findByText(args.words[1], undefined, { timeout: 4000 });
  // 2.5 intervals: a second change would show by now
  await wait(1000);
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
