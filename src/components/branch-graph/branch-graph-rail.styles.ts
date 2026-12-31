import { cva } from "class-variance-authority";

export const branchGraphLineVariants = cva(["fill-none stroke-2"], {
  defaultVariants: {
    tone: "primary"
  },
  variants: {
    tone: {
      foreground: "stroke-foreground",
      muted: "stroke-muted-foreground",
      primary: "stroke-primary-text"
    }
  }
});

export const branchGraphDotVariants = cva(["stroke-2"], {
  compoundVariants: [
    { class: "fill-foreground", isMerge: false, tone: "foreground" },
    { class: "fill-muted-foreground", isMerge: false, tone: "muted" },
    { class: "fill-primary-text", isMerge: false, tone: "primary" }
  ],
  defaultVariants: {
    isMerge: false,
    tone: "primary"
  },
  variants: {
    isMerge: {
      false: "",
      true: "fill-background"
    },
    tone: {
      foreground: "stroke-foreground",
      muted: "stroke-muted-foreground",
      primary: "stroke-primary-text"
    }
  }
});
