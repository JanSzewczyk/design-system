import {
  type MotionProps,
  motion,
  type UseInViewOptions,
  useInView,
  useReducedMotion,
  type Variants
} from "motion/react";
import * as React from "react";
import { cn } from "~/utils";

import { type WordRotateAnimationStyle } from "./word-rotate.types";

export type WordRotateProps = Omit<MotionProps, "children"> & {
  /** Words to show, one at a time, in order. Pass at least two. */
  words: Array<string>;
  /**
   * Time in milliseconds each word stays visible.
   * @default 1500
   */
  duration?: number;
  /**
   * How a word enters and leaves. When the user prefers reduced motion, every style becomes `fade`.
   * @default "fade"
   */
  animationStyle?: WordRotateAnimationStyle;
  /**
   * Starts again from the first word after the last one. With `false`, the rotation stops at the last word.
   * @default true
   */
  loop?: boolean;
  /**
   * Time in milliseconds between hiding a word and showing the next one.
   * @default 300
   */
  pauseDuration?: number;
  /** Class name of the word. */
  className?: string;
  /** Class name of the container around the word. */
  containerClassName?: string;
  /**
   * Rotates only while the component is in the viewport.
   * @default true
   */
  startOnView?: boolean;
  /**
   * Changes the word a single time, when the component first enters the viewport, then stops. Has no effect with
   * `startOnView={false}`.
   * @default false
   */
  once?: boolean;
  /** Margin around the viewport used to decide when the component is in view, such as `"-100px"`. */
  inViewMargin?: UseInViewOptions["margin"];
};

/**
 * A word that animates in place by cycling through a list of words.
 *
 * @summary Rotates a keyword in a headline, such as a list of features.
 */
export function WordRotate({
  words,
  duration = 1500,
  animationStyle = "fade",
  loop = true,
  className,
  containerClassName,
  pauseDuration = 300,
  startOnView = true,
  once = false,
  inViewMargin,
  ...props
}: WordRotateProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { margin: inViewMargin as UseInViewOptions["margin"], once });
  const [hasAnimated, setHasAnimated] = React.useState<boolean>(false);
  const [currentWord, setCurrentWord] = React.useState<number>(0);
  const [show, setShow] = React.useState<boolean>(true);
  const prefersReducedMotion = useReducedMotion();
  const [reduceMotion, setReduceMotion] = React.useState<boolean>(false);
  const activeStyle = reduceMotion ? "fade" : animationStyle;

  // Applied after mount, so the first render matches the server markup
  React.useEffect(() => {
    setReduceMotion(prefersReducedMotion === true);
  }, [prefersReducedMotion]);

  // Animation variants
  const variants: Record<string, Variants> = {
    fade: {
      animate: {
        opacity: 1,
        transition: {
          duration: 0.4,
          ease: [0.4, 0.0, 0.2, 1] // Custom cubic-bezier for smooth fade
        }
      },
      exit: {
        opacity: 0,
        transition: {
          duration: 0.3,
          ease: [0.4, 0.0, 1, 1] // Faster exit
        }
      },
      initial: { opacity: 0 }
    },
    flip: {
      animate: {
        opacity: 1,
        rotateX: 0,
        transition: {
          damping: 20,
          mass: 1,
          stiffness: 200,
          type: "spring"
        }
      },
      exit: {
        opacity: 0,
        rotateX: -90,
        transition: {
          duration: 0.3,
          ease: [0.4, 0.0, 1, 1]
        }
      },
      initial: { opacity: 0, rotateX: 90 }
    },
    scale: {
      animate: {
        opacity: 1,
        scale: 1,
        transition: {
          damping: 30,
          mass: 0.6,
          stiffness: 400,
          type: "spring"
        }
      },
      exit: {
        opacity: 0,
        scale: 0.9,
        transition: {
          duration: 0.2,
          ease: [0.4, 0.0, 1, 1]
        }
      },
      initial: { opacity: 0, scale: 0.8 }
    },
    "slide-down": {
      animate: {
        opacity: 1,
        transition: {
          damping: 25,
          mass: 0.8,
          stiffness: 300,
          type: "spring"
        },
        y: 0
      },
      exit: {
        opacity: 0,
        transition: {
          duration: 0.25,
          ease: [0.4, 0.0, 1, 1]
        },
        y: 24
      },
      initial: { opacity: 0, y: -24 }
    },
    "slide-up": {
      animate: {
        opacity: 1,
        transition: {
          damping: 25,
          mass: 0.8,
          stiffness: 300,
          type: "spring"
        },
        y: 0
      },
      exit: {
        opacity: 0,
        transition: {
          duration: 0.25,
          ease: [0.4, 0.0, 1, 1]
        },
        y: -24
      },
      initial: { opacity: 0, y: 24 }
    }
  };

  // Determine if we should start animation
  const shouldStart = !startOnView || (isInView && (!once || !hasAnimated));

  // biome-ignore lint/correctness/useExhaustiveDependencies: `once` and `hasAnimated` restart the rotation timer on purpose
  React.useEffect(() => {
    if (!shouldStart) return;
    if (words.length === 0) return;

    let intervalId: ReturnType<typeof setInterval> | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    intervalId = setInterval(() => {
      setShow(false);
      timeoutId = setTimeout(() => {
        setCurrentWord((prev) => {
          const nextIndex = prev + 1;
          if (!loop && nextIndex >= words.length) {
            clearInterval(intervalId);
            clearTimeout(timeoutId);
            return prev;
          }
          return loop ? nextIndex % words.length : nextIndex;
        });
        setShow(true);
        setHasAnimated(true);
      }, pauseDuration);
    }, duration + pauseDuration);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
      // The cleared timeout would have shown the word again
      setShow(true);
    };
  }, [shouldStart, duration, pauseDuration, words.length, loop, once, hasAnimated]);

  return (
    <motion.span
      className={cn("-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom", containerClassName)}
      data-animation-style={animationStyle}
      data-slot="word-rotate"
      ref={ref}
      {...props}
    >
      <motion.span
        animate={show ? "animate" : "exit"}
        className={cn("inline-block", className)}
        exit="exit"
        initial="initial"
        key={`${activeStyle}-${currentWord}`}
        style={{
          perspective: activeStyle === "flip" ? 1000 : undefined
        }}
        transition={{ duration: 0.5 }}
        variants={variants[activeStyle]}
      >
        {words[currentWord]}
      </motion.span>
    </motion.span>
  );
}
