import * as React from "react";
import { Collapsible } from "~/components/collapsible";
import { useValidationLog } from "~/hooks";
import { cn } from "~/utils";

import { BRANCH_GRAPH_GROUP_NAME } from "./branch-graph.constants";
import { useBranchGraphContext } from "./branch-graph.context";
import { BranchGraphGroupProvider } from "./branch-graph-group.context";

export type BranchGraphGroupProps = React.ComponentProps<"li"> & {
  /**
   * Identifiers of the entries in the group. They have to follow one another in the `nodes` of the `BranchGraph`, in the
   * same order.
   */
  ids: ReadonlyArray<string>;
  /**
   * Whether the entries are shown. Update it in `onOpenChange`.
   */
  open?: boolean;
  /**
   * Whether the entries are shown at the start, when you do not control `open` yourself.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * Called with the new state when the user opens or closes the group.
   */
  onOpenChange?(open: boolean): void;
};

export function BranchGraphGroup({
  ids,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...props
}: BranchGraphGroupProps) {
  const { layout } = useBranchGraphContext(BRANCH_GRAPH_GROUP_NAME);
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const firstIndex = layout.rows.get(ids[0])?.index ?? 0;

  useValidationLog({
    check: ids.length > 0 && ids.every((id, offset) => layout.rows.get(id)?.index === firstIndex + offset),
    message: "The `ids` have to follow one another in the `nodes` of the graph. Otherwise the lines do not connect.",
    scope: BRANCH_GRAPH_GROUP_NAME
  });

  return (
    <BranchGraphGroupProvider ids={ids} isOpen={isOpen}>
      <Collapsible
        asChild
        onOpenChange={(nextOpen) => {
          setInternalOpen(nextOpen);
          onOpenChange?.(nextOpen);
        }}
        open={isOpen}
      >
        <li className={cn("flex flex-col", className)} data-slot="branch-graph-group" {...props}>
          {children}
        </li>
      </Collapsible>
    </BranchGraphGroupProvider>
  );
}
