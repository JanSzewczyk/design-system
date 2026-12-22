import { expect } from "storybook/test";
import preview from "~/.storybook/preview";
import { Avatar, AvatarFallback } from "~/components/avatar";
import { Card, CardContent } from "~/components/card";
import { Auth0LogoIcon, GoogleLogoIcon, XLogoIcon } from "~/icons";

import { Marquee } from "./index";

const meta = preview.meta({
  argTypes: {
    ariaLabel: { control: "text" },
    ariaLive: { control: "inline-radio", options: ["off", "polite", "assertive"] },
    ariaRole: { control: "text" },
    children: { control: false },
    className: { control: "text" },
    pauseOnHover: { control: "boolean" },
    repeat: { control: { max: 10, min: 1, type: "number" } },
    reverse: { control: "boolean" },
    vertical: { control: "boolean" }
  },
  component: Marquee,
  tags: ["new", "!autodocs"],
  title: "Components/Marquee"
});

const reviews = [
  { body: "I've never seen anything like this before. It's amazing. I love it.", name: "Jack", username: "@jack" },
  { body: "I don't know what to say. I'm speechless. This is amazing.", name: "Jill", username: "@jill" },
  { body: "I'm at a loss for words. This is amazing. I love it.", name: "John", username: "@john" },
  { body: "Setup took five minutes and it has worked ever since.", name: "Jane", username: "@jane" },
  { body: "The best part of our landing page.", name: "Jenny", username: "@jenny" },
  { body: "Easy to theme and easy to read. Recommended.", name: "James", username: "@james" }
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

function ReviewCard({ body, className, name, username }: (typeof reviews)[number] & { className?: string }) {
  return (
    <Card className={className}>
      <CardContent>
        <figure>
          <div className="flex flex-row items-center gap-2">
            <Avatar>
              <AvatarFallback>{name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <figcaption className="text-sm font-medium">{name}</figcaption>
              <p className="text-muted-foreground text-xs font-medium">{username}</p>
            </div>
          </div>
          <blockquote className="mt-2 text-sm">{body}</blockquote>
        </figure>
      </CardContent>
    </Card>
  );
}

export const Playground = meta.story({
  args: {
    ariaLabel: "Customer reviews",
    ariaLive: "off",
    ariaRole: "region",
    children: firstRow.map((review) => <ReviewCard className="w-64" key={review.username} {...review} />),
    className: "[--duration:20s]",
    pauseOnHover: true,
    repeat: 4,
    reverse: false,
    vertical: false
  },
  render(args) {
    return (
      <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
        <Marquee {...args} />
        <Marquee {...args} ariaLabel="More customer reviews" reverse={!args.reverse}>
          {secondRow.map((review) => (
            <ReviewCard className="w-64" key={review.username} {...review} />
          ))}
        </Marquee>
        <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r" />
        <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-linear-to-l" />
      </div>
    );
  }
});

Playground.test("Is a focusable region with the given name", async ({ canvas, userEvent }) => {
  const marquee = canvas.getByRole("region", { name: "Customer reviews" });
  await expect(marquee).toHaveAttribute("aria-live", "off");
  await userEvent.tab();
  await expect(marquee).toHaveFocus();
});

Playground.test("Screen readers get the content once", async ({ canvas }) => {
  await expect(canvas.getAllByText("Jack")).toHaveLength(4);
  await expect(canvas.getAllByRole("figure")).toHaveLength(reviews.length);
});

Playground.test("The reversed row runs in the opposite direction", async ({ canvas }) => {
  const [forwards] = canvas.getByRole("region", { name: "Customer reviews" }).children;
  const [backwards] = canvas.getByRole("region", { name: "More customer reviews" }).children;
  await expect(forwards).toHaveStyle({ animationDirection: "normal", animationName: "marquee" });
  await expect(backwards).toHaveStyle({ animationDirection: "reverse", animationName: "marquee" });
});

export const Vertical = meta.story({
  render() {
    return (
      <div className="relative flex h-125 w-full flex-row items-center justify-center overflow-hidden">
        <Marquee ariaLabel="Customer reviews" className="[--duration:20s]" pauseOnHover vertical>
          {firstRow.map((review) => (
            <ReviewCard className="w-36" key={review.username} {...review} />
          ))}
        </Marquee>
        <Marquee ariaLabel="More customer reviews" className="[--duration:20s]" pauseOnHover reverse vertical>
          {secondRow.map((review) => (
            <ReviewCard className="w-36" key={review.username} {...review} />
          ))}
        </Marquee>
        <div className="from-background pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-linear-to-b" />
        <div className="from-background pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t" />
      </div>
    );
  }
});

Vertical.test("Stacks the content and moves it vertically", async ({ canvas }) => {
  const marquee = canvas.getByRole("region", { name: "Customer reviews" });
  await expect(marquee).toHaveAttribute("data-orientation", "vertical");
  await expect(marquee.children[0]).toHaveStyle({ animationName: "marquee-vertical", flexDirection: "column" });
});

export const ThreeDimensional = meta.story({
  render() {
    return (
      <div className="relative flex h-96 w-full flex-row items-center justify-center gap-4 overflow-hidden perspective-near">
        <div className="flex transform-[translateX(-100px)_translateZ(-100px)_rotateX(20deg)_rotateY(-10deg)_rotateZ(20deg)] flex-row items-center gap-4">
          <Marquee ariaLabel="Customer reviews, column 1" className="[--duration:20s]" pauseOnHover vertical>
            {firstRow.map((review) => (
              <ReviewCard className="w-36" key={review.username} {...review} />
            ))}
          </Marquee>
          <Marquee ariaLabel="Customer reviews, column 2" className="[--duration:20s]" pauseOnHover reverse vertical>
            {secondRow.map((review) => (
              <ReviewCard className="w-36" key={review.username} {...review} />
            ))}
          </Marquee>
          <Marquee ariaLabel="Customer reviews, column 3" className="[--duration:20s]" pauseOnHover reverse vertical>
            {firstRow.map((review) => (
              <ReviewCard className="w-36" key={review.username} {...review} />
            ))}
          </Marquee>
          <Marquee ariaLabel="Customer reviews, column 4" className="[--duration:20s]" pauseOnHover vertical>
            {secondRow.map((review) => (
              <ReviewCard className="w-36" key={review.username} {...review} />
            ))}
          </Marquee>
        </div>
        <div className="from-background pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-linear-to-b" />
        <div className="from-background pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t" />
        <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r" />
        <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-linear-to-l" />
      </div>
    );
  }
});

export const Logos = meta.story({
  render() {
    return (
      <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded border py-20">
        <Marquee ariaLabel="Supported sign-in providers" className="[--gap:3rem]" repeat={8}>
          <GoogleLogoIcon aria-label="Google" className="size-12" role="img" />
          <Auth0LogoIcon aria-label="Auth0" className="size-12" role="img" />
          <XLogoIcon aria-label="X" className="size-12" role="img" />
        </Marquee>
        <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r" />
        <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-linear-to-l" />
      </div>
    );
  }
});

export const TextItems = meta.story({
  render() {
    return (
      <Marquee ariaLabel="Release highlights" className="font-semibold [--duration:30s] [--gap:2rem]">
        <span>Welcome to our design system</span>
        <span className="text-primary-text">Built with React and Tailwind CSS</span>
        <span>Light and dark themes</span>
        <span className="text-success">Easy to customize</span>
      </Marquee>
    );
  }
});

export const PausedOnHover = meta.story({
  render() {
    return (
      <Marquee ariaLabel="Customer reviews" className="[--duration:20s]" pauseOnHover>
        {reviews.map((review) => (
          <ReviewCard className="w-64" key={review.username} {...review} />
        ))}
      </Marquee>
    );
  }
});

PausedOnHover.test("Keyboard focus pauses the animation until it leaves", async ({ canvas, userEvent }) => {
  const [track] = canvas.getByRole("region", { name: "Customer reviews" }).children;
  await expect(track).toHaveStyle({ animationPlayState: "running" });
  await userEvent.tab();
  await expect(track).toHaveStyle({ animationPlayState: "paused" });
  await userEvent.tab();
  await expect(track).toHaveStyle({ animationPlayState: "running" });
});

export const Speeds = meta.story({
  render() {
    return (
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground text-sm">Fast (10s)</p>
          <Marquee ariaLabel="Reviews, fast" className="[--duration:10s]">
            {firstRow.map((review) => (
              <ReviewCard className="w-64" key={review.username} {...review} />
            ))}
          </Marquee>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground text-sm">Default (40s)</p>
          <Marquee ariaLabel="Reviews, default speed">
            {firstRow.map((review) => (
              <ReviewCard className="w-64" key={review.username} {...review} />
            ))}
          </Marquee>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground text-sm">Slow (80s)</p>
          <Marquee ariaLabel="Reviews, slow" className="[--duration:80s]">
            {firstRow.map((review) => (
              <ReviewCard className="w-64" key={review.username} {...review} />
            ))}
          </Marquee>
        </div>
      </div>
    );
  }
});

Speeds.test("--duration sets the length of one loop", async ({ canvas }) => {
  const [fast, normal] = canvas.getAllByRole("region");
  await expect(fast?.children[0]).toHaveStyle({ animationDuration: "10s" });
  await expect(normal?.children[0]).toHaveStyle({ animationDuration: "40s" });
});

export const Gaps = meta.story({
  render() {
    return (
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground text-sm">Small gap (0.5rem)</p>
          <Marquee ariaLabel="Reviews, small gap" className="[--gap:0.5rem]">
            {firstRow.map((review) => (
              <ReviewCard className="w-64" key={review.username} {...review} />
            ))}
          </Marquee>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground text-sm">Large gap (3rem)</p>
          <Marquee ariaLabel="Reviews, large gap" className="[--gap:3rem]">
            {firstRow.map((review) => (
              <ReviewCard className="w-64" key={review.username} {...review} />
            ))}
          </Marquee>
        </div>
      </div>
    );
  }
});

export const RepeatCount = meta.story({
  args: {
    ariaLabel: "Next event",
    children: <span>Design systems meetup, Thursday 18:00</span>,
    repeat: 10
  }
});

RepeatCount.test("Renders the content as many times as repeat says", async ({ args, canvas }) => {
  await expect(canvas.getAllByText("Design systems meetup, Thursday 18:00")).toHaveLength(args.repeat ?? 0);
});

export const NativeAttributes = meta.story({
  render() {
    return (
      <Marquee aria-label="Service status" role="group" tabIndex={-1}>
        <span>All systems operational</span>
        <span>Last checked a minute ago</span>
      </Marquee>
    );
  }
});

NativeAttributes.test("Attributes passed to the root replace the defaults", async ({ canvas }) => {
  await expect(canvas.getByRole("group", { name: "Service status" })).toHaveAttribute("tabindex", "-1");
});
