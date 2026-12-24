import { Dialog as SheetPrimitive } from "radix-ui";
import * as React from "react";

type ClosePrimitiveProps = React.ComponentProps<typeof SheetPrimitive.Close>;

export type SheetCloseProps = ClosePrimitiveProps & {
  /**
   * Renders the single child element, such as a `Button`, as the close button instead of a plain `button`.
   * @default false
   */
  asChild?: ClosePrimitiveProps["asChild"];
};

export function SheetClose(props: SheetCloseProps) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}
