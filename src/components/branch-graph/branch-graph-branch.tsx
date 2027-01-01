import type * as React from "react";
import { Badge, type BadgeProps } from "~/components/badge";
import { cn } from "~/utils";

import { BRANCH_GRAPH_BRANCH_NAME } from "./branch-graph.constants";
import { useBranchGraphContext } from "./branch-graph.context";
import { getBranchColor, getColorProps } from "./branch-graph-rail.utils";

export type BranchGraphBranchProps = Omit<BadgeProps, "asChild"> & {
  /**
   * Name of the branch, the same as the `branch` of its entries. Shown as the text unless you pass `children`.
   */
  name: string;
  /**
   * Colour of the label, one of the variants of `Badge`. The colour of the branch is on the dot before the name.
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
  const badgeProps = {
    "data-selected": isSelected || undefined,
    "data-slot": "branch-graph-branch",
    variant
  };

  if (!onBranchSelect) {
    return (
      <Badge className={className} {...badgeProps} {...props}>
        {content}
      </Badge>
    );
  }

  const { onClick, ...buttonProps } = props as React.ComponentProps<"button">;

  return (
    <Badge
      asChild
      className={cn(
        "hover:bg-muted relative z-10 cursor-pointer outline-none",
        "data-selected:border-foreground data-selected:bg-accent data-selected:text-accent-foreground",
        className
      )}
      {...badgeProps}
    >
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
    </Badge>
  );
}
