import { cva } from "class-variance-authority";

export const timelineItemVariants = cva(["relative flex"], {
  compoundVariants: [
    {
      class: "gap-3 pb-8 last:pb-0",
      orientation: "vertical",
      variant: "default"
    },
    {
      class: "flex-col gap-3",
      orientation: "horizontal",
      variant: "default"
    },
    {
      class: "w-1/2 gap-3 pr-6 pb-12 last:pb-0",
      isAlternateRight: false,
      orientation: "vertical",
      variant: "alternate"
    },
    {
      class: "ml-auto w-1/2 flex-row-reverse gap-3 pb-12 pl-6 last:pb-0",
      isAlternateRight: true,
      orientation: "vertical",
      variant: "alternate"
    },
    {
      class: "grid min-w-0 grid-rows-[1fr_auto_1fr] gap-3",
      orientation: "horizontal",
      variant: "alternate"
    }
  ],
  defaultVariants: {
    isAlternateRight: false,
    orientation: "vertical",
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
    variant: {
      alternate: "",
      default: ""
    }
  }
});
