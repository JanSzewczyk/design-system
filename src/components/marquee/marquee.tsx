import * as React from "react";

import { cn } from "~/utils";

export type MarqueeProps = React.ComponentProps<"div"> & {
  /**
   * CSS classes for the root. Set `--duration` (one loop, `40s`) and `--gap` (space between items, `1rem`) here,
   * e.g. `[--duration:20s] [--gap:2rem]`.
   */
  className?: string;
  /**
   * Whether to reverse the animation direction
   * @default false
   */
  reverse?: boolean;
  /**
   * Whether to pause the animation while the pointer is over the marquee or the focus is in it
   * @default false
   */
  pauseOnHover?: boolean;
  /**
   * Content to be displayed in the marquee
   */
  children: React.ReactNode;
  /**
   * Whether to animate vertically instead of horizontally
   * @default false
   */
  vertical?: boolean;
  /**
   * Number of times to repeat the content. Raise it when the content is too short to fill the marquee. Screen readers
   * read only the first copy.
   * @default 4
   */
  repeat?: number;
  /**
   * Accessible name of the marquee, read by screen readers
   */
  ariaLabel?: string;
  /**
   * Whether screen readers announce changes of the content
   * @default "off"
   */
  ariaLive?: "off" | "polite" | "assertive";
  /**
   * ARIA role of the root
   * @default "region"
   */
  ariaRole?: string;
};

/**
 * Content that scrolls continuously in a loop.
 *
 * @summary Shows a moving row of logos, testimonials or announcements.
 */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ariaLabel,
  ariaLive = "off",
  ariaRole = "region",
  ...props
}: MarqueeProps) {
  const repeatCount = Math.max(0, Math.floor(repeat));

  return (
    <div
      aria-label={ariaLabel}
      aria-live={ariaLive}
      className={cn(
        "group flex gap-(--gap) overflow-hidden p-2 [--duration:40s] [--gap:1rem]",
        {
          "flex-col": vertical,
          "flex-row": !vertical
        },
        className
      )}
      data-orientation={vertical ? "vertical" : "horizontal"}
      data-slot="marquee"
      role={ariaRole}
      tabIndex={0}
      {...props}
    >
      {Array.from({ length: repeatCount }, (_, i) => (
        <div
          aria-hidden={i > 0 || undefined}
          className={cn("flex shrink-0 justify-around gap-(--gap) motion-reduce:animate-none", {
            "animate-marquee flex-row": !vertical,
            "animate-marquee-vertical flex-col": vertical,
            "direction-reverse": reverse,
            "group-focus-within:paused group-hover:paused": pauseOnHover
          })}
          // biome-ignore lint/suspicious/noArrayIndexKey: repeated copies of the same children are positional
          key={i}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
