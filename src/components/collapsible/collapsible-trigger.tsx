import { Collapsible as CollapsiblePrimitive } from "radix-ui";
import * as React from "react";

type PrimitiveCollapsibleTriggerProps = React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>;

export type CollapsibleTriggerProps = PrimitiveCollapsibleTriggerProps & {
  /**
   * Renders the child element, such as a `Button`, as the trigger instead of a plain `button`.
   * @default false
   */
  asChild?: PrimitiveCollapsibleTriggerProps["asChild"];
};

export function CollapsibleTrigger({ ...props }: CollapsibleTriggerProps) {
  return <CollapsiblePrimitive.CollapsibleTrigger data-slot="collapsible-trigger" {...props} />;
}
