import type * as React from "react";
import { type BadgeProps } from "~/components/badge";
import { cn } from "~/utils";

import { BRANCH_GRAPH_BRANCH_NAME } from "./branch-graph.constants";
import { useBranchGraphContext } from "./branch-graph.context";
import { BranchGraphLabel } from "./branch-graph-label";
import { getBranchColor, getColorProps } from "./branch-graph-rail.utils";

export type BranchGraphBranchProps = Omit<BadgeProps, "asChild"> & {
  /**
   * Name of the branch, the same as the `branch` of its entries. Shown as the text unless you pass `children`.
   */
  name: string;
  /**
   * Colour of the label, one of the variants of `Badge`. The label of the selected branch is always `secondary`. The
   * colour of the branch is on the dot before the name.
   * @default "outline"
   */
  variant?: BadgeProps["variant"];
};

export function BranchGraphBranch({
  name,
  children = name,
  className,
  variant = "outline",
  ...props
}: BranchGraphBranchProps) {
  const { branchColors, layout, onBranchSelect, selectedBranch } = useBranchGraphContext(BRANCH_GRAPH_BRANCH_NAME);
  const tone = layout.branches.get(name);
  const isSelected = selectedBranch === name;
  const colorProps = tone ? getColorProps(getBranchColor({ branch: name, tone }, branchColors)) : undefined;

  const content = (
    <>
      <span
        aria-hidden="true"
        className={cn("size-2 shrink-0 rounded-full bg-current", colorProps?.className)}
        style={colorProps?.style}
      />
      {children}
    </>
  );
  const labelProps = {
    className,
    "data-selected": isSelected || undefined,
    "data-slot": "branch-graph-branch",
    variant: isSelected ? "secondary" : variant
  } as const;

  if (!onBranchSelect) {
    return (
      <BranchGraphLabel {...labelProps} {...props}>
        {content}
      </BranchGraphLabel>
    );
  }

  const { onClick, ...buttonProps } = props as React.ComponentProps<"button">;

  return (
    <BranchGraphLabel asChild {...labelProps}>
      <button
        aria-pressed={isSelected}
        type="button"
        {...buttonProps}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) onBranchSelect(isSelected ? undefined : name);
        }}
      >
        {content}
      </button>
    </BranchGraphLabel>
  );
}
