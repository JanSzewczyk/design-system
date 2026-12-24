import { cva } from "class-variance-authority";

export const timelineContentVariants = cva(["flex-1"], {
  compoundVariants: [
    {
      class: "text-right",
      isAlternateRight: false,
      orientation: "vertical",
      variant: "alternate"
    },
    {
      class: "row-start-3 pt-2",
      isAlternateRight: false,
      orientation: "horizontal",
      variant: "alternate"
    },
    {
      class: "row-start-1 pb-2",
      isAlternateRight: true,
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
