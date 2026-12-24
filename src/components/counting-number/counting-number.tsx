import { animate, motion, type UseInViewOptions, useInView, useMotionValue, useReducedMotion } from "motion/react";
import * as React from "react";
import { useComposedRefs } from "~/hooks";
import { cn } from "~/utils";

// `motion.span` gives these handlers its own signatures
type MotionHandlers = "onAnimationStart" | "onDrag" | "onDragEnd" | "onDragStart";

export type CountingNumberProps = Omit<React.ComponentProps<"span">, "children" | MotionHandlers> & {
  /**
   * Number the count starts from. A change after the first render does not reset the number
   * @default 0
   */
  from?: number;
  /**
   * Number to count to. When it changes, the number counts on from the value it shows
   * @default 100
   */
  to?: number;
  /**
   * Time the count takes, in seconds
   * @default 2
   */
  duration?: number;
  /**
   * Time to wait before the count starts, in milliseconds
   * @default 0
   */
  delay?: number;
  /**
   * CSS classes for the number
   */
  className?: string;
  /**
   * Whether to wait until the number is in the viewport. With `false`, the count starts on mount
   * @default true
   */
  startOnView?: boolean;
  /**
   * Whether to start only the first time the number enters the viewport. After that, a change of `to` is not shown.
   * With `false`, `onComplete` is also called each time the number enters the viewport again. Has no
   * effect with `startOnView={false}`
   * @default false
   */
  once?: boolean;
  /**
   * Margin around the viewport used to detect the number, e.g. `"-100px"` to start later
   */
  inViewMargin?: UseInViewOptions["margin"];
  /**
   * Called when the count reaches `to`
   */
  onComplete?: () => void;
  /**
   * Turns the current value into the displayed text. It is called on every frame with an unrounded value. Without it,
   * the value is rounded to an integer
   * @example (value) => value.toFixed(2)
   * @example (value) => `$${value.toLocaleString()}`
   */
  format?: (value: number) => string;
};

/**
 * A number that animates by counting from a start value to a target value.
 *
 * @summary Draws attention to a statistic or metric when it comes into view.
 */
export function CountingNumber({
  from = 0,
  to = 100,
  duration = 2,
  delay = 0,
  className,
  startOnView = true,
  once = false,
  inViewMargin,
  onComplete,
  format,
  ref: refProp,
  ...props
}: CountingNumberProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const composedRef = useComposedRefs(ref, refProp);
  const controlsRef = React.useRef<ReturnType<typeof animate> | null>(null);
  const isInView = useInView(ref, { margin: inViewMargin, once });
  const shouldReduceMotion = useReducedMotion();
  const [hasAnimated, setHasAnimated] = React.useState(false);
  const [display, setDisplay] = React.useState(from);
  const motionValue = useMotionValue(from);

  // Should start animation?
  const shouldStart = !startOnView || (isInView && (!once || !hasAnimated));

  // biome-ignore lint/correctness/useExhaustiveDependencies: `onComplete` must not restart the animation
  React.useEffect(() => {
    if (!shouldStart) return;
    const timeout = setTimeout(() => {
      // Set here, not before the timeout: with `once` it turns `shouldStart` off, which clears a pending timeout
      setHasAnimated(true);
      controlsRef.current = animate(motionValue, to, {
        duration: shouldReduceMotion ? 0 : duration,
        onComplete,
        onUpdate: (v) => setDisplay(v)
      });
    }, delay);
    return () => clearTimeout(timeout);
  }, [shouldStart, from, to, duration, delay]);

  // Only on unmount: a number that leaves the viewport still finishes counting
  React.useEffect(() => () => controlsRef.current?.stop(), []);

  return (
    <motion.span className={cn("inline-block", className)} data-slot="counting-number" ref={composedRef} {...props}>
      {format ? format(display) : Math.round(display)}
    </motion.span>
  );
}
