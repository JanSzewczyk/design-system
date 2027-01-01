import { cva } from "class-variance-authority";

import { BranchGraphTone } from "./branch-graph-rail.types";

/** Colour of a branch as the text colour, for elements that draw with `currentColor`. */
export const branchGraphToneVariants = cva("", {
  variants: {
    tone: {
      [BranchGraphTone.ERROR]: "text-error",
      [BranchGraphTone.FOREGROUND]: "text-foreground",
      [BranchGraphTone.MUTED]: "text-muted-foreground",
      [BranchGraphTone.PRIMARY]: "text-primary-text",
      [BranchGraphTone.SUCCESS]: "text-success",
      [BranchGraphTone.WARNING]: "text-warning-text"
    }
  }
});

export const branchGraphStrokeVariants = cva(["stroke-current stroke-2"], {
  defaultVariants: {
    isDimmed: false
  },
  variants: {
    isDimmed: {
      false: "",
      // A mix and not an opacity, so that a line does not show through a node or another line.
      true: [
        "text-[color-mix(in_oklab,currentColor_15%,var(--background))]",
        "dark:text-[color-mix(in_oklab,currentColor_30%,var(--background))]"
      ]
    }
  }
});

export const branchGraphDotVariants = cva("", {
  defaultVariants: {
    isMerge: false
  },
  variants: {
    isMerge: {
      false: "fill-current",
      true: "fill-background"
    }
  }
});
