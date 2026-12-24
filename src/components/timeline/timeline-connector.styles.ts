import { cva } from "class-variance-authority";

export const timelineConnectorVariants = cva(["absolute z-0"], {
  compoundVariants: [
    {
      class:
        "start-[calc(var(--timeline-dot-size)/2-var(--timeline-connector-thickness)/2)] top-3 h-[calc(100%+0.5rem)] w-[var(--timeline-connector-thickness)]",
      orientation: "vertical",
      variant: "default"
    },
    {
      class:
        "start-3 top-[calc(var(--timeline-dot-size)/2-var(--timeline-connector-thickness)/2)] h-[var(--timeline-connector-thickness)] w-[calc(100%+0.5rem)]",
      orientation: "horizontal",
      variant: "default"
    },
    {
      class:
        "top-2 -right-[calc(var(--timeline-connector-thickness)/2)] h-full w-[var(--timeline-connector-thickness)]",
      isAlternateRight: false,
      orientation: "vertical",
      variant: "alternate"
    },
    {
      class: "top-2 -left-[calc(var(--timeline-connector-thickness)/2)] h-full w-[var(--timeline-connector-thickness)]",
      isAlternateRight: true,
      orientation: "vertical",
      variant: "alternate"
    },
    {
      class:
        "top-[calc(var(--timeline-dot-size)/2-var(--timeline-connector-thickness)/2)] left-3 row-start-2 h-[var(--timeline-connector-thickness)] w-[calc(100%+0.5rem)]",
      orientation: "horizontal",
      variant: "alternate"
    }
  ],
  defaultVariants: {
    isAlternateRight: false,
    isCompleted: false,
    orientation: "vertical",
    variant: "default"
  },
  variants: {
    isAlternateRight: {
      false: "",
      true: ""
    },
    isCompleted: {
      false: "bg-border",
      true: "bg-primary"
    },
    orientation: {
      horizontal: "",
      vertical: ""
    },
    variant: {
      alternate: "",
      default: ""
    }
  }
});
