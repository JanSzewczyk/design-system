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

import { type TypingTextAnimationVariant } from "./typing-text.types";

const cursorVariants: Variants = {
  blinking: {
    opacity: [0, 0, 1, 1],
    transition: {
      duration: 1,
      ease: "linear",
      repeat: Infinity,
      repeatDelay: 0,
      times: [0, 0.5, 0.5, 1]
    }
  }
};

const animationVariants: Record<TypingTextAnimationVariant, Variants> = {
  blurIn: {
    exit: { filter: "blur(4px)", opacity: 0 },
    hidden: { filter: "blur(4px)", opacity: 0 },
    show: { filter: "blur(0px)", opacity: 1 }
  },
  blurInDown: {
    exit: { filter: "blur(4px)", opacity: 0, y: 20 },
    hidden: { filter: "blur(4px)", opacity: 0, y: -20 },
    show: { filter: "blur(0px)", opacity: 1, y: 0 }
  },
  blurInUp: {
    exit: { filter: "blur(4px)", opacity: 0, y: -20 },
    hidden: { filter: "blur(4px)", opacity: 0, y: 20 },
    show: { filter: "blur(0px)", opacity: 1, y: 0 }
  },
  fadeIn: {
    exit: { opacity: 0 },
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  },
  scaleDown: {
    exit: { opacity: 0, scale: 0.8 },
    hidden: { opacity: 0, scale: 1.2 },
    show: { opacity: 1, scale: 1 }
  },
  scaleUp: {
    exit: { opacity: 0, scale: 1.2 },
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  },
  slideDown: {
    exit: { opacity: 0, y: 20 },
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0 }
  },
  slideLeft: {
    exit: { opacity: 0, x: -20 },
    hidden: { opacity: 0, x: 20 },
    show: { opacity: 1, x: 0 }
  },
  slideRight: {
    exit: { opacity: 0, x: 20 },
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  },
  slideUp: {
    exit: { opacity: 0, y: -20 },
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }
};

export type TypingTextProps = Omit<MotionProps, "children"> & {
  /** Text to type. Ignored when `texts` has items. */
  text?: string;
  /** Texts to type one after another. Set `loop` as well: without it, only the first text is typed. */
  texts?: Array<string>;
  /**
   * Time between two characters, in milliseconds.
   * @default 100
   */
  speed?: number;
  /**
   * Time before typing starts, in milliseconds.
   * @default 0
   */
  delay?: number;
  /**
   * Shows a blinking cursor after the text.
   * @default true
   */
  showCursor?: boolean;
  /**
   * Character used as the cursor.
   * @default "|"
   */
  cursor?: string;
  /**
   * Classes for the cursor.
   * @default ""
   */
  cursorClassName?: string;
  /**
   * Cycles through `texts` without end. Has no effect with a single text.
   * @default false
   */
  loop?: boolean;
  /**
   * Time each text stays before the next one starts in a loop, in milliseconds.
   * @default 2000
   */
  pauseDuration?: number;
  /** Classes for the root element. */
  className?: string;
  /** Called each time a text is fully typed. Pass a stable function: a new one after typing is called again. */
  onComplete?(): void;
  /**
   * Waits until the text is in the viewport. Set `false` to start on mount.
   * @default true
   */
  startOnView?: boolean;
  /**
   * Plays the entrance only the first time the text enters the viewport. Typing never restarts.
   * @default false
   */
  once?: boolean;
  /**
   * Entrance of the whole text. Every preset except `blurIn` also moves or scales it, which needs
   * `className="inline-block"` or a flex or grid parent.
   * @default "fadeIn"
   */
  animation?: TypingTextAnimationVariant;
  /** Margin around the viewport used to decide when typing starts, such as `"-100px"`. */
  inViewMargin?: UseInViewOptions["margin"];
};

/**
 * Text that appears as if typed, character by character, with an optional cursor.
 *
 * @summary Animates a headline or a message for emphasis.
 */
export function TypingText({
  text,
  texts,
  speed = 100,
  delay = 0,
  showCursor = true,
  cursorClassName = "",
  cursor = "|",
  loop = false,
  pauseDuration = 2000,
  className,
  onComplete,
  startOnView = true,
  once = false,
  animation = "fadeIn",
  inViewMargin,
  ...props
}: TypingTextProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { margin: inViewMargin as UseInViewOptions["margin"], once });
  const shouldReduceMotion = useReducedMotion();
  const [hasAnimated, setHasAnimated] = React.useState(false);
  const [displayText, setDisplayText] = React.useState("");
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isTyping, setIsTyping] = React.useState(false);
  const [currentTextIndex, setCurrentTextIndex] = React.useState(0);

  // Determine if we should start animation
  const shouldStart = !startOnView || (isInView && (!once || !hasAnimated));

  const textArray = texts && texts.length > 0 ? texts : [text];
  const currentText = textArray[currentTextIndex] ?? "";
  const isTyped = displayText === currentText;

  React.useEffect(() => {
    if (!shouldStart) return;
    const timeout = setTimeout(() => {
      setIsTyping(true);
      setHasAnimated(true);
    }, delay);

    return () => clearTimeout(timeout);
  }, [delay, shouldStart]);

  React.useEffect(() => {
    if (!isTyping) return;

    if (currentIndex < currentText.length) {
      // Reduced motion: the whole text appears in one step
      const nextIndex = shouldReduceMotion ? currentText.length : currentIndex + 1;
      const timeout = setTimeout(
        () => {
          setDisplayText(currentText.slice(0, nextIndex));
          setCurrentIndex(nextIndex);
        },
        shouldReduceMotion ? 0 : speed
      );

      return () => clearTimeout(timeout);
    } else {
      // Typing complete
      onComplete?.();

      if (loop && texts && texts.length > 1) {
        const timeout = setTimeout(() => {
          setDisplayText("");
          setCurrentIndex(0);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        }, pauseDuration);

        return () => clearTimeout(timeout);
      }
    }
  }, [currentIndex, currentText, isTyping, speed, loop, texts, pauseDuration, onComplete, shouldReduceMotion]);

  // Use the selected animation variant
  const selectedVariants = animationVariants[animation];
  const MotionComponent = motion.span;

  return (
    <MotionComponent
      animate={startOnView ? undefined : "show"}
      className={cn("whitespace-pre-wrap", className)}
      data-animation={animation}
      data-slot="typing-text"
      exit="exit"
      initial="hidden"
      ref={ref}
      variants={selectedVariants}
      viewport={{ once }}
      whileInView={startOnView ? "show" : undefined}
      {...props}
      {...(shouldReduceMotion && { transition: { duration: 0 } })}
    >
      {/* Screen readers get the whole text while it is being typed */}
      {!isTyped ? <span className="sr-only">{currentText}</span> : null}
      <span aria-hidden={!isTyped || undefined} style={{ alignItems: "center", display: "inline-flex" }}>
        {displayText}
        {showCursor ? (
          <motion.span
            animate={shouldReduceMotion ? undefined : "blinking"}
            aria-hidden="true"
            className={cn("text-foreground ms-1 inline-block w-px font-normal select-none", cursorClassName)}
            data-slot="typing-text-cursor"
            variants={cursorVariants}
          >
            {cursor}
          </motion.span>
        ) : null}
      </span>
    </MotionComponent>
  );
}
