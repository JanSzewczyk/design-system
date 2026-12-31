import { cva } from "class-variance-authority";

import { BranchGraphTone } from "./branch-graph-rail.types";

const STROKE_CLASSES: Record<BranchGraphTone, string> = {
  [BranchGraphTone.FOREGROUND]: "stroke-foreground",
  [BranchGraphTone.MUTED]: "stroke-muted-foreground",
  [BranchGraphTone.PRIMARY]: "stroke-primary-text"
};

export const branchGraphLineVariants = cva(["fill-none stroke-2"], {
  defaultVariants: {
    tone: BranchGraphTone.PRIMARY
  },
  variants: {
    tone: STROKE_CLASSES
  }
});

export const branchGraphDotVariants = cva(["stroke-2"], {
  compoundVariants: [
    { class: "fill-foreground", isMerge: false, tone: BranchGraphTone.FOREGROUND },
    { class: "fill-muted-foreground", isMerge: false, tone: BranchGraphTone.MUTED },
    { class: "fill-primary-text", isMerge: false, tone: BranchGraphTone.PRIMARY }
  ],
  defaultVariants: {
    isMerge: false,
    tone: BranchGraphTone.PRIMARY
  },
  variants: {
    isMerge: {
      false: "",
      true: "fill-background"
    },
    tone: STROKE_CLASSES
  }
});
