import { Dialog as SheetPrimitive } from "radix-ui";
import * as React from "react";

type TriggerPrimitiveProps = React.ComponentProps<typeof SheetPrimitive.Trigger>;

export type SheetTriggerProps = TriggerPrimitiveProps & {
  /**
   * Renders the single child element, such as a `Button`, as the trigger instead of a plain `button`.
   * @default false
   */
  asChild?: TriggerPrimitiveProps["asChild"];
};

export function SheetTrigger(props: SheetTriggerProps) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}
