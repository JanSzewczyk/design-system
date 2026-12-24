import { cva } from "class-variance-authority";

export const timelineDotVariants = cva(
  [
    "relative z-10 flex size-(--timeline-dot-size) shrink-0 items-center justify-center",
    "bg-background rounded-full border-2"
  ],
  {
    compoundVariants: [
      {
        class: "bg-background absolute -right-[calc(var(--timeline-dot-size)/2-var(--timeline-connector-thickness)/2)]",
        isAlternateRight: false,
        orientation: "vertical",
        variant: "alternate"
      },
      {
        class: "bg-background absolute -left-[calc(var(--timeline-dot-size)/2-var(--timeline-connector-thickness)/2)]",
        isAlternateRight: true,
        orientation: "vertical",
        variant: "alternate"
      },
      {
        class: "bg-background row-start-2",
        orientation: "horizontal",
        variant: "alternate"
      },
      {
        class: "bg-background",
        status: "completed",
        variant: "alternate"
      },
      {
        class: "bg-background",
        status: "active",
        variant: "alternate"
      }
    ],
    defaultVariants: {
      isAlternateRight: false,
      orientation: "vertical",
      status: "pending",
      variant: "default"
    },
    variants: {
      isAlternateRight: {
        false: "",
        true: ""
      },
      orientation: {
        horizontal: "",
        vertical: ""
      },
      status: {
        active: "border-primary",
        completed: "border-primary",
        pending: "border-border"
      },
      variant: {
        alternate: "",
        default: ""
      }
    }
  }
);
