import { cva } from "class-variance-authority";

export const avatarGroupVariants = cva("flex items-center [direction:ltr]", {
  compoundVariants: [
    {
      className: "-space-x-1",
      dir: "ltr",
      orientation: "horizontal"
    },
    {
      className: "flex-row-reverse -space-x-1 space-x-reverse",
      dir: "rtl",
      orientation: "horizontal"
    },
    {
      className: "-space-y-1",
      dir: "ltr",
      orientation: "vertical"
    },
    {
      className: "flex-col-reverse -space-y-1 space-y-reverse",
      dir: "rtl",
      orientation: "vertical"
    }
  ],
  defaultVariants: {
    dir: "ltr",
    orientation: "horizontal"
  },
  variants: {
    dir: {
      ltr: "",
      rtl: ""
    },
    orientation: {
      horizontal: "flex-row",
      vertical: "flex-col"
    }
  }
});
