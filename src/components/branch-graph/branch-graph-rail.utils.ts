import { branchGraphToneVariants } from "./branch-graph-rail.styles";
import { type BranchGraphColor, type BranchGraphTone } from "./branch-graph-rail.types";

/** A branch is coloured by its name, or by the tone of its line when it has no name or no colour of its own. */
export function getBranchColor(
  { branch, tone }: { branch?: string; tone: BranchGraphTone },
  branchColors?: Readonly<Record<string, BranchGraphColor>>
): BranchGraphColor {
  return (branch === undefined ? undefined : branchColors?.[branch]) ?? tone;
}

/** Props that set the text colour of an element to the colour of a branch. */
export function getColorProps(color: BranchGraphColor) {
  if (color.startsWith("var(")) return { style: { color } };
  return { className: branchGraphToneVariants({ tone: color as BranchGraphTone }) };
}
