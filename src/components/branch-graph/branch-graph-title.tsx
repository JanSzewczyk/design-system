import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

import { BRANCH_GRAPH_TITLE_NAME } from "./branch-graph.constants";
import { useBranchGraphContext } from "./branch-graph.context";
import { useBranchGraphItemContext } from "./branch-graph-item.context";

export type BranchGraphTitleProps = React.ComponentProps<"span"> & {
  /**
   * Renders the single child element, such as a link, with the title's props instead of a `button` or a `span`.
   * @default false
   */
  asChild?: boolean;
};

export function BranchGraphTitle({ asChild = false, className, ...props }: BranchGraphTitleProps) {
  const { onSelect } = useBranchGraphContext(BRANCH_GRAPH_TITLE_NAME);
  const { id, isSelected } = useBranchGraphItemContext(BRANCH_GRAPH_TITLE_NAME);

  const titleProps = {
    "aria-current": isSelected ? ("true" as const) : undefined,
    className: cn(
      "min-w-0 text-start font-medium wrap-anywhere",
      // A link or a button covers the whole row, so the row is one target without nesting other controls in it.
      "[&:is(a,button)]:cursor-pointer [&:is(a,button)]:outline-none",
      "[&:is(a,button)]:after:absolute [&:is(a,button)]:after:inset-0 [&:is(a,button)]:after:rounded",
      "focus-visible:after:ring-ring/50 focus-visible:after:ring-3 focus-visible:after:ring-inset",
      className
    ),
    "data-slot": "branch-graph-title"
  };

  if (asChild) {
    return <Slot.Root {...titleProps} {...props} />;
  }

  if (!onSelect) {
    return <span {...titleProps} {...props} />;
  }

  const { onClick, ...buttonProps } = props as React.ComponentProps<"button">;

  return (
    <button
      type="button"
      {...titleProps}
      {...buttonProps}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onSelect(id);
      }}
    />
  );
}
