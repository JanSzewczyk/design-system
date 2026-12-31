export const BranchGraphTone = {
  FOREGROUND: "foreground",
  MUTED: "muted",
  PRIMARY: "primary"
} as const;
export type BranchGraphTone = (typeof BranchGraphTone)[keyof typeof BranchGraphTone];
