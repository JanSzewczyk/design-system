import { Collapsible as CollapsiblePrimitive } from "radix-ui";
import * as React from "react";

type PrimitiveCollapsibleContentProps = React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>;

export type CollapsibleContentProps = Omit<PrimitiveCollapsibleContentProps, "forceMount"> & {
  /**
   * Renders the child element with the content's behaviour instead of a `div`.
   * @default false
   */
  asChild?: PrimitiveCollapsibleContentProps["asChild"];
  /**
   * Keeps the content rendered and visible while closed, so you can hide it yourself, for example with an animation.
   */
  forceMount?: PrimitiveCollapsibleContentProps["forceMount"];
};

export function CollapsibleContent({ ...props }: CollapsibleContentProps) {
  return <CollapsiblePrimitive.CollapsibleContent data-slot="collapsible-content" {...props} />;
}
