export const BranchGraphTone = {
  ERROR: "error",
  FOREGROUND: "foreground",
  MUTED: "muted",
  PRIMARY: "primary",
  SUCCESS: "success",
  WARNING: "warning"
} as const;
export type BranchGraphTone = (typeof BranchGraphTone)[keyof typeof BranchGraphTone];

/** A tone of the design system, or a custom property with a colour of your own. */
export type BranchGraphColor = BranchGraphTone | `var(--${string})`;
