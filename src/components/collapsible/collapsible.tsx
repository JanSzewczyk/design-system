import { Collapsible as CollapsiblePrimitive } from "radix-ui";
import * as React from "react";

type PrimitiveCollapsibleProps = React.ComponentProps<typeof CollapsiblePrimitive.Root>;

export type CollapsibleProps = PrimitiveCollapsibleProps & {
  /**
   * Renders the child element with the collapsible's behaviour instead of a `div`.
   * @default false
   */
  asChild?: PrimitiveCollapsibleProps["asChild"];
  /**
   * Whether the content is shown at the start, when you do not control `open` yourself.
   * @default false
   */
  defaultOpen?: PrimitiveCollapsibleProps["defaultOpen"];
  /**
   * Stops the user from opening or closing the content.
   * @default false
   */
  disabled?: PrimitiveCollapsibleProps["disabled"];
  /**
   * Called with the new state when the user opens or closes the content.
   */
  onOpenChange?: PrimitiveCollapsibleProps["onOpenChange"];
  /**
   * Whether the content is shown. Update it in `onOpenChange`.
   */
  open?: PrimitiveCollapsibleProps["open"];
};

/**
 * An element that shows and hides one section of content.
 *
 * @summary Hides secondary content behind a trigger until the user asks for it.
 */
export function Collapsible({ ...props }: CollapsibleProps) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}
