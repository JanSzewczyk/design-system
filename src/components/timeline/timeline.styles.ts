import { cva } from "class-variance-authority";

export const timelineVariants = cva(
  ["relative flex", "[--timeline-connector-thickness:0.125rem] [--timeline-dot-size:0.875rem]"],
  {
    compoundVariants: [
      {
        class: "gap-6",
        orientation: "vertical",
        variant: "default"
      },
      {
        class: "gap-8",
        orientation: "horizontal",
        variant: "default"
      },
      {
        class: "relative w-full gap-3",
        orientation: "vertical",
        variant: "alternate"
      },
      {
        class: "items-center gap-4",
        orientation: "horizontal",
        variant: "alternate"
      }
    ],
    defaultVariants: {
      orientation: "vertical",
      variant: "default"
    },
    variants: {
      orientation: {
        horizontal: "flex-row items-start",
        vertical: "flex-col"
      },
      variant: {
        alternate: "",
        default: ""
      }
    }
  }
);
